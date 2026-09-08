package com.project.codesolve.mapper;

import com.project.codesolve.dto.SubmissionResponse;
import com.project.codesolve.entity.Submission;
import com.project.codesolve.entity.SubmissionResult;

import java.util.List;

public interface SubmissionMapper {

    SubmissionResponse toResponse(Submission submission);

    SubmissionResponse toResponseWithResults(Submission submission, List<SubmissionResult> results);

    List<SubmissionResponse> toResponseList(List<Submission> submissions);
}
