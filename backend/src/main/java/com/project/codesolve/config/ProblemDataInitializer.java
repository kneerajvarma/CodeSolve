package com.project.codesolve.config;

import com.project.codesolve.entity.Problem;
import com.project.codesolve.repository.ProblemRepository;
import com.project.codesolve.repository.TestCaseRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class ProblemDataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(ProblemDataInitializer.class);

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;

    public ProblemDataInitializer(ProblemRepository problemRepository, TestCaseRepository testCaseRepository) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
    }

    @Override
    public void run(String... args) {
        log.info("Checking and seeding coding problems into database...");
        seedProblemIfMissing("two-sum", "Two Sum", "Arrays", "EASY", "49.2%", "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.");
        seedProblemIfMissing("add-two-numbers", "Add Two Numbers", "Linked List", "MEDIUM", "40.1%", "Add two numbers given as linked lists and return the result linked list.");
        seedProblemIfMissing("longest-substring-without-repeating-characters", "Longest Substring Without Repeating Characters", "Sliding Window", "MEDIUM", "34.3%", "Given a string `s`, find the length of the longest substring without repeating characters.");
        seedProblemIfMissing("reverse-a-string", "Reverse a String", "Strings", "EASY", "85.4%", "Given a string `s`, return the reversed string.");
        seedProblemIfMissing("find-maximum-number", "Find Maximum Number", "Arrays", "EASY", "89.1%", "Given an array of numbers `nums`, find and return the largest number in the array.");
        seedProblemIfMissing("fizzbuzz-basic", "FizzBuzz Basic", "Basic Math", "EASY", "91.2%", "Given an integer `n`, return \"Fizz\" if divisible by 3, \"Buzz\" if divisible by 5, \"FizzBuzz\" if divisible by both.");
        seedProblemIfMissing("even-or-odd-number", "Even or Odd Number", "Basic Math", "EASY", "94.5%", "Given an integer `n`, return \"Even\" if `n` is an even number, otherwise return \"Odd\".");
        seedProblemIfMissing("print-hello-world", "Print Hello World", "Basics", "EASY", "98.1%", "Return the string \"Hello World\".");
    }

    private void seedProblemIfMissing(String slug, String title, String category, String difficulty, String acceptance, String description) {
        if (!problemRepository.existsBySlug(slug)) {
            Problem p = new Problem();
            p.setSlug(slug);
            p.setTitle(title);
            p.setCategory(category);
            p.setDifficulty(difficulty);
            p.setAcceptance(acceptance);
            p.setStatus("UNSOLVED");
            p.setDescription(description);
            p = problemRepository.save(p);
            seedTestCasesForProblem(p, slug);
        } else {
            Problem p = problemRepository.findBySlug(slug).orElse(null);
            if (p != null && testCaseRepository.findByProblemId(p.getId()).isEmpty()) {
                seedTestCasesForProblem(p, slug);
            }
        }
    }

    private void seedTestCasesForProblem(Problem p, String slug) {
        if ("two-sum".equals(slug)) {
            createTestCase(p, "nums = [2, 7, 11, 15], target = 9", "0 1", false);
            createTestCase(p, "nums = [3, 2, 4], target = 6", "1 2", false);
        } else if ("even-or-odd-number".equals(slug)) {
            createTestCase(p, "4", "Even", false);
            createTestCase(p, "7", "Odd", false);
        } else if ("print-hello-world".equals(slug)) {
            createTestCase(p, "No input", "Hello World", false);
        } else if ("reverse-a-string".equals(slug)) {
            createTestCase(p, "hello", "olleh", false);
        } else if ("find-maximum-number".equals(slug)) {
            createTestCase(p, "3 7 2 9 5", "9", false);
        } else if ("fizzbuzz-basic".equals(slug)) {
            createTestCase(p, "15", "FizzBuzz", false);
        } else if ("add-two-numbers".equals(slug)) {
            createTestCase(p, "l1 = [2,4,3], l2 = [5,6,4]", "7 0 8", false);
        } else if ("longest-substring-without-repeating-characters".equals(slug)) {
            createTestCase(p, "abcabcbb", "3", false);
        }
    }

    private void createTestCase(Problem problem, String input, String expectedOutput, boolean isHidden) {
        com.project.codesolve.entity.TestCase tc = new com.project.codesolve.entity.TestCase();
        tc.setProblem(problem);
        tc.setInput(input);
        tc.setExpectedOutput(expectedOutput);
        tc.setIsHidden(isHidden);
        testCaseRepository.save(tc);
    }
}
