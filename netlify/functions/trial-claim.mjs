import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";
import { json, signToken, premiumData } from "./_shared.mjs";

const hash = value => crypto.createHash("sha256").update(String(value).trim().toLowerCase()).digest("hex");
const normalize = value => String(value || "").trim().toUpperCase().replace(/\s+/g, " ");
const PUBLIC_TRIAL_PHRASE = "RUDRA SENSI TRIAL";

export default async (request) => {
  if (request.method !== "POST") return json(405, { ok: false, error: "Method not allowed." });
  try {
    const { email, code } = await request.json();
    if (typeof email !== "string" || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return json(400, { ok: false, error: "Enter a valid email address." });
    }
    if (normalize(code) !== PUBLIC_TRIAL_PHRASE) {
      return json(403, { ok: false, error: "Incorrect phrase. Enter exactly: RUDRA SENSI TRIAL" });
    }
    const store = getStore({ name: "rxdra-one-time-trials", consistency: "strong" });
    const emailKey = "email-" + hash(email);
    const stamp = new Date().toISOString();
    const claim = await store.set(emailKey, JSON.stringify({ claimedAt: stamp, campaign: "public-creator-trial" }), { onlyIfNew: true });
    if (!claim.modified) return json(409, { ok: false, error: "This email has already used its one-time 7-day trial." });
    const now = Math.floor(Date.now() / 1000);
    const days = 7;
    const token = signToken({ plan: "trial", emailHash: hash(email), iat: now, exp: now + days * 24 * 60 * 60 });
    return json(200, { ok: true, token, plan: "trial", premium: premiumData, expires: now + days * 24 * 60 * 60 });
  } catch {
    return json(500, { ok: false, error: "Trial service is not ready. Deploy Netlify Functions and enable Netlify Blobs." });
  }
};
