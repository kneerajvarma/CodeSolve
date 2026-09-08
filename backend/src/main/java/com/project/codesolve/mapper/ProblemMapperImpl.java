package com.project.codesolve.mapper;

import com.project.codesolve.dto.ProblemDto;
import com.project.codesolve.entity.Problem;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class ProblemMapperImpl implements ProblemMapper {

    @Override
    public ProblemDto toDto(Problem problem) {
        if (problem == null) {
            return null;
        }
        ProblemDto dto = new ProblemDto();
        dto.setId(problem.getId());
        dto.setTitle(problem.getTitle());
        dto.setSlug(problem.getSlug());
        dto.setDescription(problem.getDescription());
        dto.setDifficulty(problem.getDifficulty());
        dto.setInputFormat(problem.getInputFormat());
        dto.setOutputFormat(problem.getOutputFormat());
        dto.setConstraints(problem.getConstraints());
        dto.setSampleInput(problem.getSampleInput());
        dto.setSampleOutput(problem.getSampleOutput());
        dto.setCategory(problem.getCategory());
        dto.setAcceptance(problem.getAcceptance());
        dto.setStatus(problem.getStatus());
        dto.setCreatedBy(problem.getCreatedBy());
        dto.setCreatedAt(problem.getCreatedAt());
        dto.setUpdatedAt(problem.getUpdatedAt());
        return dto;
    }

    @Override
    public Problem toEntity(ProblemDto dto) {
        if (dto == null) {
            return null;
        }
        Problem problem = new Problem();
        problem.setId(dto.getId());
        problem.setTitle(dto.getTitle());
        problem.setSlug(dto.getSlug());
        problem.setDescription(dto.getDescription());
        if (dto.getDifficulty() != null) problem.setDifficulty(dto.getDifficulty());
        problem.setInputFormat(dto.getInputFormat());
        problem.setOutputFormat(dto.getOutputFormat());
        problem.setConstraints(dto.getConstraints());
        problem.setSampleInput(dto.getSampleInput());
        problem.setSampleOutput(dto.getSampleOutput());
        if (dto.getCategory() != null) problem.setCategory(dto.getCategory());
        if (dto.getAcceptance() != null) problem.setAcceptance(dto.getAcceptance());
        if (dto.getStatus() != null) problem.setStatus(dto.getStatus());
        if (dto.getCreatedBy() != null) problem.setCreatedBy(dto.getCreatedBy());
        return problem;
    }

    @Override
    public List<ProblemDto> toDtoList(List<Problem> problems) {
        if (problems == null) {
            return null;
        }
        List<ProblemDto> list = new ArrayList<>(problems.size());
        for (Problem problem : problems) {
            list.add(toDto(problem));
        }
        return list;
    }
}
