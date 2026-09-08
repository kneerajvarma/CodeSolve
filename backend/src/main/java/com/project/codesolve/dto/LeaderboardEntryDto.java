package com.project.codesolve.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LeaderboardEntryDto {

    private Long id;
    private Long userId;
    private String username;
    private String avatarUrl;
    private Integer solvedCount;
    private Integer totalScore;
    private Integer rank;
    private LocalDateTime lastUpdated;
}
