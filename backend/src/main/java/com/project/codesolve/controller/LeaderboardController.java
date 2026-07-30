package com.project.codesolve.controller;

import com.project.codesolve.dto.UserResponse;
import com.project.codesolve.entity.User;
import com.project.codesolve.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping({"/api/v1/leaderboard", "/leaderboard"})
@Tag(name = "Leaderboard Controller", description = "Real-time user rankings and performance leaderboard")
public class LeaderboardController {

    private final UserRepository userRepository;

    public LeaderboardController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    @Operation(summary = "Get global leaderboard", description = "Retrieves live global user rankings sorted by rating and solved count")
    public ResponseEntity<List<UserResponse>> getLeaderboard() {
        List<User> users = userRepository.findAll(Sort.by(Sort.Direction.DESC, "rating", "solvedCount"));
        List<UserResponse> leaderboard = users.stream()
                .map(UserResponse::fromEntity)
                .collect(Collectors.toList());
        return ResponseEntity.ok(leaderboard);
    }
}
