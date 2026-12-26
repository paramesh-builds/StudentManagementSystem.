package com.studentmanagement.backend.Repository;

import io.jsonwebtoken.io.Encoders;
import io.jsonwebtoken.Jwts;

import javax.crypto.SecretKey;

public class GenerateSecret {
    public static void main(String[] args) {
        SecretKey key = Jwts.SIG.HS256.key().build();

        System.out.println(Encoders.BASE64.encode(key.getEncoded()));
    }
}
