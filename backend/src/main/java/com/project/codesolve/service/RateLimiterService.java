package com.project.codesolve.service;

import com.project.codesolve.exception.RateLimitException;
import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimiterService {

    private static final int MAX_SUBMISSIONS_PER_MINUTE = 5;
    private final Map<String, Bucket> cache = new ConcurrentHashMap<>();

    public void checkRateLimit(Long userId, Long problemId) {
        String key = (userId != null ? userId : 0L) + ":" + (problemId != null ? problemId : 0L);
        Bucket bucket = cache.computeIfAbsent(key, k -> createNewBucket());

        if (!bucket.tryConsume(1)) {
            throw new RateLimitException("Rate limit exceeded. Maximum 5 submissions per user per problem per minute allowed.");
        }
    }

    public void reset() {
        cache.clear();
    }

    private Bucket createNewBucket() {
        Bandwidth limit = Bandwidth.builder()
                .capacity(MAX_SUBMISSIONS_PER_MINUTE)
                .refillIntervally(MAX_SUBMISSIONS_PER_MINUTE, Duration.ofMinutes(1))
                .build();
        return Bucket.builder()
                .addLimit(limit)
                .build();
    }
}
