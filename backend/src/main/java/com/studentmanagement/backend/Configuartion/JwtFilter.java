package com.studentmanagement.backend.Configuartion;

import com.studentmanagement.backend.Service.JwtSerivce;
import com.studentmanagement.backend.Service.MyUserDetailsSerivce;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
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

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtSerivce jwtSerivce;
    private final MyUserDetailsSerivce userDetailsService;

    public JwtFilter(JwtSerivce jwtSerivce,
                     MyUserDetailsSerivce userDetailsService) {
        this.jwtSerivce = jwtSerivce;
        this.userDetailsService = userDetailsService;
    }



    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        String authHeader = request.getHeader("Authorization");
        String token = null;
        String username = null;

        if(authHeader!=null &&  authHeader.startsWith("Bearer ")){
            token = authHeader.substring(7);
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
        if(username != null && SecurityContextHolder.getContext().getAuthentication() == null){
           try {
               UserDetails userDetails = userDetailsService.loadUserByUsername(username);
               if (jwtSerivce.validate(token, userDetails)) {
                   UsernamePasswordAuthenticationToken authToken =
                           new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
                   authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                   //after that,authToken is Ready set it into the Context
                   SecurityContextHolder.getContext().setAuthentication(authToken);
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
