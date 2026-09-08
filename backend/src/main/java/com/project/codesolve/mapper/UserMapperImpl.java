package com.project.codesolve.mapper;

import com.project.codesolve.dto.UserResponse;
import com.project.codesolve.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapperImpl implements UserMapper {

    @Override
    public UserResponse toResponse(User user) {
        if (user == null) {
            return null;
        }
        return UserResponse.fromEntity(user);
    }
}
