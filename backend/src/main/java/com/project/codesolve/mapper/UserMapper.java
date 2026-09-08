package com.project.codesolve.mapper;

import com.project.codesolve.dto.UserResponse;
import com.project.codesolve.entity.User;

public interface UserMapper {
    UserResponse toResponse(User user);
}
