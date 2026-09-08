package com.project.codesolve.controller;

import com.project.codesolve.entity.Problem;
import com.project.codesolve.entity.TestCase;
import com.project.codesolve.service.ProblemService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping({"/api/v1/admin/problems", "/api/admin/problems"})
@Tag(name = "Admin Problem Controller", description = "Admin APIs for managing coding problems and test cases")
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('ADMIN')")
public class AdminProblemController {

    private final ProblemService problemService;

    public AdminProblemController(ProblemService problemService) {
        this.problemService = problemService;
    }

    public static class CreateProblemRequest {
        @Valid
        private Problem problem;
        private List<TestCase> testCases;

        public Problem getProblem() { return problem; }
        public void setProblem(Problem problem) { this.problem = problem; }

        public List<TestCase> getTestCases() { return testCases; }
        public void setTestCases(List<TestCase> testCases) { this.testCases = testCases; }
    }

    @PostMapping
    @Operation(summary = "Create a new problem", description = "Creates a problem along with optional test cases (Admin only)")
    public ResponseEntity<Problem> createProblem(@RequestBody CreateProblemRequest request) {
        Problem created = problemService.createProblem(request.getProblem(), request.getTestCases());
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing problem", description = "Updates problem details and test cases (Admin only)")
    public ResponseEntity<Problem> updateProblem(@PathVariable Long id, @RequestBody CreateProblemRequest request) {
        Problem updated = problemService.updateProblem(id, request.getProblem(), request.getTestCases());
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a problem", description = "Deletes a problem by ID (Admin only)")
    public ResponseEntity<Void> deleteProblem(@PathVariable Long id) {
        problemService.deleteProblem(id);
        return ResponseEntity.noContent().build();
    }
}
