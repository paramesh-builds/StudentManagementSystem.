package com.studentmanagement.backend.Configuartion;

import com.studentmanagement.backend.Components.MyUserPrinciple;
import com.studentmanagement.backend.Service.JwtSerivce;
import com.studentmanagement.backend.Service.MyUserDetailsSerivce;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Objects;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtSerivce jwtSerivce;
    private final MyUserDetailsSerivce userDetailsService;

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        String path = request.getServletPath();

        return path.equals("/api/login")
                || path.equals("/api/register")
                || path.equals("/api/csrf");
    }

    public JwtFilter(JwtSerivce jwtSerivce,
                     MyUserDetailsSerivce userDetailsService) {
        this.jwtSerivce = jwtSerivce;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        Cookie[] cookies = request.getCookies();
        String token = null;
        String username = null;

        if(cookies != null){
            for(Cookie cookie : cookies){
                if("accessToken".equals(cookie.getName())){
                    token = cookie.getValue();
                    try {
                        username = jwtSerivce.extractUsername(token);
                    } catch (JwtException | IllegalArgumentException e) {
                        SecurityContextHolder.clearContext();
                        response.sendError(
                                HttpServletResponse.SC_UNAUTHORIZED,
                                "Invalid or expired JWT token"
                        );
                        return;
                    }
                }
            }
        }
        if(username != null){
           try {
               UserDetails userDetails = userDetailsService.loadUserByUsername(username);
               Integer jwtVersion =  jwtSerivce.extractTokenVersion(token);

               Integer databaseVersion  =((MyUserPrinciple) userDetails).getUser().getTokenVersion();

                // Reject outdated JWT
               if (jwtVersion == null || databaseVersion == null ||
                       !Objects.equals(jwtVersion, databaseVersion)) {
                   SecurityContextHolder.clearContext();
                   response.sendError(
                           HttpServletResponse.SC_UNAUTHORIZED,
                           "Invalid or expired JWT token"
                   );
                   return;
               }

               if (jwtSerivce.validate(token, userDetails)) {
                   UsernamePasswordAuthenticationToken authToken =
                           new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

                   authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                   SecurityContextHolder.getContext()
                           .setAuthentication(authToken);
               }
           } catch (UsernameNotFoundException e) {
               SecurityContextHolder.clearContext();
               response.sendError(
                       HttpServletResponse.SC_UNAUTHORIZED,
                       "User not found"
               );
               return;
           }
        }
        filterChain.doFilter(request ,response);
    }
}
