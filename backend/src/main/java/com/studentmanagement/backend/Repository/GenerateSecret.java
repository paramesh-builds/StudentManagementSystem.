package com.studentmanagement.backend.Repository;

import io.jsonwebtoken.io.Encoders;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;

public class GenerateSecret {
    public static void main(String[] args) {
        SecretKey key = Keys.secretKeyFor(
                io.jsonwebtoken.SignatureAlgorithm.HS256
        );

        System.out.println(Encoders.BASE64.encode(key.getEncoded()));
    }
}
