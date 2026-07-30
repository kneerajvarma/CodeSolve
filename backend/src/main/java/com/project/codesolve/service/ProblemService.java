package com.project.codesolve.service;

import com.project.codesolve.entity.Problem;
import com.project.codesolve.entity.TestCase;
import com.project.codesolve.exception.ResourceNotFoundException;
import com.project.codesolve.repository.ProblemRepository;
import com.project.codesolve.repository.TestCaseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ProblemService {

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;

    public ProblemService(ProblemRepository problemRepository, TestCaseRepository testCaseRepository) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
    }

    @Transactional(readOnly = true)
    public List<Problem> getAllProblems() {
        return problemRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Problem> getProblemById(Long id) {
        return problemRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<Problem> getProblemBySlug(String slug) {
        return problemRepository.findBySlug(slug);
    }

    @Transactional(readOnly = true)
    public List<TestCase> getTestCasesForProblem(Long problemId) {
        return testCaseRepository.findByProblemId(problemId);
    }

    @Transactional
    public Problem createProblem(Problem problem, List<TestCase> testCases) {
        Problem saved = problemRepository.save(problem);
        if (testCases != null && !testCases.isEmpty()) {
            for (TestCase tc : testCases) {
                tc.setProblem(saved);
                testCaseRepository.save(tc);
            }
        }
        return saved;
    }

    @Transactional
    public Problem updateProblem(Long id, Problem updatedProblem, List<TestCase> testCases) {
        Problem existing = problemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Problem not found with id: " + id));

        if (updatedProblem.getTitle() != null) existing.setTitle(updatedProblem.getTitle());
        if (updatedProblem.getSlug() != null) existing.setSlug(updatedProblem.getSlug());
        if (updatedProblem.getDescription() != null) existing.setDescription(updatedProblem.getDescription());
        if (updatedProblem.getDifficulty() != null) existing.setDifficulty(updatedProblem.getDifficulty());
        if (updatedProblem.getCategory() != null) existing.setCategory(updatedProblem.getCategory());
        if (updatedProblem.getAcceptance() != null) existing.setAcceptance(updatedProblem.getAcceptance());
        if (updatedProblem.getStatus() != null) existing.setStatus(updatedProblem.getStatus());

        Problem saved = problemRepository.save(existing);

        if (testCases != null) {
            // Delete old test cases and insert new ones
            List<TestCase> oldCases = testCaseRepository.findByProblemId(id);
            testCaseRepository.deleteAll(oldCases);

            for (TestCase tc : testCases) {
                tc.setId(null);
                tc.setProblem(saved);
                testCaseRepository.save(tc);
            }
        }

        return saved;
    }

    @Transactional
    public void deleteProblem(Long id) {
        if (!problemRepository.existsById(id)) {
            throw new ResourceNotFoundException("Problem not found with id: " + id);
        }
        problemRepository.deleteById(id);
    }
}
