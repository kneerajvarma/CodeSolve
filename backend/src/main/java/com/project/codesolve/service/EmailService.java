package com.project.codesolve.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    @Autowired(required = false)
    private JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String fromEmail;

    public void sendOtpEmail(String recipientEmail, String otpCode) {
        log.info("==================================================================");
        log.info("SECURITY OTP RECOVERY CODE FOR [{}]: [{}]", recipientEmail, otpCode);
        log.info("==================================================================");

        if (mailSender == null || fromEmail == null || fromEmail.trim().isEmpty()) {
            log.warn("SMTP email delivery skipped (spring.mail.username not configured). Use OTP [{}] from log above.", otpCode);
            return;
        }

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail, "CodeSolve Security");
            helper.setTo(recipientEmail);
            helper.setSubject("CodeSolve - Password Reset OTP Code");

            String htmlContent = "<div style='font-family: Arial, sans-serif; padding: 20px; max-width: 500px; border: 1px solid #e0e0e0; border-radius: 8px;'>"
                    + "<h2 style='color: #4f46e5; text-align: center;'>CodeSolve Security</h2>"
                    + "<p>Hello,</p>"
                    + "<p>You requested to reset your password. Use the 6-digit Verification Code below to complete the reset process:</p>"
                    + "<div style='background-color: #f3f4f6; padding: 15px; text-align: center; font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #111827; border-radius: 6px; margin: 20px 0;'>"
                    + otpCode
                    + "</div>"
                    + "<p style='color: #6b7280; font-size: 14px;'>This OTP code is valid for <strong>15 minutes</strong>. If you did not request a password reset, please ignore this email.</p>"
                    + "<hr style='border: none; border-top: 1px solid #e0e0e0; margin-top: 20px;' />"
                    + "<p style='font-size: 12px; color: #9ca3af; text-align: center;'>&copy; CodeSolve Platform. All rights reserved.</p>"
                    + "</div>";

            helper.setText(htmlContent, true);
            mailSender.send(message);
            log.info("OTP email successfully sent via SMTP to {}", recipientEmail);
        } catch (Exception e) {
            log.error("SMTP delivery failed for {}: {}. Note: OTP [{}] is available in server log.", recipientEmail, e.getMessage(), otpCode);
            // Catch error gracefully so reset process continues
        }
    }
}
