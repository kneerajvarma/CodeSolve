package com.project.codesolve.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "submission_results")
public class SubmissionResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "submission_id", nullable = false)
    private Submission submission;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "test_case_id")
    private TestCase testCase;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private SubmissionStatus status = SubmissionStatus.PENDING;

    @Column(name = "actual_output", columnDefinition = "TEXT")
    private String actualOutput;

    @Column(name = "execution_time")
    private Integer executionTime = 0;

    public SubmissionResult() {}

    public SubmissionResult(Long id, Submission submission, TestCase testCase, SubmissionStatus status, String actualOutput, Integer executionTime) {
        this.id = id;
        this.submission = submission;
        this.testCase = testCase;
        this.status = status != null ? status : SubmissionStatus.PENDING;
        this.actualOutput = actualOutput;
        this.executionTime = executionTime != null ? executionTime : 0;
    }

    public SubmissionResult(Long id, Submission submission, TestCase testCase, String status, String actualOutput, Integer executionTime) {
        this.id = id;
        this.submission = submission;
        this.testCase = testCase;
        this.setStatus(status);
        this.actualOutput = actualOutput;
        this.executionTime = executionTime != null ? executionTime : 0;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Submission getSubmission() { return submission; }
    public void setSubmission(Submission submission) { this.submission = submission; }

    public TestCase getTestCase() { return testCase; }
    public void setTestCase(TestCase testCase) { this.testCase = testCase; }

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

    public String getActualOutput() { return actualOutput; }
    public void setActualOutput(String actualOutput) { this.actualOutput = actualOutput; }

    public Integer getExecutionTime() { return executionTime; }
    public void setExecutionTime(Integer executionTime) { this.executionTime = executionTime; }
}
