package com.project.codesolve.dto;

import com.project.codesolve.entity.User;

import java.time.format.DateTimeFormatter;

public class UserResponse {

    private String id;
    private String username;
    private String email;
    private String role;
    private Integer solvedCount;
    private Integer globalRank;
    private Integer rating;
    private String avatarUrl;
    private String createdAt;

    public UserResponse() {}

    public UserResponse(String id, String username, String email, String role, Integer solvedCount, Integer globalRank, Integer rating, String avatarUrl, String createdAt) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.role = role;
        this.solvedCount = solvedCount != null ? solvedCount : 0;
        this.globalRank = globalRank != null ? globalRank : 2500;
        this.rating = rating != null ? rating : 1200;
        this.avatarUrl = avatarUrl;
        this.createdAt = createdAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public Integer getSolvedCount() { return solvedCount; }
    public void setSolvedCount(Integer solvedCount) { this.solvedCount = solvedCount; }

    public Integer getGlobalRank() { return globalRank; }
    public void setGlobalRank(Integer globalRank) { this.globalRank = globalRank; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

    public static UserResponse fromEntity(User user) {
        if (user == null) return null;
        
        String roleStr = "USER";
        if (user.getRole() != null && user.getRole().getName() != null) {
            String fullRole = user.getRole().getName().name();
            roleStr = fullRole.startsWith("ROLE_") ? fullRole.substring(5) : fullRole;
        }

        String formattedDate = user.getCreatedAt() != null 
                ? user.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME)
                : null;

        return UserResponse.builder()
                .id(String.valueOf(user.getId()))
                .username(user.getUsername())
                .email(user.getEmail())
                .role(roleStr)
                .solvedCount(user.getSolvedCount() != null ? user.getSolvedCount() : 0)
                .globalRank(user.getGlobalRank() != null ? user.getGlobalRank() : 2500)
                .rating(user.getRating() != null ? user.getRating() : 1200)
                .avatarUrl(user.getAvatarUrl())
                .createdAt(formattedDate)
                .build();
    }

    public static UserResponseBuilder builder() {
        return new UserResponseBuilder();
    }

    public static class UserResponseBuilder {
        private String id;
        private String username;
        private String email;
        private String role;
        private Integer solvedCount;
        private Integer globalRank;
        private Integer rating;
        private String avatarUrl;
        private String createdAt;

        public UserResponseBuilder id(String id) { this.id = id; return this; }
        public UserResponseBuilder username(String username) { this.username = username; return this; }
        public UserResponseBuilder email(String email) { this.email = email; return this; }
        public UserResponseBuilder role(String role) { this.role = role; return this; }
        public UserResponseBuilder solvedCount(Integer solvedCount) { this.solvedCount = solvedCount; return this; }
        public UserResponseBuilder globalRank(Integer globalRank) { this.globalRank = globalRank; return this; }
        public UserResponseBuilder rating(Integer rating) { this.rating = rating; return this; }
        public UserResponseBuilder avatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; return this; }
        public UserResponseBuilder createdAt(String createdAt) { this.createdAt = createdAt; return this; }

        public UserResponse build() {
            return new UserResponse(id, username, email, role, solvedCount, globalRank, rating, avatarUrl, createdAt);
        }
    }
}
