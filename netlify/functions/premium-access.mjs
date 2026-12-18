import { json, verifyToken, premiumData } from "./_shared.mjs";
export default async (request) => {
  if (request.method !== "POST") return json(405, { ok: false, error: "Method not allowed." });
  try {
    const { token } = await request.json();
    const payload = verifyToken(token);
    if (!payload || !["paid", "trial"].includes(payload.plan)) return json(401, { ok: false, error: "Access token is invalid or expired." });
    return json(200, { ok: true, plan: payload.plan, premium: premiumData, expires: payload.exp });
  } catch {
    return json(400, { ok: false, error: "Could not validate access." });
  }
};
