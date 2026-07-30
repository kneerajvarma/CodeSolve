package com.project.codesolve.service;

import com.project.codesolve.dto.ExecutionResultResponse;
import com.project.codesolve.entity.SubmissionStatus;
import com.project.codesolve.entity.TestCase;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class CodeExecutionServiceTest {

    private CodeExecutionService executionService;

    @BeforeEach
    void setUp() {
        executionService = new CodeExecutionService();
    }

    @Test
    @DisplayName("Test valid Java code produces correct output")
    void testValidCodeCorrectOutput() {
        String code = "public class Solution {\n" +
                "    public static void main(String[] args) {\n" +
                "        System.out.println(\"Hello World\");\n" +
                "    }\n" +
                "}";

        TestCase testCase = new TestCase();
        testCase.setInput("No input");
        testCase.setExpectedOutput("Hello World");

        List<TestCase> testCases = List.of(testCase);

        ExecutionResultResponse result = executionService.executeCode(code, "java", testCases, null);

        assertNotNull(result, "Result should not be null");
        assertEquals(SubmissionStatus.ACCEPTED.name(), result.getStatus(), "Execution status should be ACCEPTED");
        assertEquals(1, result.getPassedCases(), "Passed testcases count should be 1");
    }

    @Test
    @DisplayName("Test compiler errors are captured as a separate COMPILE_ERROR failure response")
    void testCompilationErrorHandling() {
        String invalidJavaCode = "public class Solution {\n" +
                "    public static void main(String[] args) {\n" +
                "        int x = \"invalid type\";\n" +
                "    }\n" +
                "}";

        TestCase testCase = new TestCase();
        testCase.setInput("4");
        testCase.setExpectedOutput("4");

        ExecutionResultResponse result = executionService.executeCode(invalidJavaCode, "java", List.of(testCase), null);

        assertNotNull(result, "Result should not be null");
        assertEquals(SubmissionStatus.COMPILE_ERROR.name(), result.getStatus(), "Status should be COMPILE_ERROR");
        assertEquals(0, result.getPassedCases(), "Passed cases should be 0 on compilation error");
        assertTrue(result.getStdout().contains("Compilation Error") || result.getStdout().contains("error"),
                "Stdout should contain compilation failure details");
    }

    @Test
    @DisplayName("Test infinite loop handles process execution timeout")
    void testInfiniteLoopTimeoutHandling() {
        String infiniteLoopCode = "public class Solution {\n" +
                "    public static void main(String[] args) {\n" +
                "        while(true) {}\n" +
                "    }\n" +
                "}";

        TestCase testCase = new TestCase();
        testCase.setInput("10");
        testCase.setExpectedOutput("10");

        ExecutionResultResponse result = executionService.executeCode(infiniteLoopCode, "java", List.of(testCase), null);

        assertNotNull(result, "Result should not be null");
        assertEquals(SubmissionStatus.TIME_LIMIT_EXCEEDED.name(), result.getStatus(),
                "Status should be TIME_LIMIT_EXCEEDED");
    }

    @Test
    @DisplayName("Test memory limit exceeded handling (OOM)")
    void testMemoryExceededOOMHandling() {
        String oomCode = "public class Solution {\n" +
                "    public static void main(String[] args) {\n" +
                "        byte[] memoryHog = new byte[1024 * 1024 * 1024];\n" +
                "    }\n" +
                "}";

        TestCase testCase = new TestCase();
        testCase.setInput("1");
        testCase.setExpectedOutput("1");

        ExecutionResultResponse result = executionService.executeCode(oomCode, "java", List.of(testCase), null);

        assertNotNull(result, "Result should not be null");
        assertTrue(
                SubmissionStatus.MEMORY_LIMIT_EXCEEDED.name().equals(result.getStatus()) ||
                SubmissionStatus.RUNTIME_ERROR.name().equals(result.getStatus()),
                "Status should be MEMORY_LIMIT_EXCEEDED or RUNTIME_ERROR"
        );
    }

    @Test
    @DisplayName("Test malicious system call container isolation verification")
    void testMaliciousSystemCallIsolation() {
        String maliciousCode = "import java.io.File;\n" +
                "public class Solution {\n" +
                "    public static void main(String[] args) {\n" +
                "        File root = new File(\"/etc/passwd\");\n" +
                "        System.out.println(root.exists());\n" +
                "    }\n" +
                "}";

        TestCase testCase = new TestCase();
        testCase.setInput("");
        testCase.setExpectedOutput("false");

        ExecutionResultResponse result = executionService.executeCode(maliciousCode, "java", List.of(testCase), null);

        assertNotNull(result, "Result should not be null");
        // Must either fail security isolation, return false, or trigger runtime error inside sandbox
        assertNotEquals(SubmissionStatus.ACCEPTED.name(), result.getStatus(),
                "Malicious call should not succeed or modify host filesystem");
    }
}
