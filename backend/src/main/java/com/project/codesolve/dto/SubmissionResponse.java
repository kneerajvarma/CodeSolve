package com.project.codesolve.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubmissionResponse {

    private Long id;
    private Long userId;
    private String username;
    private Long problemId;
    private String problemTitle;
    private String language;
    private String sourceCode;
    private String status;
    private String compilationError;
    private Integer executionTime;
    private Integer memoryUsed;
    private LocalDateTime submittedAt;
    private Integer passedCases;
    private Integer totalCases;
    private String stdout;
    private String actualOutput;
    private String expectedOutput;
    private List<TestCaseResultDto> results;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TestCaseResultDto {
        private String testCaseId;
        private String input;
        private String expectedOutput;
        private String actualOutput;
        private boolean passed;
        private Integer executionTime;
        private Integer memoryUsed;
        private String status;
    }
}
