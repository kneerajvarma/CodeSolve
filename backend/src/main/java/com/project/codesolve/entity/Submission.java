package com.project.codesolve.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "submissions", indexes = {
    @Index(name = "idx_submissions_user_id", columnList = "user_id"),
    @Index(name = "idx_submissions_problem_id", columnList = "problem_id"),
    @Index(name = "idx_submissions_status", columnList = "status")
})
public class Submission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "problem_id", nullable = false)
    private Problem problem;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String code;

    @Column(nullable = false, length = 50)
    private String language;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private SubmissionStatus status = SubmissionStatus.PENDING;

    @Column(name = "compilation_error", columnDefinition = "TEXT")
    private String compilationError;

    @Column(name = "execution_time")
    private Integer executionTime = 0;

    @Column(name = "memory_used")
    private Integer memoryUsed = 0;

    @CreationTimestamp
    @Column(name = "submitted_at", updatable = false)
    private LocalDateTime submittedAt;

    public Submission() {}

    public Submission(Long id, User user, Problem problem, String code, String language, SubmissionStatus status, Integer executionTime, Integer memoryUsed, LocalDateTime submittedAt) {
        this.id = id;
        this.user = user;
        this.problem = problem;
        this.code = code;
        this.language = language;
        this.status = status != null ? status : SubmissionStatus.PENDING;
        this.executionTime = executionTime != null ? executionTime : 0;
        this.memoryUsed = memoryUsed != null ? memoryUsed : 0;
        this.submittedAt = submittedAt;
    }

    public Submission(Long id, User user, Problem problem, String code, String language, String status, Integer executionTime, Integer memoryUsed, LocalDateTime submittedAt) {
        this.id = id;
        this.user = user;
        this.problem = problem;
        this.code = code;
        this.language = language;
        this.setStatus(status);
        this.executionTime = executionTime != null ? executionTime : 0;
        this.memoryUsed = memoryUsed != null ? memoryUsed : 0;
        this.submittedAt = submittedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Problem getProblem() { return problem; }
    public void setProblem(Problem problem) { this.problem = problem; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getSourceCode() { return code; }
    public void setSourceCode(String sourceCode) { this.code = sourceCode; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public SubmissionStatus getStatus() { return status; }
    public void setStatus(SubmissionStatus status) { this.status = status; }
    public void setStatus(String status) {
        if (status == null) {
            this.status = SubmissionStatus.PENDING;
            return;
        }
        try {
            this.status = SubmissionStatus.valueOf(status.toUpperCase().trim());
        } catch (IllegalArgumentException e) {
            this.status = SubmissionStatus.PENDING;
        }
    }

    public String getCompilationError() { return compilationError; }
    public void setCompilationError(String compilationError) { this.compilationError = compilationError; }

    public Integer getExecutionTime() { return executionTime; }
    public void setExecutionTime(Integer executionTime) { this.executionTime = executionTime; }

    public Integer getMemoryUsed() { return memoryUsed; }
    public void setMemoryUsed(Integer memoryUsed) { this.memoryUsed = memoryUsed; }

    public LocalDateTime getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(LocalDateTime submittedAt) { this.submittedAt = submittedAt; }
}
