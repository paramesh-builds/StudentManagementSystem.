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



    @Column(nullable = true)
    private String password;

    @NotBlank(message = "Role is Required")
    @Column(nullable = false)
    private String role = "USER";

    @Column(nullable = false)
    private String provider = "LOCAL";

    @Column(nullable = true)
    private String providerId;

    @Column(nullable = false)
    private Integer tokenVersion = 0;

    public Integer getTokenVersion() {
        return tokenVersion;
    }

    public void setTokenVersion(Integer tokenVersion) {
        this.tokenVersion = tokenVersion;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public void setProviderId(String providerId) {
        this.providerId = providerId;
    }

    public String getProviderId() {
        return providerId;
    }

    public Users() {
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
