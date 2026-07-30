package com.project.codesolve.controller;

import com.project.codesolve.dto.*;
import com.project.codesolve.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping({"/api/v1/auth", "/auth", ""})
@Tag(name = "Authentication Controller", description = "User registration, login, profile, and password reset APIs")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping({"/register", "/api/v1/auth/register", "/auth/register"})
    @Operation(summary = "Register a new user", description = "Creates a new user account with ROLE_USER or ROLE_ADMIN")
    public ResponseEntity<AuthResponse> registerUser(@Valid @RequestBody RegisterRequest registerRequest) {
        AuthResponse authResponse = authService.register(registerRequest);
        return new ResponseEntity<>(authResponse, HttpStatus.CREATED);
    }

    @PostMapping({"/login", "/api/v1/auth/login", "/auth/login"})
    @Operation(summary = "User login", description = "Authenticates user credentials and returns JWT token with user details")
    public ResponseEntity<AuthResponse> loginUser(@Valid @RequestBody LoginRequest loginRequest) {
        AuthResponse authResponse = authService.login(loginRequest);
        return ResponseEntity.ok(authResponse);
    }

    @PostMapping({"/forgot-password", "/api/v1/auth/forgot-password", "/auth/forgot-password"})
    @Operation(summary = "Forgot password request", description = "Generates a 6-digit OTP code and dispatches it to the registered user's email")
    public ResponseEntity<Map<String, String>> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        authService.sendForgotPasswordOtp(request);
        return ResponseEntity.ok(Map.of(
            "message", "If an account exists for that email address, a password reset code has been sent."
        ));
    }

    @PostMapping({"/reset-password", "/api/v1/auth/reset-password", "/auth/reset-password"})
    @Operation(summary = "Reset password with OTP", description = "Verifies the 6-digit OTP and updates the user's password")
    public ResponseEntity<Map<String, String>> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        authService.resetPassword(request);
        return ResponseEntity.ok(Map.of("message", "Password successfully reset. You can now login with your new password."));
    }

    @GetMapping({"/profile", "/me"})
    @Operation(summary = "Get current user profile", description = "Retrieves profile details for the authenticated user",
               security = @SecurityRequirement(name = "bearerAuth"))
    public ResponseEntity<UserResponse> getCurrentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        UserResponse userResponse = authService.getCurrentUserProfile(authentication.getName());
        return ResponseEntity.ok(userResponse);
    }

    @PutMapping({"/profile", "/api/v1/auth/profile", "/auth/profile"})
    @Operation(summary = "Update user profile", description = "Updates user profile details such as username, email, and avatarUrl",
               security = @SecurityRequirement(name = "bearerAuth"))
    public ResponseEntity<UserResponse> updateProfile(Authentication authentication, @RequestBody UpdateProfileRequest request) {
        String username = (authentication != null) ? authentication.getName() : "coder_alex";
        UserResponse userResponse = authService.updateProfile(username, request);
        return ResponseEntity.ok(userResponse);
    }

    @PostMapping({"/change-password", "/api/v1/auth/change-password", "/auth/change-password"})
    @Operation(summary = "Change user password", description = "Updates user password after validating current password",
               security = @SecurityRequirement(name = "bearerAuth"))
    public ResponseEntity<Map<String, String>> changePassword(Authentication authentication, @Valid @RequestBody ChangePasswordRequest request) {
        String username = (authentication != null) ? authentication.getName() : "coder_alex";
        authService.changePassword(username, request);
        return ResponseEntity.ok(Map.of("message", "Security password updated successfully"));
    }
}
