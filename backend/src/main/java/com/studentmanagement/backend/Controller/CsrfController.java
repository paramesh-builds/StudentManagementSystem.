package com.studentmanagement.backend.Controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class CsrfController {
    @GetMapping("/csrf")
    public Map<String,String> getCsrfToken(HttpServletRequest request){
        String token = (String) request.getAttribute("csrfTokenForClient");

        return Map.of("token",token);
    }
}
