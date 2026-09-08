package com.project.codesolve.service;

import com.project.codesolve.exception.RateLimitException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class RateLimiterServiceTest {

    private RateLimiterService rateLimiterService;

    @BeforeEach
    void setUp() {
        rateLimiterService = new RateLimiterService();
        rateLimiterService.reset();
    }

    @Test
    @DisplayName("Test rate limiter allows up to 5 submissions per minute")
    void testAllowsUpToFiveSubmissions() {
        Long userId = 1L;
        Long problemId = 100L;

        for (int i = 0; i < 5; i++) {
            assertDoesNotThrow(() -> rateLimiterService.checkRateLimit(userId, problemId));
        }
    }

    @Test
    @DisplayName("Test rate limiter throws RateLimitException on 6th submission")
    void testRejectsSixthSubmission() {
        Long userId = 1L;
        Long problemId = 100L;

        for (int i = 0; i < 5; i++) {
            rateLimiterService.checkRateLimit(userId, problemId);
        }

        RateLimitException exception = assertThrows(RateLimitException.class,
                () -> rateLimiterService.checkRateLimit(userId, problemId));

        assertTrue(exception.getMessage().contains("Rate limit exceeded"));
    }
}
