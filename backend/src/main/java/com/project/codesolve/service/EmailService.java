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

    public void sendContestReminderEmail(String recipientEmail, String username, String contestTitle, String startTime, String contestUrl) {
        log.info("==================================================================");
        log.info("PRE-CONTEST REMINDER NOTIFICATION SENT TO [{}]: Contest [{}] starting at [{}]", recipientEmail, contestTitle, startTime);
        log.info("==================================================================");

        if (mailSender == null || fromEmail == null || fromEmail.trim().isEmpty()) {
            log.warn("SMTP email delivery skipped for contest notification (spring.mail.username not configured). Reminder logged above for [{}]", recipientEmail);
            return;
        }

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail, "CodeSolve Contests");
            helper.setTo(recipientEmail);
            helper.setSubject("🏆 Contest Alert: " + contestTitle + " Starts Soon!");

            String htmlContent = "<div style='font-family: Arial, sans-serif; padding: 25px; max-width: 550px; border: 1px solid #6366f1; border-radius: 12px; background-color: #0f172a; color: #f8fafc;'>"
                    + "<div style='text-align: center; margin-bottom: 20px;'>"
                    + "<h1 style='color: #818cf8; margin: 0; font-size: 24px;'>🏆 CodeSolve Arena</h1>"
                    + "<p style='color: #94a3b8; font-size: 13px; margin-top: 4px;'>Upcoming Contest Participant Notification</p>"
                    + "</div>"
                    + "<p>Hello <strong>" + username + "</strong>,</p>"
                    + "<p>Get ready! The contest <strong>" + contestTitle + "</strong> is starting soon.</p>"
                    + "<div style='background-color: #1e293b; padding: 18px; border-radius: 8px; border: 1px solid #334155; margin: 20px 0; font-size: 14px;'>"
                    + "<p style='margin: 4px 0; color: #fbbf24;'><strong>Contest:</strong> " + contestTitle + "</p>"
                    + "<p style='margin: 4px 0; color: #38bdf8;'><strong>Scheduled Time:</strong> " + startTime + "</p>"
                    + "<p style='margin: 4px 0; color: #4ade80;'><strong>Divisions:</strong> Rated for Div 1, Div 2, Div 3 & Div 4</p>"
                    + "</div>"
                    + "<div style='text-align: center; margin: 25px 0;'>"
                    + "<a href='" + contestUrl + "' style='background-color: #4f46e5; color: #ffffff; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 6px; display: inline-block;'>Enter Contest Arena →</a>"
                    + "</div>"
                    + "<p style='color: #94a3b8; font-size: 13px;'>Make sure your editor and environment are prepared. Good luck and happy coding!</p>"
                    + "<hr style='border: none; border-top: 1px solid #334155; margin-top: 25px;' />"
                    + "<p style='font-size: 11px; color: #64748b; text-align: center;'>&copy; CodeSolve Platform. Competitive Programming Division.</p>"
                    + "</div>";

            helper.setText(htmlContent, true);
            mailSender.send(message);
            log.info("Contest reminder email successfully sent via SMTP to {}", recipientEmail);
        } catch (Exception e) {
            log.error("SMTP delivery failed for contest reminder to {}: {}", recipientEmail, e.getMessage());
        }
    }
}
