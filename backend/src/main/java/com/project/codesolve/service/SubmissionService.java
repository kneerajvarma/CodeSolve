package com.project.codesolve.service;

import com.project.codesolve.dto.ExecutionResultResponse;
import com.project.codesolve.dto.RunCodeRequest;
import com.project.codesolve.entity.*;
import com.project.codesolve.exception.RateLimitException;
import com.project.codesolve.repository.ProblemRepository;
import com.project.codesolve.repository.SubmissionRepository;
import com.project.codesolve.repository.TestCaseRepository;
import com.project.codesolve.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class SubmissionService {

    private static final int MAX_SUBMISSIONS_PER_MINUTE = 5;

    private final CodeExecutionService codeExecutionService;
    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;

    public SubmissionService(CodeExecutionService codeExecutionService, ProblemRepository problemRepository, TestCaseRepository testCaseRepository, SubmissionRepository submissionRepository, UserRepository userRepository) {
        this.codeExecutionService = codeExecutionService;
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.submissionRepository = submissionRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public ExecutionResultResponse runCode(RunCodeRequest request) {
        List<TestCase> testCases = getTestCasesForRequest(request.getProblemId());
        return codeExecutionService.executeCode(request.getCode(), request.getLanguage(), testCases, request.getCustomInput());
    }

    @Transactional
    public ExecutionResultResponse submitCode(String username, RunCodeRequest request) {
        User user = userRepository.findByUsernameIgnoreCaseOrEmailIgnoreCase(username, username).orElse(null);
        Problem problem = findProblemByIdOrSlug(request.getProblemId());

        if (user != null && problem != null) {
            // Check submission rate limit: max 5 submissions per problem per minute per user
            LocalDateTime oneMinuteAgo = LocalDateTime.now().minusMinutes(1);
            long recentSubmissions = submissionRepository.countByUserIdAndProblemIdAndSubmittedAtAfter(
                    user.getId(), problem.getId(), oneMinuteAgo
            );

            if (recentSubmissions >= MAX_SUBMISSIONS_PER_MINUTE) {
                throw new RateLimitException("Rate limit exceeded: Max 5 submissions per problem per minute allowed.");
            }
        }

        List<TestCase> testCases = getTestCasesForRequest(request.getProblemId());
        ExecutionResultResponse result = codeExecutionService.executeCode(request.getCode(), request.getLanguage(), testCases, null);

        if (user != null && problem != null) {
            Submission submission = new Submission();
            submission.setUser(user);
            submission.setProblem(problem);
            submission.setCode(request.getCode());
            submission.setLanguage(request.getLanguage());

            SubmissionStatus statusEnum;
            try {
                statusEnum = SubmissionStatus.valueOf(result.getStatus().toUpperCase().trim());
            } catch (Exception e) {
                statusEnum = SubmissionStatus.PENDING;
            }
            submission.setStatus(statusEnum);

            int runtimeVal = 15;
            try {
                runtimeVal = Integer.parseInt(result.getRuntime().replaceAll("\\D+", ""));
            } catch (Exception ignored) {}

            submission.setExecutionTime(runtimeVal);
            submission.setMemoryUsed(38);
            submission.setSubmittedAt(LocalDateTime.now());

            submissionRepository.save(submission);

            // Update user metrics if accepted
            if (SubmissionStatus.ACCEPTED.name().equals(result.getStatus()) || "ACCEPTED".equalsIgnoreCase(result.getStatus())) {
                user.setSolvedCount((user.getSolvedCount() != null ? user.getSolvedCount() : 0) + 1);
                user.setRating((user.getRating() != null ? user.getRating() : 1200) + 15);
                userRepository.save(user);
            }
        }

        return result;
    }

    private List<TestCase> getTestCasesForRequest(String problemIdStr) {
        Problem problem = findProblemByIdOrSlug(problemIdStr);
        if (problem != null) {
            List<TestCase> cases = testCaseRepository.findByProblemId(problem.getId());
            if (!cases.isEmpty()) return cases;
        }

        List<TestCase> fallback = new ArrayList<>();
        String norm = (problemIdStr != null) ? problemIdStr.toLowerCase() : "";
        TestCase tc1 = new TestCase();
        tc1.setIsHidden(false);

        if (norm.contains("even") || norm.equals("p-7") || norm.equals("7")) {
            tc1.setInput("4");
            tc1.setExpectedOutput("Even");
        } else if (norm.contains("hello") || norm.equals("p-8") || norm.equals("8")) {
            tc1.setInput("No input");
            tc1.setExpectedOutput("Hello World");
        } else if (norm.contains("reverse") || norm.equals("p-4") || norm.equals("4")) {
            tc1.setInput("hello");
            tc1.setExpectedOutput("olleh");
        } else if (norm.contains("max") || norm.equals("p-5") || norm.equals("5")) {
            tc1.setInput("3 7 2 9 5");
            tc1.setExpectedOutput("9");
        } else if (norm.contains("fizz") || norm.equals("p-6") || norm.equals("6")) {
            tc1.setInput("15");
            tc1.setExpectedOutput("FizzBuzz");
        } else {
            tc1.setInput("nums = [2, 7, 11, 15], target = 9");
            tc1.setExpectedOutput("0 1");
        }

        fallback.add(tc1);
        return fallback;
    }

    private Problem findProblemByIdOrSlug(String idOrSlug) {
        if (idOrSlug == null || idOrSlug.trim().isEmpty()) return null;
        try {
            Long id = Long.parseLong(idOrSlug.replaceAll("\\D+", ""));
            return problemRepository.findById(id).orElseGet(() -> problemRepository.findBySlug(idOrSlug).orElse(null));
        } catch (Exception e) {
            return problemRepository.findBySlug(idOrSlug).orElse(null);
        }
    }
}
