package com.project.codesolve.dto;

import java.util.List;

public class ExecutionResultResponse {
    private String status; // ACCEPTED, WRONG_ANSWER, COMPILE_ERROR, RUNTIME_ERROR
    private String runtime;
    private String memory;
    private String stdout;
    private String actualOutput;
    private String expectedOutput;
    private int passedCases;
    private int totalCases;
    private List<TestCaseResult> details;

    public static class TestCaseResult {
        private String testCaseId;
        private String input;
        private String expectedOutput;
        private String actualOutput;
        private boolean passed;

        public TestCaseResult() {}
        public TestCaseResult(String testCaseId, String input, String expectedOutput, String actualOutput, boolean passed) {
            this.testCaseId = testCaseId;
            this.input = input;
            this.expectedOutput = expectedOutput;
            this.actualOutput = actualOutput;
            this.passed = passed;
        }

        public String getTestCaseId() { return testCaseId; }
        public void setTestCaseId(String testCaseId) { this.testCaseId = testCaseId; }
        public String getInput() { return input; }
        public void setInput(String input) { this.input = input; }
        public String getExpectedOutput() { return expectedOutput; }
        public void setExpectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; }
        public String getActualOutput() { return actualOutput; }
        public void setActualOutput(String actualOutput) { this.actualOutput = actualOutput; }
        public boolean isPassed() { return passed; }
        public void setPassed(boolean passed) { this.passed = passed; }
    }

    public ExecutionResultResponse() {}

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getRuntime() { return runtime; }
    public void setRuntime(String runtime) { this.runtime = runtime; }

    public String getMemory() { return memory; }
    public void setMemory(String memory) { this.memory = memory; }

    public String getStdout() { return stdout; }
    public void setStdout(String stdout) { this.stdout = stdout; }

    public String getActualOutput() { return actualOutput; }
    public void setActualOutput(String actualOutput) { this.actualOutput = actualOutput; }

    public String getExpectedOutput() { return expectedOutput; }
    public void setExpectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; }

    public int getPassedCases() { return passedCases; }
    public void setPassedCases(int passedCases) { this.passedCases = passedCases; }

    public int getTotalCases() { return totalCases; }
    public void setTotalCases(int totalCases) { this.totalCases = totalCases; }

    public List<TestCaseResult> getDetails() { return details; }
    public void setDetails(List<TestCaseResult> details) { this.details = details; }
}
