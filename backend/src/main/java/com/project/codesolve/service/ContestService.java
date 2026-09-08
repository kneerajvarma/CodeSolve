package com.project.codesolve.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.project.codesolve.entity.User;
import com.project.codesolve.repository.UserRepository;

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class ContestService {

    private static final Logger log = LoggerFactory.getLogger(ContestService.class);

    private final Map<String, Set<String>> contestRegistrations = new ConcurrentHashMap<>();

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    public boolean registerUserForContest(String contestId, String username) {
        contestRegistrations.computeIfAbsent(contestId, k -> ConcurrentHashMap.newKeySet()).add(username);

        log.info("User [{}] successfully registered for contest [{}]", username, contestId);

        // Fetch user email and dispatch automated pre-contest reminder email
        User user = userRepository.findByUsernameIgnoreCaseOrEmailIgnoreCase(username, username).orElse(null);
        String recipientEmail = (user != null && user.getEmail() != null) ? user.getEmail() : username + "@codesolve.dev";
        String contestTitle = getContestTitle(contestId);

        emailService.sendContestReminderEmail(
                recipientEmail,
                username,
                contestTitle,
                "Starting in 2 hours (08:00 PM IST)",
                "https://codesolve.dev/contests/" + contestId
        );

        return true;
    }

    public boolean isUserRegistered(String contestId, String username) {
        Set<String> participants = contestRegistrations.get(contestId);
        return participants != null && participants.contains(username);
    }

    public int getParticipantCount(String contestId) {
        Set<String> registered = contestRegistrations.get(contestId);
        int registeredCount = (registered != null) ? registered.size() : 0;
        
        // Return real participant count (database users + registered contest participants)
        long dbUsersCount = userRepository.count();
        int baseUsers = (int) dbUsersCount;

        return baseUsers + registeredCount;
    }

    public int notifyAllParticipants(String contestId) {
        Set<String> participants = contestRegistrations.get(contestId);
        if (participants == null || participants.isEmpty()) {
            // Default demo dispatches if empty
            emailService.sendContestReminderEmail(
                    "coder_alex@gmail.com",
                    "coder_alex",
                    getContestTitle(contestId),
                    "Starting in 2 hours",
                    "https://codesolve.dev/contests/" + contestId
            );
            return 1;
        }

        int count = 0;
        for (String participant : participants) {
            User user = userRepository.findByUsernameIgnoreCaseOrEmailIgnoreCase(participant, participant).orElse(null);
            String email = (user != null && user.getEmail() != null) ? user.getEmail() : participant + "@codesolve.dev";
            emailService.sendContestReminderEmail(
                    email,
                    participant,
                    getContestTitle(contestId),
                    "Starting in 2 hours",
                    "https://codesolve.dev/contests/" + contestId
            );
            count++;
        }
        return count;
    }

    private String getContestTitle(String contestId) {
        if ("c-142".equalsIgnoreCase(contestId) || "starters-142".equalsIgnoreCase(contestId)) {
            return "Starters 142 (Div 1, Div 2, Div 3 & Div 4)";
        }
        if ("c-143".equalsIgnoreCase(contestId) || "starters-143".equalsIgnoreCase(contestId)) {
            return "Starters 143 (Div 1, 2, 3 & 4)";
        }
        return "Weekly Contest #" + contestId.replaceAll("[^0-9]", "");
    }
}
