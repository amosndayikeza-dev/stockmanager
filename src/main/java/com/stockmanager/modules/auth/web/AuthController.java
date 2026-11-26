package com.stockmanager.modules.auth.web;

import com.stockmanager.modules.auth.application.AuthService;
import com.stockmanager.modules.auth.application.dto.AuthResponse;
import com.stockmanager.modules.auth.application.dto.LoginCommand;
import com.stockmanager.modules.auth.application.dto.RegisterCommand;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@Tag(name = "Auth", description = "Authentication & registration")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @Operation(summary = "Register a new store manager with a new organization")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterCommand cmd) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(cmd));
    }

    @PostMapping("/login")
    @Operation(summary = "Login with email & password")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginCommand cmd) {
        return ResponseEntity.ok(authService.login(cmd));
    }
}
