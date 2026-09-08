package com.project.codesolve.service;

import com.project.codesolve.dto.*;

public interface AuthService {

    AuthResponse register(RegisterRequest registerRequest);

    AuthResponse login(LoginRequest loginRequest);

    AuthResponse refreshToken(RefreshTokenRequest request);

    UserResponse getCurrentUserProfile(String username);

    UserResponse updateProfile(String username, UpdateProfileRequest request);

    void changePassword(String username, ChangePasswordRequest request);

    void sendForgotPasswordOtp(ForgotPasswordRequest request);

    void resetPassword(ResetPasswordRequest request);
}
