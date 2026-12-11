import { Router } from "express";
import mongoose from "mongoose";
import WhitepaperDownload from "../models/WhitepaperDownload.js";
import { resolveWhitepaper, WHITEPAPER_CATALOG } from "../data/whitepapersCatalog.js";
import {
  createCaptchaChallenge,
  verifyCaptchaChallenge,
  verifyTurnstileIfEnabled,
} from "../services/captcha.js";
import { sendWhitepaperRequestEmails } from "../services/mailer.js";

const router = Router();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// GET /api/whitepaper-download/captcha -> issue a fresh server-signed SVG math captcha
router.get("/captcha", (req, res) => {
  res.set("Cache-Control", "no-store, max-age=0");
  const challenge = createCaptchaChallenge();
  return res.json({
    success: true,
    ...challenge,
    turnstileEnabled: Boolean(process.env.TURNSTILE_SECRET_KEY?.trim()),
  });
});

// GET /api/whitepaper-download/catalog -> public metadata of available whitepapers
router.get("/catalog", (req, res) => {
  return res.json({
    success: true,
    count: WHITEPAPER_CATALOG.length,
    whitepapers: WHITEPAPER_CATALOG.map((w) => ({
      number: w.number,
      slug: w.slug,
      title: w.title,
      pdfSizeLabel: w.pdfSizeLabel,
      pageCount: w.pageCount,
    })),
  });
});

// POST /api/whitepaper-download -> verify form + captcha, persist lead, email reader + Ashish, return PDF link
router.post("/", async (req, res) => {
  try {
    const {
      name,
      email,
      company = "",
      whitepaperSlug,
      whitepaperNumber,
      source = "whitepapers",
      captchaToken,
      captchaAnswer,
      turnstileToken,
      website = "",
    } = req.body || {};

    if (String(website).trim() !== "") {
      return res.status(400).json({
        success: false,
        message: "Verification failed. Please reload and try again.",
      });
    }

    const cleanName = String(name ?? "").trim();
    const cleanEmail = String(email ?? "").trim().toLowerCase();
    const cleanCompany = String(company ?? "").trim().slice(0, 200);

    if (cleanName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please enter your full name.",
      });
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address / email ID.",
      });
    }

    const whitepaper = resolveWhitepaper({ slug: whitepaperSlug, number: whitepaperNumber });
    if (!whitepaper) {
      return res.status(400).json({
        success: false,
        message: "Requested whitepaper was not found.",
      });
    }

    const turnstileCheck = await verifyTurnstileIfEnabled({
      turnstileToken,
      remoteIp: req.ip,
    });
    if (!turnstileCheck.ok) {
      return res.status(400).json({
        success: false,
        message: turnstileCheck.reason || "Captcha verification failed.",
      });
    }

    if (!turnstileCheck.enabled) {
      const captchaCheck = verifyCaptchaChallenge({ challengeToken: captchaToken, captchaAnswer });
      if (!captchaCheck.ok) {
        return res.status(400).json({
          success: false,
          captchaFailed: true,
          message: captchaCheck.reason || "Incorrect verification answer.",
        });
      }
    }

    let record = {
      _id: `local-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      company: cleanCompany,
      whitepaperNumber: whitepaper.number,
      whitepaperSlug: whitepaper.slug,
      whitepaperTitle: whitepaper.title,
      source: String(source || "website").slice(0, 120),
      createdAt: new Date(),
    };

    const dbReady = mongoose.connection.readyState === 1;
    if (dbReady) {
      record = await WhitepaperDownload.create({
        name: cleanName,
        email: cleanEmail,
        company: cleanCompany,
        whitepaperNumber: whitepaper.number,
        whitepaperSlug: whitepaper.slug,
        whitepaperTitle: whitepaper.title,
        source: String(source || "website").slice(0, 120),
      });
    }

    const { userMailResult, adminMailResult } = await sendWhitepaperRequestEmails({
      record,
      whitepaper,
    });

    if (dbReady && record._id && typeof record.save === "function") {
      record.userEmailSent = Boolean(userMailResult?.sent);
      record.adminEmailSent = Boolean(adminMailResult?.sent);
      await record.save().catch(() => {});
    }

    return res.status(201).json({
      success: true,
      message: userMailResult?.sent
        ? `Whitepaper ${whitepaper.number} has been sent to ${cleanEmail} and your PDF download is ready.`
        : `Your PDF download for Whitepaper ${whitepaper.number} is unlocked below.`,
      downloadUrl: whitepaper.pdfUrl,
      filename: whitepaper.pdfFilename,
      whitepaperNumber: whitepaper.number,
      userEmailSent: Boolean(userMailResult?.sent),
      adminEmailSent: Boolean(adminMailResult?.sent),
      recordId: record._id,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: errors[0], errors });
    }
    console.error("Whitepaper download error:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while preparing your download. Please try again.",
    });
  }
});

export default router;
