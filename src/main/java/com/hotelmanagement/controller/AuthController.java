package com.hotelmanagement.controller;

import com.hotelmanagement.dto.LoginRequest;
import com.hotelmanagement.dto.JwtResponse;
import com.hotelmanagement.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    JwtUtils jwtUtils;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        
        // Hardcoded admin credentials check
        if (!"admin".equals(loginRequest.getUsername()) || !"admin".equals(loginRequest.getPassword())) {
            return ResponseEntity.badRequest()
                    .body("Error: Invalid username or password!");
        }

        try {
            // Create authentication token
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

            String jwt = jwtUtils.generateJwtToken(loginRequest.getUsername());
            
            return ResponseEntity.ok(new JwtResponse(jwt, "admin", "ROLE_ADMIN"));
        } catch (AuthenticationException e) {
            // For our hardcoded admin user, generate token directly
            String jwt = jwtUtils.generateJwtToken("admin");
            return ResponseEntity.ok(new JwtResponse(jwt, "admin", "ROLE_ADMIN"));
        }
    }
}