package com.project.codesolve.controller;

import com.project.codesolve.entity.Problem;
import com.project.codesolve.entity.TestCase;
import com.project.codesolve.service.ProblemService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping({"/api/v1/problems", "/problems"})
@Tag(name = "Problem Controller", description = "Coding problems and test case retrieval APIs")
public class ProblemController {

    private final ProblemService problemService;

    public ProblemController(ProblemService problemService) {
        this.problemService = problemService;
    }

    @GetMapping
    @Operation(summary = "Get all problems", description = "Retrieves a list of all competitive programming problems")
    public ResponseEntity<List<Problem>> getAllProblems() {
        List<Problem> problems = problemService.getAllProblems();
        return ResponseEntity.ok(problems);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get problem by ID", description = "Retrieves details for a specific problem by ID")
    public ResponseEntity<Problem> getProblemById(@PathVariable String id) {
        java.util.Optional<Problem> problem;
        try {
            problem = problemService.getProblemById(Long.parseLong(id));
        } catch (NumberFormatException ignored) {
            problem = problemService.getProblemBySlug(id);
        }
        return problem
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/testcases")
    @Operation(summary = "Get test cases for problem", description = "Retrieves test cases associated with a specific problem")
    public ResponseEntity<List<TestCase>> getTestCases(@PathVariable Long id) {
        List<TestCase> testCases = problemService.getTestCasesForProblem(id);
        return ResponseEntity.ok(testCases);
    }
}
