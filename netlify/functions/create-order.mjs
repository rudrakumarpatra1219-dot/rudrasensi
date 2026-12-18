import crypto from "node:crypto";

const json = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" }
});

export default async (request) => {
  if (request.method !== "POST") return json(405, { ok: false, error: "Method not allowed." });
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return json(503, { ok: false, error: "Secure checkout is not configured yet. Site owner must add Razorpay keys in Netlify." });
  try {
    const receipt = "rxdra_" + crypto.randomBytes(8).toString("hex");
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { "authorization": `Basic ${auth}`, "content-type": "application/json" },
      body: JSON.stringify({ amount: 19900, currency: "INR", receipt, notes: { product: "RXDRA SENSI Premium Vault" } })
    });
    const data = await res.json();
    if (!res.ok) return json(502, { ok: false, error: "Payment provider could not create an order. Try later or contact support." });
    return json(200, { ok: true, orderId: data.id, amount: data.amount, currency: data.currency, keyId });
  } catch {
    return json(500, { ok: false, error: "Could not start secure checkout." });
  }
};
