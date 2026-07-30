package com.project.codesolve.controller;

import com.project.codesolve.dto.ExecutionResultResponse;
import com.project.codesolve.dto.RunCodeRequest;
import com.project.codesolve.service.SubmissionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping({"/api/v1/submissions", "/submissions", ""})
@Tag(name = "Submission Controller", description = "Real-time code execution and solution submission APIs")
public class SubmissionController {

    private final SubmissionService submissionService;

    public SubmissionController(SubmissionService submissionService) {
        this.submissionService = submissionService;
    }

    @PostMapping({"/run", "/api/v1/submissions/run", "/submissions/run"})
    @Operation(summary = "Run code in real-time", description = "Executes user code against test cases dynamically")
    public ResponseEntity<ExecutionResultResponse> runCode(@Valid @RequestBody RunCodeRequest request) {
        ExecutionResultResponse result = submissionService.runCode(request);
        return ResponseEntity.ok(result);
    }

    @PostMapping({"/submit", "/api/v1/submissions/submit", "/submissions/submit"})
    @Operation(summary = "Submit solution", description = "Evaluates submission against all test cases, records result, and updates user rank")
    public ResponseEntity<ExecutionResultResponse> submitCode(Authentication authentication, @Valid @RequestBody RunCodeRequest request) {
        String username = (authentication != null) ? authentication.getName() : "coder_alex";
        ExecutionResultResponse result = submissionService.submitCode(username, request);
        return ResponseEntity.ok(result);
    }
}
