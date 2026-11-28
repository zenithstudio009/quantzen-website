import { Resend } from "resend";
import nodemailer from "nodemailer";

const DEFAULT_NOTIFY_EMAIL = "ashish.janghel@quantzenpqc.com";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getNotifyRecipient() {
  return (process.env.NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL).trim();
}

function getFromAddress() {
  if (process.env.MAIL_FROM && process.env.MAIL_FROM.trim()) {
    return process.env.MAIL_FROM.trim();
  }
  if (process.env.SMTP_USER && process.env.SMTP_USER.trim()) {
    return `QuantZen Website <${process.env.SMTP_USER.trim()}>`;
  }
  return "onboarding@resend.dev";
}

let cachedResendClient = null;
let cachedResendKey = "";

function getResendClient() {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return null;
  if (!cachedResendClient || cachedResendKey !== key) {
    cachedResendClient = new Resend(key);
    cachedResendKey = key;
  }
  return cachedResendClient;
}

let cachedTransporter = null;

function getSmtpTransporter() {
  if (cachedTransporter) return cachedTransporter;

  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) return null;

  const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 8000,
  });

  return cachedTransporter;
}

async function deliverEmail({ subject, text, html, replyTo }) {
  const to = getNotifyRecipient();
  const from = getFromAddress();

  const resend = getResendClient();
  if (resend) {
    try {
      const payload = {
        from,
        to,
        subject,
        text,
        html,
        ...(replyTo ? { replyTo } : {}),
      };

      const { data, error } = await resend.emails.send(payload);

      if (error) {
        const fallback = process.env.RESEND_FALLBACK_EMAIL?.trim();
        const isSandboxError =
          typeof error.message === "string" &&
          error.message.toLowerCase().includes("testing emails");

        if (isSandboxError && fallback && fallback.toLowerCase() !== to.toLowerCase()) {
          const retry = await resend.emails.send({
            ...payload,
            to: fallback,
            subject: `[Forward to ${to}] ${subject}`,
          });
          if (!retry.error) {
            return { sent: true, provider: "resend-fallback", id: retry.data?.id };
          }
        }

        console.error("Resend delivery error:", error);
        return { sent: false, provider: "resend", reason: error.message || String(error) };
      }

      return { sent: true, provider: "resend", id: data?.id };
    } catch (err) {
      console.error("Resend SDK exception:", err);
      return { sent: false, provider: "resend", reason: err.message };
    }
  }

  const transporter = getSmtpTransporter();
  if (transporter) {
    try {
      await transporter.sendMail({
        from,
        to,
        subject,
        text,
        html,
        ...(replyTo ? { replyTo } : {}),
      });
      return { sent: true, provider: "smtp" };
    } catch (err) {
      console.error("SMTP email error:", err);
      return { sent: false, provider: "smtp", reason: err.message };
    }
  }

  console.warn(
    `[mailer] Notification skipped (configure RESEND_API_KEY or SMTP_USER/SMTP_PASS). Target recipient: ${to}`
  );
  return { sent: false, reason: "no_mail_provider_configured" };
}

export async function sendContactNotification(record) {
  const org = record.organization || "Unknown organization";
  const email = record.email || "";
  const interest = record.interest || "General inquiry";
  const context = record.context || "(No additional context provided)";
  const createdAt = record.createdAt
    ? new Date(record.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    : "";

  const subject = `[QuantZen Demo Request] ${org} - ${interest}`;

  const text = [
    "New Customer Form Submission on QuantZen",
    "========================================",
    `Organization : ${org}`,
    `Work Email   : ${email}`,
    `Interest     : ${interest}`,
    `Submitted At : ${createdAt} IST`,
    `Record ID    : ${record._id}`,
    "",
    "Customer Context / Message:",
    context,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0f172a; color: #ffffff; padding: 20px 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #38bdf8;">QuantZen Website Lead</p>
        <h2 style="margin: 6px 0 0; font-size: 18px;">New Customer Request from ${escapeHtml(org)}</h2>
      </div>
      <div style="padding: 24px; background: #ffffff; color: #1e293b;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; width: 130px; font-weight: 600;">Organization</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${escapeHtml(org)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Work Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #4f46e5;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Interest</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(interest)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Submitted At</td>
            <td style="padding: 8px 0; color: #475569;">${escapeHtml(createdAt)} IST</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Record ID</td>
            <td style="padding: 8px 0; font-family: monospace; font-size: 12px; color: #64748b;">${escapeHtml(record._id)}</td>
          </tr>
        </table>
        <div style="margin-top: 18px; padding: 14px 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
          <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; font-weight: 600;">Customer Message</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #1e293b; white-space: pre-wrap;">${escapeHtml(context)}</p>
        </div>
      </div>
    </div>
  `;

  return deliverEmail({
    subject,
    text,
    html,
    replyTo: email || undefined,
  });
}

export async function sendNewsletterNotification(subscriber) {
  const email = subscriber.email || "";
  const createdAt = subscriber.createdAt
    ? new Date(subscriber.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    : "";

  const subject = `[QuantZen Brief] New Subscriber: ${email}`;
  const text = `New newsletter subscriber on QuantZen:\n\nEmail: ${email}\nSubscribed At: ${createdAt} IST\nRecord ID: ${subscriber._id}`;
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; background: #ffffff;">
      <p style="margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #4f46e5; font-weight: 700;">QuantNexus Intelligence Brief</p>
      <h3 style="margin: 0 0 12px; font-size: 16px; color: #0f172a;">New Subscriber</h3>
      <p style="margin: 0 0 6px; font-size: 14px; color: #1e293b;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 0; font-size: 12px; color: #64748b;">Subscribed at ${escapeHtml(createdAt)} IST</p>
    </div>
  `;

  return deliverEmail({
    subject,
    text,
    html,
    replyTo: email || undefined,
  });
}
