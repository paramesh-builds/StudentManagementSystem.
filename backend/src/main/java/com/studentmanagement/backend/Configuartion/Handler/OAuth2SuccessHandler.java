package com.studentmanagement.backend.Configuartion.Handler;


import com.studentmanagement.backend.Model.Users;
import com.studentmanagement.backend.Exception.UsernameAlreadyExistsException;
import com.studentmanagement.backend.Service.JwtSerivce;
import com.studentmanagement.backend.Service.UserSerivce;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Duration;

@Component
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {
    private final UserSerivce userSerivce;
    private final JwtSerivce jwtSerivce;
    @Value("${app.cookie.secure}")
    private boolean cookieSecure;

    @Value("${app.cors.allowed-origin}")
    private String frontendOrigin;

    @Value("${app.cookie.same-site}")
    private String cookieSameSite;

    public OAuth2SuccessHandler(UserSerivce userSerivce , JwtSerivce jwtSerivce){
        this.userSerivce = userSerivce;
        this.jwtSerivce = jwtSerivce;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        OAuth2AuthenticationToken oauthToken = (OAuth2AuthenticationToken) authentication;

        OAuth2User oAuth2User = oauthToken.getPrincipal();

        Users user;
        try {
            user = userSerivce.processGoogleUser(oAuth2User);
        } catch (UsernameAlreadyExistsException | IllegalArgumentException ex) {
            response.sendRedirect(frontendOrigin + "/login?oauthError=account_not_available");
            return;
        }

        String jwt = jwtSerivce.genrateToken(user.getUsername() , user.getRole() , user.getTokenVersion());

        ResponseCookie cookie = ResponseCookie.from("accessToken",jwt)
                .httpOnly(true)
                .secure(cookieSecure)
                .path("/")
                .maxAge(Duration.ofHours(1))
                .sameSite(cookieSameSite)
                .build();
        response.addHeader(HttpHeaders.SET_COOKIE , cookie.toString());

        response.sendRedirect(frontendOrigin + "/home");
    }
}
