package com.project.codesolve.repository;

import com.project.codesolve.entity.LeaderboardEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LeaderboardRepository extends JpaRepository<LeaderboardEntry, Long> {

    Optional<LeaderboardEntry> findByUserId(Long userId);

    @Query("SELECT l FROM LeaderboardEntry l ORDER BY l.totalScore DESC, l.solvedCount DESC, l.updatedAt ASC")
    List<LeaderboardEntry> findAllRanked();
}
