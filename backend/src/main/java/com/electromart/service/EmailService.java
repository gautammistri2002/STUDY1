package com.electromart.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.io.UnsupportedEncodingException;

/**
 * Sends real OTP verification emails via Spring Mail (SMTP).
 */
@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String mailUsername;

    @Value("${spring.mail.password:}")
    private String mailPassword;

    @Value("${app.mail.from-name:ElectroMart Security}")
    private String fromName;

    @Value("${app.otp.expiry-minutes:5}")
    private int otpExpiryMinutes;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendOtpEmail(String toEmail, String otp, String purpose)
            throws MessagingException, UnsupportedEncodingException {
        if (mailUsername == null || mailUsername.isBlank()
                || mailPassword == null || mailPassword.isBlank()) {
            throw new IllegalStateException(
                    "SMTP credentials (spring.mail.username / spring.mail.password) are not configured.");
        }

        String actionLabel = "PASSWORD_RESET".equalsIgnoreCase(purpose)
                ? "Password Reset"
                : "Account Verification";

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
        helper.setFrom(mailUsername, fromName);
        helper.setTo(toEmail);
        helper.setSubject("ElectroMart " + actionLabel + " Code");
        helper.setText(buildOtpEmailHtml(otp, actionLabel), true);

        mailSender.send(message);
        log.info("OTP email dispatched to {} for {}", toEmail, purpose);
    }

    private String buildOtpEmailHtml(String otp, String actionLabel) {
        return "<!DOCTYPE html>"
                + "<html><body style='margin:0;padding:0;background:#f1f5f9;font-family:Segoe UI,Arial,sans-serif;'>"
                + "<table width='100%' cellpadding='0' cellspacing='0' style='padding:32px 16px;'>"
                + "<tr><td align='center'>"
                + "<table width='480' cellpadding='0' cellspacing='0' style='background:#ffffff;border-radius:14px;padding:32px;border:1px solid #e2e8f0;'>"
                + "<tr><td style='font-size:20px;font-weight:700;color:#1d4ed8;padding-bottom:8px;'>ElectroMart Security</td></tr>"
                + "<tr><td style='font-size:15px;color:#334155;line-height:1.6;padding-bottom:20px;'>"
                + "Use the following one-time verification code for <strong>" + actionLabel + "</strong>. "
                + "This code is valid for <strong>" + otpExpiryMinutes + " minutes</strong>."
                + "</td></tr>"
                + "<tr><td align='center' style='padding:12px 0 22px;'>"
                + "<div style='display:inline-block;background:#eff6ff;border:1px solid #93c5fd;border-radius:10px;"
                + "padding:14px 28px;font-size:32px;font-weight:800;letter-spacing:8px;color:#0f172a;'>"
                + otp
                + "</div></td></tr>"
                + "<tr><td style='font-size:12.5px;color:#64748b;line-height:1.5;border-top:1px solid #e2e8f0;padding-top:16px;'>"
                + "For your security, never share this OTP with anyone. If you did not request this code, please ignore this email."
                + "</td></tr>"
                + "</table></td></tr></table></body></html>";
    }
}
