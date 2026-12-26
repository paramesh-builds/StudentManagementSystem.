package com.studentmanagement.backend.Controller;

import com.studentmanagement.backend.DTO.LoginRequest;
import com.studentmanagement.backend.DTO.RegisterRequest;
import com.studentmanagement.backend.Service.UserSerivce;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.time.Duration;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class UserController {
    private final UserSerivce service;

    UserController(UserSerivce service){
        this.service = service;
    }

    @Value("${app.cookie.secure}")
    private  boolean cookieSecure;

    @Value("${app.cookie.same-site}")
    private String cookieSameSite;

    @PostMapping("/register")
    public ResponseEntity<String> register(@Valid @RequestBody RegisterRequest request){
        service.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("Registered Successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@Valid @RequestBody LoginRequest request) {
        String token = service.verify(request);
        ResponseCookie cookie = ResponseCookie.from("accessToken", token)
                .httpOnly(true)
                .secure(cookieSecure)
                .maxAge(Duration.ofHours(1))
                .path("/")
                .sameSite(cookieSameSite)
                .build();

        return ResponseEntity
                .status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body("Login Successfully");
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logout(){
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        service.invalidateTokens(authentication.getName());
        ResponseCookie cookie = ResponseCookie.from("accessToken", "")
                .httpOnly(true)
                .secure(cookieSecure)
                .path("/")
                .maxAge(0)
                .sameSite(cookieSameSite)
                .build();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE , cookie.toString())
                .body("Logged out  Successfully ");
    }

    @GetMapping("/auth/me")
    public ResponseEntity<Map<String , String >> getCurrUser(Authentication authentication){
        String username = authentication.getName();

        String role = authentication.getAuthorities()
                .stream()
                .findFirst()
                .map(GrantedAuthority::getAuthority)
                .orElse("");

        if(role.startsWith("ROLE_")){
            role = role.substring(5);
        }

        return ResponseEntity.ok(
                Map.of(
                        "username" , username,
                         "role" , role
                )
        );
    }

}
