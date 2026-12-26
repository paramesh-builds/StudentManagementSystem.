package com.studentmanagement.backend.Configuartion;

import com.studentmanagement.backend.Configuartion.Handler.OAuth2SuccessHandler;
import com.studentmanagement.backend.Configuartion.Handler.SpaCsrfTokenRequestHandler;
import com.studentmanagement.backend.Service.MyUserDetailsSerivce;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfiguration {

    private final JwtFilter jwtFilter;

    private final SpaCsrfTokenRequestHandler csrfhandler;
    @Value("${app.cookie.secure:false}")
    private boolean secureCookie;

    @Value("${app.cookie.same-site:Lax}")
    private String cookieSameSite;

    @Value("${app.cors.allowed-origin}")
    private String frontendOrigin;

    public SecurityConfiguration(JwtFilter jwtFilter, SpaCsrfTokenRequestHandler csrfhandler) {
        this.jwtFilter = jwtFilter;
        this.csrfhandler = csrfhandler;
    }

    private CookieCsrfTokenRepository csrfTokenRepository() {
        CookieCsrfTokenRepository repository =
                CookieCsrfTokenRepository.withHttpOnlyFalse();

        repository.setCookieCustomizer(cookie -> cookie
                .sameSite(cookieSameSite)
                .secure(secureCookie)
        );

        return repository;
    }


    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity , OAuth2SuccessHandler oAuth2SuccessHandler) throws  Exception{
//        Customizer<CsrfConfigurer<HttpSecurity>> customcsrf = new Customizer<CsrfConfigurer<HttpSecurity>>() {
//            @Override
//            public void customize(CsrfConfigurer<HttpSecurity> httpSecurityCsrfConfigurer) {
//                httpSecurityCsrfConfigurer.disable();
//            }
//        } // instead of doing this you go with the lamda experssion
        return httpSecurity
                .csrf( csrf -> csrf
                        .csrfTokenRepository(csrfTokenRepository())
                        .csrfTokenRequestHandler(
                                csrfhandler
                        )

                )
                .cors(Customizer.withDefaults())
                .authorizeHttpRequests(request ->
                        request
                                .requestMatchers("/api/csrf").permitAll()
                                .requestMatchers( "/api/login","/api/register","/error").permitAll()

                                // Both USER and ADMIN can view students
                                .requestMatchers(HttpMethod.GET,"/api/students","/api/students/**")
                                .hasAnyRole("USER","ADMIN")


                                //Only the admin can do add,delete,update students data
                                .requestMatchers("/api/students","/api/students/**")
                                .hasRole("ADMIN")

                                .anyRequest().authenticated()
                )

                .exceptionHandling(exception->
                        exception
                                .authenticationEntryPoint((request, response, authException)

                                -> response.sendError(HttpServletResponse.SC_UNAUTHORIZED ,
                                "Authentication required")
                                )
                                .accessDeniedHandler((request, response, accessDeniedException)
                                        -> response.sendError(403,
                                        "Access Denied"
                                        )
                                )
                )
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED))
                .addFilterBefore(jwtFilter , UsernamePasswordAuthenticationFilter.class)
                .oauth2Login(oauth2 -> oauth2.successHandler(oAuth2SuccessHandler))
                .build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider(MyUserDetailsSerivce userDetailsService , BCryptPasswordEncoder bCryptPasswordEncoder){
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);
        provider.setPasswordEncoder(bCryptPasswordEncoder);
        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration){
        return authenticationConfiguration.getAuthenticationManager();
    }
    @Bean
    public CorsConfigurationSource corsConfigurationSource(){
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(frontendOrigin));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type","X-XSRF-TOKEN"));

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();
        config.setAllowCredentials(true);
        source.registerCorsConfiguration("/**" , config);
        return source;
    }

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(10);
    }

}
