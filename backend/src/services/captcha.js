import crypto from "node:crypto";

const CAPTCHA_TTL_MS = 10 * 60 * 1000;
const usedNonces = new Map();

function getCaptchaSecret() {
  if (process.env.CAPTCHA_SECRET && process.env.CAPTCHA_SECRET.trim()) {
    return process.env.CAPTCHA_SECRET.trim();
  }
  const seed =
    process.env.MONGO_URI ||
    process.env.RESEND_API_KEY ||
    process.env.SMTP_PASS ||
    "quantzen-whitepaper-captcha-dev-secret";
  return crypto.createHash("sha256").update(`qz-captcha:${seed}`).digest("hex");
}

function hashAnswer(nonce, answer) {
  return crypto.createHash("sha256").update(`${nonce}:${String(answer).trim()}`).digest("hex");
}

function pruneUsedNonces(now) {
  if (usedNonces.size < 500) return;
  for (const [nonce, exp] of usedNonces.entries()) {
    if (exp < now) usedNonces.delete(nonce);
  }
}

function buildMathSvgDataUri(tokens) {
  const width = 232;
  const height = 60;
  const colors = ["#071B35", "#1262C5", "#0E4B94", "#0B3B75"];

  const decoys = [];
  for (let i = 0; i < 4; i++) {
    const y1 = crypto.randomInt(8, height - 8);
    const y2 = crypto.randomInt(8, height - 8);
    const cy = crypto.randomInt(4, height - 4);
    decoys.push(
      `<path d="M 6 ${y1} Q ${Math.round(width / 2)} ${cy} ${width - 6} ${y2}" fill="none" stroke="${i % 2 === 0 ? "#93C5FD" : "#67E8F9"}" stroke-width="1.35" opacity="0.55" />`
    );
  }
  for (let i = 0; i < 14; i++) {
    const cx = crypto.randomInt(10, width - 10);
    const cy = crypto.randomInt(8, height - 8);
    const r = crypto.randomInt(1, 3);
    decoys.push(
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i % 2 === 0 ? "#13BCE5" : "#1262C5"}" opacity="0.28" />`
    );
  }

  let cursorX = 24;
  const chars = tokens
    .map((tok, idx) => {
      const y = 37 + crypto.randomInt(-3, 4);
      const rot = tok === "=" || tok === "?" ? crypto.randomInt(-4, 5) : crypto.randomInt(-11, 12);
      const color = tok === "?" ? "#1262C5" : colors[idx % colors.length];
      const svgChar = `<text x="${cursorX}" y="${y}" transform="rotate(${rot} ${cursorX} ${y})" fill="${color}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="24" font-weight="700">${tok}</text>`;
      cursorX += tok.length > 1 ? 36 : 24;
      return svgChar;
    })
    .join("");

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<rect x="0" y="0" width="${width}" height="${height}" rx="10" fill="#F1F7FD" />`,
    decoys.join(""),
    chars,
    `</svg>`,
  ].join("");

  return `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;
}

export function createCaptchaChallenge() {
  const useAdd = crypto.randomInt(0, 2) === 0;
  let left;
  let op;
  let right;
  let answer;

  if (useAdd) {
    left = crypto.randomInt(11, 30);
    right = crypto.randomInt(3, 19);
    op = "+";
    answer = left + right;
  } else {
    left = crypto.randomInt(20, 39);
    right = crypto.randomInt(3, 15);
    op = "-";
    answer = left - right;
  }

  const nonce = crypto.randomBytes(16).toString("hex");
  const exp = Date.now() + CAPTCHA_TTL_MS;
  const payloadObj = {
    v: 1,
    nonce,
    exp,
    ansHash: hashAnswer(nonce, answer),
  };

  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), "utf8").toString("base64url");
  const sigB64 = crypto
    .createHmac("sha256", getCaptchaSecret())
    .update(payloadB64)
    .digest("base64url");

  return {
    challengeToken: `${payloadB64}.${sigB64}`,
    imageDataUri: buildMathSvgDataUri([String(left), op, String(right), "=", "?"]),
    expiresInSeconds: Math.floor(CAPTCHA_TTL_MS / 1000),
  };
}

export function verifyCaptchaChallenge({ challengeToken, captchaAnswer }) {
  if (!challengeToken || typeof challengeToken !== "string") {
    return { ok: false, reason: "Security verification token missing. Please refresh the captcha." };
  }
  if (captchaAnswer === undefined || captchaAnswer === null || String(captchaAnswer).trim() === "") {
    return { ok: false, reason: "Please enter the security verification answer." };
  }

  const parts = challengeToken.split(".");
  if (parts.length !== 2) {
    return { ok: false, reason: "Invalid verification token. Please refresh the captcha." };
  }

  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getCaptchaSecret())
    .update(payloadB64)
    .digest("base64url");

  const sigBuf = Buffer.from(sigB64);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return { ok: false, reason: "Verification signature mismatch. Please try a fresh captcha." };
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return { ok: false, reason: "Corrupted verification token. Please refresh the captcha." };
  }

  const now = Date.now();
  pruneUsedNonces(now);

  if (!payload?.nonce || !payload?.exp || !payload?.ansHash) {
    return { ok: false, reason: "Malformed verification payload. Please refresh the captcha." };
  }
  if (now > payload.exp) {
    return { ok: false, reason: "Verification code expired. Please solve the new captcha." };
  }
  if (usedNonces.has(payload.nonce)) {
    return { ok: false, reason: "This captcha was already used. Please solve the new captcha." };
  }

  usedNonces.set(payload.nonce, payload.exp);

  const submittedHash = hashAnswer(payload.nonce, String(captchaAnswer).trim());
  const subBuf = Buffer.from(submittedHash, "hex");
  const ansBuf = Buffer.from(payload.ansHash, "hex");

  if (subBuf.length !== ansBuf.length || !crypto.timingSafeEqual(subBuf, ansBuf)) {
    return { ok: false, reason: "Incorrect verification answer. Please try the refreshed captcha." };
  }

  return { ok: true };
}

export async function verifyTurnstileIfEnabled({ turnstileToken, remoteIp }) {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return { enabled: false, ok: true };
  if (!turnstileToken) {
    return { enabled: true, ok: false, reason: "Turnstile verification is required." };
  }

  try {
    const form = new URLSearchParams();
    form.set("secret", secret);
    form.set("response", turnstileToken);
    if (remoteIp) form.set("remoteip", remoteIp);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    const data = await res.json();
    return {
      enabled: true,
      ok: Boolean(data.success),
      reason: data.success ? undefined : "Cloudflare Turnstile verification failed.",
    };
  } catch (err) {
    console.error("Turnstile verification error:", err);
    return { enabled: true, ok: false, reason: "Unable to verify security check right now." };
  }
}
