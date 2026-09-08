package com.project.codesolve.service;

import com.project.codesolve.dto.ExecutionResultResponse;
import com.project.codesolve.entity.SubmissionStatus;
import com.project.codesolve.entity.TestCase;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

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
    @DisplayName("Test valid Python solution produces correct output")
    void testValidPythonSolution() {
        String code = "print('Hello World')";

        TestCase testCase = new TestCase();
        testCase.setInput("");
        testCase.setExpectedOutput("Hello World");

        ExecutionResultResponse result = executionService.executeCode(code, "python", List.of(testCase), null);

        assertNotNull(result);
        assertEquals(SubmissionStatus.ACCEPTED.name(), result.getStatus());
    }

    @Test
    @DisplayName("Test valid C++ solution produces correct output")
    void testValidCppSolution() {
        String code = "#include <iostream>\n" +
                "using namespace std;\n" +
                "int main() {\n" +
                "    cout << \"Hello World\" << endl;\n" +
                "    return 0;\n" +
                "}";

        TestCase testCase = new TestCase();
        testCase.setInput("");
        testCase.setExpectedOutput("Hello World");

        ExecutionResultResponse result = executionService.executeCode(code, "cpp", List.of(testCase), null);

        assertNotNull(result);
        assertEquals(SubmissionStatus.ACCEPTED.name(), result.getStatus());
    }

    @Test
    @DisplayName("Test valid JavaScript solution produces correct output")
    void testValidJavaScriptSolution() {
        String code = "console.log('Hello World');";

        TestCase testCase = new TestCase();
        testCase.setInput("");
        testCase.setExpectedOutput("Hello World");

        ExecutionResultResponse result = executionService.executeCode(code, "javascript", List.of(testCase), null);

        assertNotNull(result);
        assertEquals(SubmissionStatus.ACCEPTED.name(), result.getStatus());
    }

    @Test
    @DisplayName("Test compiler errors are captured as COMPILATION_ERROR failure response")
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
        assertEquals(SubmissionStatus.COMPILATION_ERROR.name(), result.getStatus(), "Status should be COMPILATION_ERROR");
        assertEquals(0, result.getPassedCases(), "Passed cases should be 0 on compilation error");
    }

    @Test
    @DisplayName("Test wrong output triggers WRONG_ANSWER")
    void testWrongAnswerHandling() {
        String wrongCode = "public class Solution {\n" +
                "    public static void main(String[] args) {\n" +
                "        System.out.println(\"WrongAnswer\");\n" +
                "    }\n" +
                "}";

        TestCase testCase = new TestCase();
        testCase.setInput("4");
        testCase.setExpectedOutput("Expected Output");

        ExecutionResultResponse result = executionService.executeCode(wrongCode, "java", List.of(testCase), null);

        assertNotNull(result);
        assertEquals(SubmissionStatus.WRONG_ANSWER.name(), result.getStatus());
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
        assertNotEquals(SubmissionStatus.ACCEPTED.name(), result.getStatus(),
                "Malicious call should not succeed or modify host filesystem");
    }

    @Test
    @DisplayName("Test output comparison normalizes line endings and trailing whitespace")
    void testOutputComparisonNormalization() {
        assertTrue(executionService.compareOutputs("Hello World  \r\n", "Hello World\n"));
        assertTrue(executionService.compareOutputs("Line 1\nLine 2   ", "Line 1\r\nLine 2"));
        assertFalse(executionService.compareOutputs("Different", "Output"));
    }

    @Test
    @DisplayName("Test wrong output for specific input returns WRONG_ANSWER and actual output")
    void testWrongAnswerMismatchOutput() {
        String wrongLogicCode = "public class Solution {\n" +
                "    public static void main(String[] args) {\n" +
                "        System.out.println(\"Even\");\n" +
                "    }\n" +
                "}";

        TestCase tc1 = new TestCase();
        tc1.setInput("4");
        tc1.setExpectedOutput("Even");

        TestCase tc2 = new TestCase();
        tc2.setInput("7");
        tc2.setExpectedOutput("Odd");

        ExecutionResultResponse result = executionService.executeCode(wrongLogicCode, "java", List.of(tc1, tc2), "7");

        assertNotNull(result);
        assertEquals(SubmissionStatus.WRONG_ANSWER.name(), result.getStatus());
        assertEquals("Even", result.getActualOutput());
        assertEquals("Odd", result.getExpectedOutput());
    }

    @Test
    @DisplayName("Test custom input properly matches expected testcase output")
    void testCustomInputMatching() {
        String pythonCode = "import sys\n" +
                "n = int(sys.stdin.read().strip())\n" +
                "if n % 2 == 0:\n" +
                "    print('Even')\n" +
                "else:\n" +
                "    print('Odd')\n";

        TestCase tc1 = new TestCase();
        tc1.setInput("4");
        tc1.setExpectedOutput("Even");

        TestCase tc2 = new TestCase();
        tc2.setInput("7");
        tc2.setExpectedOutput("Odd");

        ExecutionResultResponse result = executionService.executeCode(pythonCode, "python", List.of(tc1, tc2), "7");

        assertNotNull(result);
        assertEquals(SubmissionStatus.ACCEPTED.name(), result.getStatus());
        assertEquals("Odd", result.getActualOutput());
        assertEquals("Odd", result.getExpectedOutput());
    }
}
