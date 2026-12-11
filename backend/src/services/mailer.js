import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resend } from "resend";
import nodemailer from "nodemailer";

const DEFAULT_NOTIFY_EMAIL = "ashish.janghel@quantzenpqc.com";
const DEFAULT_PUBLIC_SITE_URL = "https://www.quantzenpqc.com";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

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

function getPublicSiteOrigin() {
  return (process.env.PUBLIC_SITE_URL || DEFAULT_PUBLIC_SITE_URL).trim().replace(/\/+$/, "");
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
    socketTimeout: 12000,
  });

  return cachedTransporter;
}

async function deliverEmail({
  to,
  subject,
  text,
  html,
  replyTo,
  attachments,
  allowSandboxFallback = true,
}) {
  const recipient = (to || getNotifyRecipient()).trim();
  const from = getFromAddress();
  const safeAttachments = Array.isArray(attachments) && attachments.length > 0 ? attachments : undefined;

  let resendFailureReason = "";
  const resend = getResendClient();
  if (resend) {
    try {
      const payload = {
        from,
        to: recipient,
        subject,
        text,
        html,
        ...(replyTo ? { replyTo } : {}),
        ...(safeAttachments ? { attachments: safeAttachments } : {}),
      };

      const { data, error } = await resend.emails.send(payload);

      if (error) {
        const fallback = process.env.RESEND_FALLBACK_EMAIL?.trim();
        const isSandboxError =
          typeof error.message === "string" &&
          error.message.toLowerCase().includes("testing emails");

        if (
          allowSandboxFallback &&
          isSandboxError &&
          fallback &&
          fallback.toLowerCase() !== recipient.toLowerCase()
        ) {
          const retry = await resend.emails.send({
            ...payload,
            to: fallback,
            subject: `[Forward to ${recipient}] ${subject}`,
          });
          if (!retry.error) {
            return { sent: true, provider: "resend-fallback", id: retry.data?.id };
          }
        }

        resendFailureReason = error.message || String(error);
        console.error(`Resend delivery error (${recipient}):`, error);
      } else {
        return { sent: true, provider: "resend", id: data?.id };
      }
    } catch (err) {
      resendFailureReason = err.message;
      console.error(`Resend SDK exception (${recipient}):`, err);
    }
  }

  const transporter = getSmtpTransporter();
  if (transporter) {
    try {
      await transporter.sendMail({
        from,
        to: recipient,
        subject,
        text,
        html,
        ...(replyTo ? { replyTo } : {}),
        ...(safeAttachments ? { attachments: safeAttachments } : {}),
      });
      return { sent: true, provider: "smtp" };
    } catch (err) {
      console.error(`SMTP email error (${recipient}):`, err);
      return { sent: false, provider: "smtp", reason: err.message };
    }
  }

  if (resendFailureReason) {
    return { sent: false, provider: "resend", reason: resendFailureReason };
  }

  console.warn(
    `[mailer] Notification skipped (configure RESEND_API_KEY or SMTP_USER/SMTP_PASS). Target recipient: ${recipient}`
  );
  return { sent: false, reason: "no_mail_provider_configured" };
}

async function resolveWhitepaperPdfBuffer(whitepaper) {
  const safeName = path.basename(whitepaper.pdfFilename || "");
  if (!safeName.endsWith(".pdf")) return null;

  const localCandidates = [
    path.resolve(__dirname, "../../../quantzen-react/public", safeName),
    path.resolve(process.cwd(), "../quantzen-react/public", safeName),
    path.resolve(process.cwd(), "public", safeName),
  ];

  for (const candidate of localCandidates) {
    try {
      const buf = await fs.readFile(candidate);
      if (buf && buf.length > 1000) return buf;
    } catch {
      // Try next source
    }
  }

  const pdfRemoteUrl = `${getPublicSiteOrigin()}${whitepaper.pdfUrl}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(pdfRemoteUrl, { signal: controller.signal });
    if (!res.ok) return null;
    const arrayBuf = await res.arrayBuffer();
    if (!arrayBuf || arrayBuf.byteLength === 0 || arrayBuf.byteLength > 10 * 1024 * 1024) {
      return null;
    }
    return Buffer.from(arrayBuf);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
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
    to: getNotifyRecipient(),
    subject,
    text,
    html,
    replyTo: email || undefined,
    allowSandboxFallback: true,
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
    to: getNotifyRecipient(),
    subject,
    text,
    html,
    replyTo: email || undefined,
    allowSandboxFallback: true,
  });
}

export async function sendWhitepaperRequestEmails({ record, whitepaper }) {
  const siteOrigin = getPublicSiteOrigin();
  const pdfFullUrl = `${siteOrigin}${whitepaper.pdfUrl}`;
  const webFullUrl = `${siteOrigin}${whitepaper.path}`;
  const adminEmail = getNotifyRecipient();
  const submittedAtIst = new Date(record.createdAt || Date.now()).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });

  const pdfBuffer = await resolveWhitepaperPdfBuffer(whitepaper);
  const attachments = pdfBuffer
    ? [
        {
          filename: whitepaper.pdfFilename,
          content: pdfBuffer,
        },
      ]
    : undefined;

  const userSubject = `Your QuantZen Whitepaper ${whitepaper.number}: ${whitepaper.title}`;
  const userText = [
    `Hello ${record.name},`,
    "",
    `Thank you for requesting Whitepaper ${whitepaper.number} from the QuantZen Knowledge Series:`,
    `${whitepaper.title}`,
    "",
    pdfBuffer
      ? `The print-ready PDF (${whitepaper.pdfFilename}, ${whitepaper.pdfSizeLabel}) is attached to this email.`
      : `Download your PDF copy here (${whitepaper.pdfSizeLabel}): ${pdfFullUrl}`,
    `Direct PDF link : ${pdfFullUrl}`,
    `Online web edition : ${webFullUrl}`,
    "",
    "If you would like a private briefing on post-quantum cryptography, CBOM discovery, or embedded/cloud readiness, reply to this email or write to ashish.janghel@quantzenpqc.com.",
    "",
    "Regards,",
    "QuantZen Research & Engineering Team",
    "QuantNexus Technology Private Limited · Bengaluru",
  ].join("\n");

  const userHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #dbe5f1; border-radius: 14px; overflow: hidden; background: #ffffff;">
      <div style="background: #071B35; color: #ffffff; padding: 24px 28px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #13BCE5; font-weight: 700;">QuantZen Knowledge Series &middot; Whitepaper ${escapeHtml(whitepaper.number)}</p>
        <h2 style="margin: 8px 0 0; font-size: 20px; line-height: 1.3; color: #ffffff;">${escapeHtml(whitepaper.title)}</h2>
      </div>
      <div style="padding: 26px 28px; color: #1e293b;">
        <p style="margin: 0 0 14px; font-size: 15px; line-height: 1.6;">Hello <strong>${escapeHtml(record.name)}</strong>,</p>
        <p style="margin: 0 0 18px; font-size: 14.5px; line-height: 1.65; color: #334155;">
          Thank you for requesting this ${escapeHtml(whitepaper.pageCount)}-page QuantZen whitepaper.
          ${
            pdfBuffer
              ? `We have attached the print-ready PDF edition (<strong>${escapeHtml(whitepaper.pdfFilename)}</strong>, ${escapeHtml(whitepaper.pdfSizeLabel)}) directly to this email.`
              : `Your print-ready PDF edition (${escapeHtml(whitepaper.pdfSizeLabel)}) is ready via the direct link below.`
          }
        </p>

        <div style="margin: 22px 0; display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="${escapeHtml(pdfFullUrl)}" style="display: inline-block; background: #13BCE5; color: #071B35; text-decoration: none; font-weight: 700; font-size: 14px; padding: 12px 22px; border-radius: 999px;">
            Download PDF (${escapeHtml(whitepaper.pdfSizeLabel)})
          </a>
          <a href="${escapeHtml(webFullUrl)}" style="display: inline-block; background: #f1f5f9; color: #071B35; text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 20px; border-radius: 999px; border: 1px solid #cbd5e1;">
            Read Web Edition
          </a>
        </div>

        <div style="margin-top: 20px; padding: 14px 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;">
          <p style="margin: 0 0 4px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; font-weight: 700;">Whitepaper Overview</p>
          <p style="margin: 0; font-size: 13.5px; line-height: 1.55; color: #334155;">${escapeHtml(whitepaper.subtitle)}</p>
        </div>

        <p style="margin: 22px 0 0; font-size: 12.5px; line-height: 1.6; color: #64748b;">
          Questions or enterprise briefing requests? Reply to this email or contact
          <a href="mailto:${escapeHtml(adminEmail)}" style="color: #1262C5;">${escapeHtml(adminEmail)}</a>.
        </p>
      </div>
    </div>
  `;

  const userMailResult = await deliverEmail({
    to: record.email,
    subject: userSubject,
    text: userText,
    html: userHtml,
    replyTo: adminEmail,
    attachments,
    allowSandboxFallback: false,
  });

  const adminSubject = `[QuantZen Whitepaper ${whitepaper.number} Download] ${record.name} (${record.email})`;
  const adminText = [
    "New Whitepaper Download Request on QuantZen",
    "==========================================",
    `Full Name    : ${record.name}`,
    `Email ID     : ${record.email}`,
    `Organization : ${record.company || "(Not provided)"}`,
    `Whitepaper   : Whitepaper ${whitepaper.number} - ${whitepaper.title}`,
    `PDF File     : ${whitepaper.pdfFilename}`,
    `Source       : ${record.source || "website"}`,
    `Submitted At : ${submittedAtIst} IST`,
    `User Email   : ${userMailResult.sent ? `Delivered via ${userMailResult.provider}` : `Failed / skipped (${userMailResult.reason || "unknown"})`}`,
    `Record ID    : ${record._id}`,
  ].join("\n");

  const adminHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #071B35; color: #ffffff; padding: 20px 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #13BCE5;">Whitepaper Series Lead Copy</p>
        <h2 style="margin: 6px 0 0; font-size: 18px;">Whitepaper ${escapeHtml(whitepaper.number)} Requested by ${escapeHtml(record.name)}</h2>
      </div>
      <div style="padding: 24px; background: #ffffff; color: #1e293b;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; width: 150px; font-weight: 600;">Full Name</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${escapeHtml(record.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email ID</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(record.email)}" style="color: #4f46e5;">${escapeHtml(record.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Organization</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(record.company || "Not provided")}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Whitepaper</td>
            <td style="padding: 8px 0; color: #0f172a;">WP ${escapeHtml(whitepaper.number)} &middot; ${escapeHtml(whitepaper.title)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Trigger Source</td>
            <td style="padding: 8px 0; font-family: monospace; font-size: 12.5px; color: #475569;">${escapeHtml(record.source || "website")}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Reader Inbox Status</td>
            <td style="padding: 8px 0; color: ${userMailResult.sent ? "#047857" : "#b45309"}; font-weight: 600;">
              ${escapeHtml(
                userMailResult.sent
                  ? `Delivered via ${userMailResult.provider}${pdfBuffer ? " (PDF attached)" : " (download link)"}`
                  : `Browser download unlocked; email delivery note: ${userMailResult.reason || "unavailable"}`
              )}
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Submitted At</td>
            <td style="padding: 8px 0; color: #475569;">${escapeHtml(submittedAtIst)} IST</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Record ID</td>
            <td style="padding: 8px 0; font-family: monospace; font-size: 12px; color: #64748b;">${escapeHtml(record._id)}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  const adminMailResult = await deliverEmail({
    to: adminEmail,
    subject: adminSubject,
    text: adminText,
    html: adminHtml,
    replyTo: record.email || undefined,
    allowSandboxFallback: true,
  });

  return { userMailResult, adminMailResult };
}
