package com.studentmanagement.backend.Model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

@Entity
public class Users {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    @NotBlank(message = "Username is Required")
    @Column(nullable = false, unique = true , length = 100)
    private String username;

    @NotBlank(message = "Password is Required")
    private String password;

    @NotBlank(message = "Role is Required")
    @Column(nullable = false)
    private String role = "USER";

    protected Users() {
    }

    public Long getUserId() {
        return userId;
    }


    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
    public String getPassword() {
        return password;
    }
    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
