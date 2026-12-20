package com.studentmanagement.backend.Controller;

import com.studentmanagement.backend.Model.Users;
import com.studentmanagement.backend.Service.UserSerivce;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class UserController {
    private final UserSerivce service;

    UserController(UserSerivce service){

        this.service = service;
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(@Valid @RequestBody Users user){
        service.register(user);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("Registered Successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@Valid @RequestBody Users user){
        String token = service.verify(user);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(token);
    }
}
