package com.project.codesolve.mapper;

import com.project.codesolve.dto.SubmissionResponse;
import com.project.codesolve.entity.Submission;
import com.project.codesolve.entity.SubmissionResult;
import com.project.codesolve.entity.SubmissionStatus;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class SubmissionMapperImpl implements SubmissionMapper {

    @Override
    public SubmissionResponse toResponse(Submission submission) {
        return toResponseWithResults(submission, null);
    }

    @Override
    public SubmissionResponse toResponseWithResults(Submission submission, List<SubmissionResult> results) {
        if (submission == null) {
            return null;
        }
        SubmissionResponse response = new SubmissionResponse();
        response.setId(submission.getId());
        if (submission.getUser() != null) {
            response.setUserId(submission.getUser().getId());
            response.setUsername(submission.getUser().getUsername());
        }
        if (submission.getProblem() != null) {
            response.setProblemId(submission.getProblem().getId());
            response.setProblemTitle(submission.getProblem().getTitle());
        }
        response.setLanguage(submission.getLanguage());
        response.setSourceCode(submission.getCode());
        response.setStatus(submission.getStatus() != null ? submission.getStatus().name() : null);
        response.setCompilationError(submission.getCompilationError());
        response.setExecutionTime(submission.getExecutionTime());
        response.setMemoryUsed(submission.getMemoryUsed());
        response.setSubmittedAt(submission.getSubmittedAt());

        if (results != null && !results.isEmpty()) {
            List<SubmissionResponse.TestCaseResultDto> dtoList = new ArrayList<>();
            int passedCount = 0;
            for (int i = 0; i < results.size(); i++) {
                SubmissionResult sr = results.get(i);
                SubmissionResponse.TestCaseResultDto dto = new SubmissionResponse.TestCaseResultDto();
                dto.setTestCaseId(sr.getTestCase() != null && sr.getTestCase().getId() != null ? String.valueOf(sr.getTestCase().getId()) : "tc-" + i);
                dto.setInput(sr.getTestCase() != null ? sr.getTestCase().getInput() : "");
                dto.setExpectedOutput(sr.getExpectedOutput());
                dto.setActualOutput(sr.getActualOutput());
                dto.setPassed(sr.getStatus() == SubmissionStatus.ACCEPTED);
                dto.setExecutionTime(sr.getExecutionTime());
                dto.setMemoryUsed(sr.getMemoryUsed());
                dto.setStatus(sr.getStatus() != null ? sr.getStatus().name() : null);
                if (dto.isPassed()) passedCount++;
                dtoList.add(dto);
            }
            response.setResults(dtoList);
            response.setPassedCases(passedCount);
            response.setTotalCases(results.size());
            if (!dtoList.isEmpty()) {
                response.setActualOutput(dtoList.get(0).getActualOutput());
                response.setExpectedOutput(dtoList.get(0).getExpectedOutput());
            }
        }

        return response;
    }

    @Override
    public List<SubmissionResponse> toResponseList(List<Submission> submissions) {
        if (submissions == null) {
            return null;
        }
        List<SubmissionResponse> list = new ArrayList<>(submissions.size());
        for (Submission submission : submissions) {
            list.add(toResponse(submission));
        }
        return list;
    }
}
