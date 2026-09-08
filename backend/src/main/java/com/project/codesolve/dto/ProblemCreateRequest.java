package com.project.codesolve.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProblemCreateRequest {

    @Valid
    @NotNull(message = "Problem details are required")
    private ProblemDetail problem;

    private List<TestCaseDto> testCases = new ArrayList<>();

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ProblemDetail {
        private Long id;

        @NotBlank(message = "Title is required")
        private String title;

        private String slug;

        @NotBlank(message = "Description is required")
        private String description;

        private String difficulty;

        private String inputFormat;
        private String outputFormat;
        private String constraints;
        private String sampleInput;
        private String sampleOutput;
        private String category;
        private String acceptance;
        private String status;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TestCaseDto {
        private Long id;
        @NotBlank(message = "TestCase input is required")
        private String input;
        @NotBlank(message = "TestCase expectedOutput is required")
        private String expectedOutput;
        private Boolean isHidden = false;
        private Boolean hidden = false;
    }
}
