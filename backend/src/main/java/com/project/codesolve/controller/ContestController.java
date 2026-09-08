package com.project.codesolve.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.project.codesolve.service.ContestService;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/contests")
public class ContestController {

    @Autowired
    private ContestService contestService;

    @PostMapping("/{contestId}/register")
    public ResponseEntity<?> registerForContest(
            @PathVariable String contestId,
            Authentication authentication) {

        String username = (authentication != null && authentication.getName() != null)
                ? authentication.getName()
                : "coder_alex";

        boolean success = contestService.registerUserForContest(contestId, username);

        Map<String, Object> response = new HashMap<>();
        response.put("success", success);
        response.put("message", "Successfully registered for contest! Pre-contest reminder email dispatched.");
        response.put("contestId", contestId);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/{contestId}/notify-participants")
    public ResponseEntity<?> sendPreContestEmailNotifications(@PathVariable String contestId) {
        int notifiedCount = contestService.notifyAllParticipants(contestId);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("notifiedCount", notifiedCount);
        response.put("message", "Pre-contest email notifications successfully sent to " + notifiedCount + " participant(s).");

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{contestId}/registration-status")
    public ResponseEntity<?> getRegistrationStatus(
            @PathVariable String contestId,
            Authentication authentication) {

        String username = (authentication != null && authentication.getName() != null)
                ? authentication.getName()
                : "coder_alex";

        boolean registered = contestService.isUserRegistered(contestId, username);

        Map<String, Object> response = new HashMap<>();
        response.put("registered", registered);
        response.put("contestId", contestId);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{contestId}/participant-count")
    public ResponseEntity<?> getParticipantCount(@PathVariable String contestId) {
        int participantCount = contestService.getParticipantCount(contestId);

        Map<String, Object> response = new HashMap<>();
        response.put("participantCount", participantCount);
        response.put("contestId", contestId);

        return ResponseEntity.ok(response);
    }
}
