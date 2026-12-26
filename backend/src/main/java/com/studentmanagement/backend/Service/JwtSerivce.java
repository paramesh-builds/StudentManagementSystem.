package com.studentmanagement.backend.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.io.IOException;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
public class JwtSerivce {


    @Value("${jwt.secret}")
    private String secretKey;


    private static final long JWT_EXPIRATION = 60 * 60 * 1000;

    public String genrateToken(String username , String role , Integer tokenVersion){

        Map<String, Object> claims = new HashMap<>();

        claims.put("role", role);
        claims.put("tokenVersion", tokenVersion);

        return Jwts.builder()
                .claims(claims)
                .subject(username)
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + JWT_EXPIRATION))
                .signWith(getKey())
                .compact();
    }
    public SecretKey getKey(){
        byte[] keybyts = Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keybyts);
    }

    public String extractUsername(String token) throws IOException {

          return  extractClaims(token , Claims::getSubject);

    }

    private <T> T extractClaims(String token, Function<Claims,T> claimResolver) {
        final Claims claims = extractAllClaims(token);
        return claimResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts
                .parser()
                .verifyWith(getKey())
                .build()
                .parseSignedClaims(token) // checks the expiration,issued automatically
                .getPayload();
    }

    public boolean validate(String token, UserDetails userDetails) throws IOException {
        final String username = extractUsername(token);
        return username.equals(userDetails.getUsername());
    }


    public Integer extractTokenVersion(String token) {
        return extractClaims(token,
                claims -> claims.get("tokenVersion", Integer.class));
    }
}
