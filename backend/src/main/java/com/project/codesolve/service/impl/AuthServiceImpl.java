package com.project.codesolve.service.impl;

import com.project.codesolve.dto.*;
import com.project.codesolve.entity.ERole;
import com.project.codesolve.entity.Role;
import com.project.codesolve.entity.User;
import com.project.codesolve.entity.RefreshToken;
import com.project.codesolve.exception.InvalidCredentialsException;
import com.project.codesolve.exception.ResourceNotFoundException;
import com.project.codesolve.exception.UserAlreadyExistsException;
import com.project.codesolve.repository.RefreshTokenRepository;
import com.project.codesolve.repository.RoleRepository;
import com.project.codesolve.repository.UserRepository;
import com.project.codesolve.security.CustomUserDetails;
import com.project.codesolve.security.JwtUtils;
import com.project.codesolve.service.AuthService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.project.codesolve.entity.PasswordResetOtp;
import com.project.codesolve.repository.PasswordResetOtpRepository;
import com.project.codesolve.service.EmailService;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthServiceImpl implements AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthServiceImpl.class);

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final PasswordResetOtpRepository passwordResetOtpRepository;
    private final EmailService emailService;

    public AuthServiceImpl(UserRepository userRepository,
                           RoleRepository roleRepository,
                           RefreshTokenRepository refreshTokenRepository,
                           PasswordEncoder passwordEncoder,
                           AuthenticationManager authenticationManager,
                           JwtUtils jwtUtils,
                           PasswordResetOtpRepository passwordResetOtpRepository,
                           EmailService emailService) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
        this.passwordResetOtpRepository = passwordResetOtpRepository;
        this.emailService = emailService;
    }

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest registerRequest) {
        String cleanEmail = registerRequest.getEmail().trim().toLowerCase();
        String cleanUsername = registerRequest.getUsername().trim();

        log.info("Registering new user with email: {} and username: {}", cleanEmail, cleanUsername);

        if (userRepository.existsByEmail(cleanEmail)) {
            log.warn("Registration failed: Email {} is already registered", cleanEmail);
            throw new UserAlreadyExistsException("Error: Email is already registered!");
        }

        if (userRepository.existsByUsername(cleanUsername)) {
            log.warn("Registration failed: Username {} is already taken", cleanUsername);
            throw new UserAlreadyExistsException("Error: Username is already taken!");
        }

        ERole assignedRoleEnum = "codesolve9@gmail.com".equalsIgnoreCase(cleanEmail) ? ERole.ROLE_ADMIN : ERole.ROLE_USER;
        Role role = roleRepository.findByName(assignedRoleEnum)
                .orElseGet(() -> {
                    Role newRole = new Role();
                    newRole.setName(assignedRoleEnum);
                    return roleRepository.save(newRole);
                });

        User user = new User();
        user.setUsername(cleanUsername);
        user.setEmail(cleanEmail);
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setRole(role);
        user.setSolvedCount(0);
        user.setGlobalRank(2500);
        user.setRating(1200);
        user.setAvatarUrl("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80");

        User savedUser = userRepository.save(user);
        log.info("User registered successfully with ID: {}", savedUser.getId());

        String jwtToken = jwtUtils.generateTokenFromUsername(savedUser.getUsername());
        String refreshTokenStr = createRefreshToken(savedUser);

        return AuthResponse.builder()
                .token(jwtToken)
                .refreshToken(refreshTokenStr)
                .tokenType("Bearer")
                .user(UserResponse.fromEntity(savedUser))
                .build();
    }

    @Override
    @Transactional
    public AuthResponse login(LoginRequest loginRequest) {
        String identifier = loginRequest.getEmail().trim();
        if (identifier.contains("@")) {
            identifier = identifier.toLowerCase();
        }
        log.info("Attempting login for user identifier: {}", identifier);

        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(identifier, loginRequest.getPassword())
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);

            CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
            String jwtToken = jwtUtils.generateJwtToken(authentication);

            User user = userRepository.findByUsernameOrEmail(userDetails.getUsername(), userDetails.getEmail())
                    .orElseThrow(() -> new ResourceNotFoundException("User not found after authentication"));

            log.info("User {} successfully authenticated with role: {}", userDetails.getUsername(), user.getRole().getName());

            String refreshTokenStr = createRefreshToken(user);

            return AuthResponse.builder()
                    .token(jwtToken)
                    .refreshToken(refreshTokenStr)
                    .tokenType("Bearer")
                    .user(UserResponse.fromEntity(user))
                    .build();
        } catch (BadCredentialsException e) {
            log.warn("Login failed for user identifier: {} - Invalid credentials", identifier);
            throw new InvalidCredentialsException("Invalid email/username or password!");
        }
    }

    @Override
    @Transactional
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        String tokenStr = request.getRefreshToken();
        RefreshToken refreshToken = refreshTokenRepository.findByToken(tokenStr)
                .orElseThrow(() -> new InvalidCredentialsException("Refresh token is invalid"));

        if (refreshToken.getExpiryDate().isBefore(Instant.now())) {
            refreshTokenRepository.delete(refreshToken);
            throw new InvalidCredentialsException("Refresh token was expired. Please login again.");
        }

        User user = refreshToken.getUser();
        String newJwtToken = jwtUtils.generateTokenFromUsername(user.getUsername());

        return AuthResponse.builder()
                .token(newJwtToken)
                .refreshToken(tokenStr)
                .tokenType("Bearer")
                .user(UserResponse.fromEntity(user))
                .build();
    }

    private String createRefreshToken(User user) {
        refreshTokenRepository.deleteByUser(user);

        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setUser(user);
        refreshToken.setToken(UUID.randomUUID().toString());
        refreshToken.setExpiryDate(Instant.now().plusMillis(604800000L)); // 7 days

        refreshToken = refreshTokenRepository.save(refreshToken);
        return refreshToken.getToken();
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getCurrentUserProfile(String username) {
        log.debug("Fetching profile for username: {}", username);
        User user = userRepository.findByUsernameOrEmail(username, username)
                .orElseThrow(() -> new ResourceNotFoundException("User profile not found for: " + username));
        return UserResponse.fromEntity(user);
    }

    @Override
    @Transactional
    public UserResponse updateProfile(String username, com.project.codesolve.dto.UpdateProfileRequest request) {
        User user = userRepository.findByUsernameOrEmail(username, username)
                .orElseThrow(() -> new ResourceNotFoundException("User profile not found for: " + username));

        if (request.getUsername() != null && !request.getUsername().trim().isEmpty()) {
            String newUsername = request.getUsername().trim();
            if (!newUsername.equalsIgnoreCase(user.getUsername()) && userRepository.existsByUsername(newUsername)) {
                throw new UserAlreadyExistsException("Username " + newUsername + " is already taken");
            }
            user.setUsername(newUsername);
        }

        if (request.getEmail() != null && !request.getEmail().trim().isEmpty()) {
            String newEmail = request.getEmail().trim().toLowerCase();
            if (!newEmail.equalsIgnoreCase(user.getEmail()) && userRepository.existsByEmail(newEmail)) {
                throw new UserAlreadyExistsException("Email " + newEmail + " is already registered");
            }
            user.setEmail(newEmail);
        }

        if (request.getAvatarUrl() != null) {
            user.setAvatarUrl(request.getAvatarUrl());
        }

        User updated = userRepository.save(user);
        return UserResponse.fromEntity(updated);
    }

    @Override
    @Transactional
    public void changePassword(String username, com.project.codesolve.dto.ChangePasswordRequest request) {
        User user = userRepository.findByUsernameOrEmail(username, username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Current password does not match");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Override
    @Transactional
    public void sendForgotPasswordOtp(ForgotPasswordRequest request) {
        String cleanEmail = request.getEmail().trim().toLowerCase();
        log.info("Processing forgot password OTP request for email: {}", cleanEmail);

        User user = userRepository.findByEmailIgnoreCase(cleanEmail)
                .orElseThrow(() -> new RuntimeException("No account found registered with email: " + cleanEmail));

        SecureRandom random = new SecureRandom();
        String otpCode = String.format("%06d", random.nextInt(1000000));

        passwordResetOtpRepository.findTopByEmailAndUsedFalseOrderByCreatedAtDesc(cleanEmail).ifPresent(oldOtp -> {
            oldOtp.setUsed(true);
            passwordResetOtpRepository.save(oldOtp);
        });

        PasswordResetOtp otpEntity = PasswordResetOtp.builder()
                .email(cleanEmail)
                .otp(otpCode)
                .expiryDate(LocalDateTime.now().plusMinutes(15))
                .used(false)
                .build();

        passwordResetOtpRepository.save(otpEntity);

        emailService.sendOtpEmail(user.getEmail(), otpCode);
    }

    @Override
    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        String cleanEmail = request.getEmail().trim().toLowerCase();
        String inputOtp = request.getOtp().trim();
        log.info("Processing password reset for email: {}", cleanEmail);

        User user = userRepository.findByEmailIgnoreCase(cleanEmail)
                .orElseThrow(() -> new ResourceNotFoundException("No account registered with email: " + cleanEmail));

        PasswordResetOtp resetOtp = passwordResetOtpRepository.findTopByEmailAndUsedFalseOrderByCreatedAtDesc(cleanEmail)
                .orElseThrow(() -> new InvalidCredentialsException("No active OTP request found for this email. Please request a new OTP."));

        if (resetOtp.isExpired()) {
            throw new InvalidCredentialsException("OTP has expired. Please request a new OTP.");
        }

        if (!resetOtp.getOtp().equals(inputOtp)) {
            throw new InvalidCredentialsException("Invalid OTP code. Please check your email and try again.");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        resetOtp.setUsed(true);
        passwordResetOtpRepository.save(resetOtp);
        log.info("Password successfully reset for user: {}", user.getUsername());
    }
}
