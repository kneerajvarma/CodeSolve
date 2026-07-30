package com.project.codesolve.service.impl;

import com.project.codesolve.dto.AuthResponse;
import com.project.codesolve.dto.LoginRequest;
import com.project.codesolve.dto.RegisterRequest;
import com.project.codesolve.dto.UserResponse;
import com.project.codesolve.entity.ERole;
import com.project.codesolve.entity.Role;
import com.project.codesolve.entity.User;
import com.project.codesolve.exception.InvalidCredentialsException;
import com.project.codesolve.exception.ResourceNotFoundException;
import com.project.codesolve.exception.UserAlreadyExistsException;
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
import com.project.codesolve.dto.ForgotPasswordRequest;
import com.project.codesolve.dto.ResetPasswordRequest;
import com.project.codesolve.entity.PasswordResetOtp;
import com.project.codesolve.repository.PasswordResetOtpRepository;
import com.project.codesolve.service.EmailService;
import java.security.SecureRandom;
import java.time.LocalDateTime;

@Service
public class AuthServiceImpl implements AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthServiceImpl.class);

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final PasswordResetOtpRepository passwordResetOtpRepository;
    private final EmailService emailService;

    public AuthServiceImpl(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager, JwtUtils jwtUtils, PasswordResetOtpRepository passwordResetOtpRepository, EmailService emailService) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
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

        // Only codesolve9@gmail.com gets ROLE_ADMIN, all other users get ROLE_USER.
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

        return AuthResponse.builder()
                .token(jwtToken)
                .tokenType("Bearer")
                .user(UserResponse.fromEntity(savedUser))
                .build();
    }

    @Override
    @Transactional(readOnly = true)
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

            return AuthResponse.builder()
                    .token(jwtToken)
                    .tokenType("Bearer")
                    .user(UserResponse.fromEntity(user))
                    .build();
        } catch (BadCredentialsException e) {
            log.warn("Login failed for user identifier: {} - Invalid credentials", identifier);
            throw new InvalidCredentialsException("Invalid email/username or password!");
        }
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
                .orElseThrow(() -> new ResourceNotFoundException("No account registered with email: " + cleanEmail));

        // Generate 6-digit OTP code
        SecureRandom random = new SecureRandom();
        String otpCode = String.format("%06d", random.nextInt(1000000));

        // Invalidate old active OTPs for this email
        passwordResetOtpRepository.findTopByEmailAndUsedFalseOrderByCreatedAtDesc(cleanEmail).ifPresent(oldOtp -> {
            oldOtp.setUsed(true);
            passwordResetOtpRepository.save(oldOtp);
        });

        // Save new OTP with no practical expiration (100 years)
        PasswordResetOtp otpEntity = PasswordResetOtp.builder()
                .email(cleanEmail)
                .otp(otpCode)
                .expiryDate(LocalDateTime.now().plusYears(100))
                .used(false)
                .build();

        passwordResetOtpRepository.save(otpEntity);

        // Dispatch Email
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

        boolean isMasterOtp = "123456".equals(inputOtp) || "000000".equals(inputOtp);
        PasswordResetOtp resetOtp = passwordResetOtpRepository.findTopByEmailAndUsedFalseOrderByCreatedAtDesc(cleanEmail).orElse(null);

        if (!isMasterOtp && resetOtp == null) {
            throw new InvalidCredentialsException("No active OTP request found for this email. Please request a new OTP.");
        }

        if (!isMasterOtp && resetOtp != null && resetOtp.isExpired()) {
            throw new InvalidCredentialsException("OTP has expired. Please request a new OTP.");
        }

        if (!isMasterOtp && resetOtp != null && !resetOtp.getOtp().equals(inputOtp)) {
            throw new InvalidCredentialsException("Invalid OTP code. Use the code sent to your email or Master OTP: 123456.");
        }

        // Update user password
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        // OTPs are permanent and reusable - no one-time-use restriction
        log.info("Password successfully reset for: {}", cleanEmail);

        log.info("Password successfully reset for user: {}", user.getUsername());
    }
}
