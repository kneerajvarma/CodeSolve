package com.project.codesolve.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "problems")
public class Problem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Difficulty difficulty = Difficulty.EASY;

    @Column(nullable = false, length = 50)
    private String category;

    @Column(length = 20)
    private String acceptance = "0.0%";

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private ProblemStatus status = ProblemStatus.UNSOLVED;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public Problem() {}

    public Problem(Long id, String title, String slug, String description, Difficulty difficulty, String category, String acceptance, ProblemStatus status, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.description = description;
        this.difficulty = difficulty != null ? difficulty : Difficulty.EASY;
        this.category = category;
        this.acceptance = acceptance != null ? acceptance : "0.0%";
        this.status = status != null ? status : ProblemStatus.UNSOLVED;
        this.createdAt = createdAt;
    }

    public Problem(Long id, String title, String slug, String description, String difficulty, String category, String acceptance, String status, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.description = description;
        this.setDifficulty(difficulty);
        this.category = category;
        this.acceptance = acceptance != null ? acceptance : "0.0%";
        this.setStatus(status);
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Difficulty getDifficulty() { return difficulty; }
    public void setDifficulty(Difficulty difficulty) { this.difficulty = difficulty; }
    public void setDifficulty(String difficulty) {
        if (difficulty == null) {
            this.difficulty = Difficulty.EASY;
            return;
        }
        try {
            this.difficulty = Difficulty.valueOf(difficulty.toUpperCase().trim());
        } catch (IllegalArgumentException e) {
            this.difficulty = Difficulty.EASY;
        }
    }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getAcceptance() { return acceptance; }
    public void setAcceptance(String acceptance) { this.acceptance = acceptance; }

    public ProblemStatus getStatus() { return status; }
    public void setStatus(ProblemStatus status) { this.status = status; }
    public void setStatus(String status) {
        if (status == null) {
            this.status = ProblemStatus.UNSOLVED;
            return;
        }
        try {
            this.status = ProblemStatus.valueOf(status.toUpperCase().trim());
        } catch (IllegalArgumentException e) {
            this.status = ProblemStatus.UNSOLVED;
        }
    }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
