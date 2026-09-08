package com.project.codesolve.mapper;

import com.project.codesolve.dto.ProblemDto;
import com.project.codesolve.entity.Problem;

import java.util.List;

public interface ProblemMapper {

    ProblemDto toDto(Problem problem);

    Problem toEntity(ProblemDto problemDto);

    List<ProblemDto> toDtoList(List<Problem> problems);
}
