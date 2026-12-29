import nodemailer from "nodemailer";
import env from "../config/env.js";
import pool from "../config/db.js";

let transporter = null;

function getTransporter() {
  if (!env.mail.user || !env.mail.pass) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.mail.host,
      port: env.mail.port,
      secure: env.mail.port === 465,
      requireTLS: env.mail.port !== 465,
      tls: { minVersion: "TLSv1.2" },
      auth: { user: env.mail.user, pass: env.mail.pass },
    });
  }
  return transporter;
}

// Sends the password reset email. Until SMTP is configured in .env the
// link is printed to the server console instead, so the flow can still
// be tested locally.
export async function sendPasswordResetEmail(to, resetLink) {
  const transport = getTransporter();
  if (!transport) {
    // The link is a live credential. Printing it is a local-testing
    // convenience only; in production it would leak into log files.
    if (!env.isProduction) {
      console.log(`[password-reset] Email service is not configured in .env. Reset link for ${to}: ${resetLink}`);
    } else {
      console.error("[password-reset] Email service is not configured; reset email was not sent.");
    }
    return false;
  }
  await transport.sendMail({
    from: `"ElyvoraTech" <${env.mail.user}>`,
    to,
    subject: "ElyvoraTech Admin. Password Reset",
    text:
      "You requested a password reset for the ElyvoraTech admin panel.\n\n" +
      `Open this link within 30 minutes to set a new password:\n${resetLink}\n\n` +
      "If you did not request this, you can ignore this email.",
    html:
      `<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;color:#171b21;">` +
      `<h2 style="font-size:20px;">Reset your admin password</h2>` +
      `<p style="font-size:14px;line-height:1.6;color:#667085;">You requested a password reset for the ElyvoraTech admin panel. Click the button below within <strong>30 minutes</strong> to set a new password.</p>` +
      `<p style="margin:24px 0;"><a href="${resetLink.replace(/"/g, "&quot;")}" style="background:#2563eb;color:#ffffff;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:bold;font-size:14px;">Reset Password</a></p>` +
      `<p style="font-size:12px;color:#98a2b3;">If you did not request this, you can ignore this email.</p></div>`,
  });
  return true;
}

const NOTIFY_TOGGLES = {
  message: "notify_messages",
  quote: "notify_quotes",
  application: "notify_applications",
};

const NOTIFY_SUBJECTS = {
  message: "ElyvoraTech. New contact message received",
  quote: "ElyvoraTech. New quote request received",
  application: "ElyvoraTech. New job application received",
};

// Emails the site owner when a visitor sends a message, requests a
// quote or applies for a job. Only when the matching Settings toggle
// is on. The recipient is the contact email from Settings. Until SMTP
// is configured the notification is printed to the server console
// instead. This never throws: a mail problem must not affect visitors.
export async function notifyAdmin(kind, lines) {
  try {
    const toggle = NOTIFY_TOGGLES[kind];
    if (!toggle) return;
    const [rows] = await pool.query(
      "SELECT contact_email, notify_messages, notify_quotes, notify_applications FROM settings WHERE id = 1"
    );
    const settings = rows[0];
    if (!settings || !settings[toggle]) return;
    const to = settings.contact_email;
    if (!to) return;
    const subject = NOTIFY_SUBJECTS[kind];
    const text =
      subject.replace("ElyvoraTech. ", "") + "\n\n" +
      lines.filter(Boolean).join("\n") +
      "\n\nSee the full details in the admin panel.";
    const transport = getTransporter();
    if (!transport) {
      console.log(`[notification] Email service is not configured in .env. ${subject} -> ${to}`);
      return;
    }
    await transport.sendMail({
      from: `"ElyvoraTech" <${env.mail.user}>`,
      to,
      subject,
      text,
    });
    console.log(`[notification] ${subject} -> ${to}`);
  } catch {
    // Notifications are best-effort only.
  }
}
