package com.project.codesolve.dto;

import jakarta.validation.constraints.NotBlank;

public class RunCodeRequest {

    @NotBlank(message = "Problem ID is required")
    private String problemId;

    @NotBlank(message = "Code is required")
    private String code;

    @NotBlank(message = "Language is required")
    private String language;

    private String customInput;

    public RunCodeRequest() {}

    public RunCodeRequest(String problemId, String code, String language, String customInput) {
        this.problemId = problemId;
        this.code = code;
        this.language = language;
        this.customInput = customInput;
    }

    public String getProblemId() { return problemId; }
    public void setProblemId(String problemId) { this.problemId = problemId; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getCustomInput() { return customInput; }
    public void setCustomInput(String customInput) { this.customInput = customInput; }
}
