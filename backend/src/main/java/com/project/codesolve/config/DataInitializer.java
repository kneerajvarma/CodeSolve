package com.project.codesolve.config;

import com.project.codesolve.entity.ERole;
import com.project.codesolve.entity.Role;
import com.project.codesolve.entity.User;
import com.project.codesolve.repository.RoleRepository;
import com.project.codesolve.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        log.info("Checking & seeding default roles and accounts...");

        Role userRole = roleRepository.findByName(ERole.ROLE_USER)
                .orElseGet(() -> {
                    Role r = new Role();
                    r.setName(ERole.ROLE_USER);
                    return roleRepository.save(r);
                });

        Role adminRole = roleRepository.findByName(ERole.ROLE_ADMIN)
                .orElseGet(() -> {
                    Role r = new Role();
                    r.setName(ERole.ROLE_ADMIN);
                    return roleRepository.save(r);
                });

        // Seed & Ensure Exclusive Admin Account: codesolve9@gmail.com
        userRepository.findByEmailIgnoreCase("codesolve9@gmail.com").ifPresentOrElse(
                adminUser -> {
                    if (adminUser.getRole() == null || adminUser.getRole().getName() != ERole.ROLE_ADMIN) {
                        adminUser.setRole(adminRole);
                        userRepository.save(adminUser);
                        log.info("Granted ADMIN access to existing account: codesolve9@gmail.com");
                    }
                },
                () -> {
                    User admin = new User();
                    admin.setUsername("codesolve_admin");
                    admin.setEmail("codesolve9@gmail.com");
                    admin.setPassword(passwordEncoder.encode("password123"));
                    admin.setRole(adminRole);
                    admin.setSolvedCount(50);
                    admin.setGlobalRank(1);
                    admin.setRating(2500);
                    admin.setAvatarUrl("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80");
                    userRepository.save(admin);
                    log.info("Exclusive Admin account created: codesolve9@gmail.com / password123");
                }
        );

        // Demote all other users to ROLE_USER
        userRepository.findAll().forEach(u -> {
            if (!"codesolve9@gmail.com".equalsIgnoreCase(u.getEmail()) && u.getRole() != null && u.getRole().getName() == ERole.ROLE_ADMIN) {
                u.setRole(userRole);
                userRepository.save(u);
                log.info("Demoted {} to ROLE_USER to enforce exclusive admin access for codesolve9@gmail.com", u.getEmail());
            }
        });
    }
}
