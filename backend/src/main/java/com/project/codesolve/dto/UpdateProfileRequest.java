package com.project.codesolve.dto;

public class UpdateProfileRequest {
    private String username;
    private String email;
    private String avatarUrl;

    public UpdateProfileRequest() {}

    public UpdateProfileRequest(String username, String email, String avatarUrl) {
        this.username = username;
        this.email = email;
        this.avatarUrl = avatarUrl;
    }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
}
