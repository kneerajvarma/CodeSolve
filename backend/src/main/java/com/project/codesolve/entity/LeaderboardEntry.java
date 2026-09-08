package com.project.codesolve.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "leaderboard_entries", indexes = {
    @Index(name = "idx_leaderboard_user_score", columnList = "total_score, solved_count")
})
public class LeaderboardEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "total_score")
    private Integer totalScore = 0;

    private Integer score = 0;

    private Integer rank = 0;

    @Column(name = "solved_count")
    private Integer solvedCount = 0;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "last_updated")
    private LocalDateTime lastUpdated;

    public LeaderboardEntry() {}

    public LeaderboardEntry(Long id, User user, Integer score, Integer rank, Integer solvedCount, LocalDateTime updatedAt) {
        this.id = id;
        this.user = user;
        this.score = score != null ? score : 0;
        this.totalScore = this.score;
        this.rank = rank != null ? rank : 0;
        this.solvedCount = solvedCount != null ? solvedCount : 0;
        this.updatedAt = updatedAt;
        this.lastUpdated = updatedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Integer getScore() { return score != null ? score : totalScore; }
    public void setScore(Integer score) {
        this.score = score;
        this.totalScore = score;
    }

    public Integer getTotalScore() { return totalScore != null ? totalScore : score; }
    public void setTotalScore(Integer totalScore) {
        this.totalScore = totalScore;
        this.score = totalScore;
    }

    public Integer getRank() { return rank; }
    public void setRank(Integer rank) { this.rank = rank; }

    public Integer getSolvedCount() { return solvedCount; }
    public void setSolvedCount(Integer solvedCount) { this.solvedCount = solvedCount; }

    public LocalDateTime getUpdatedAt() { return updatedAt != null ? updatedAt : lastUpdated; }
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
        this.lastUpdated = updatedAt;
    }

    public LocalDateTime getLastUpdated() { return lastUpdated != null ? lastUpdated : updatedAt; }
    public void setLastUpdated(LocalDateTime lastUpdated) {
        this.lastUpdated = lastUpdated;
        this.updatedAt = lastUpdated;
    }
}
