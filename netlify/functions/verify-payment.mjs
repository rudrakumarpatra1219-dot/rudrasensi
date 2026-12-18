import crypto from "node:crypto";
import { json, signToken, premiumData } from "./_shared.mjs";

export default async (request) => {
  if (request.method !== "POST") return json(405, { ok: false, error: "Method not allowed." });
  const keyId = process.env.RAZORPAY_KEY_ID, keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return json(503, { ok: false, error: "Payment verification is not configured." });
  try {
    const { order_id, payment_id, signature } = await request.json();
    if (![order_id, payment_id, signature].every(x => typeof x === "string" && x.length > 5)) {
      return json(400, { ok: false, error: "Missing payment verification fields." });
    }
    const expected = crypto.createHmac("sha256", keySecret).update(`${order_id}|${payment_id}`).digest();
    let supplied;
    try { supplied = Buffer.from(signature, "hex"); } catch { supplied = Buffer.alloc(0); }
    if (supplied.length !== expected.length || !crypto.timingSafeEqual(supplied, expected)) {
      return json(400, { ok: false, error: "Payment signature did not match. No access granted." });
    }
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const paymentRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(payment_id)}`, {
      headers: { "authorization": `Basic ${auth}` }
    });
    const payment = await paymentRes.json();
    if (!paymentRes.ok || payment.order_id !== order_id || payment.amount !== 19900 || payment.currency !== "INR") {
      return json(400, { ok: false, error: "Payment amount or order details did not match ₹199." });
    }
    if (payment.status === "authorized") {
      const capRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(payment_id)}/capture`, {
        method: "POST",
        headers: { "authorization": `Basic ${auth}`, "content-type": "application/json" },
        body: JSON.stringify({ amount: 19900, currency: "INR" })
      });
      if (!capRes.ok) return json(409, { ok: false, error: "Payment is authorised but not captured yet. Wait and contact support; do not pay again." });
    } else if (payment.status !== "captured") {
      return json(409, { ok: false, error: "Payment is not captured. No premium access granted." });
    }
    const finalRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(payment_id)}`, {
      headers: { "authorization": `Basic ${auth}` }
    });
    const finalPayment = await finalRes.json();
    if (!finalRes.ok || finalPayment.status !== "captured" || finalPayment.amount !== 19900 || finalPayment.currency !== "INR" || finalPayment.order_id !== order_id) {
      return json(409, { ok: false, error: "Captured payment could not be confirmed. No premium access granted." });
    }
    const now = Math.floor(Date.now() / 1000);
    const token = signToken({ plan: "paid", payment_id, order_id, iat: now, exp: now + 365 * 24 * 60 * 60 });
    return json(200, { ok: true, token, plan: "paid", premium: premiumData });
  } catch (error) {
    return json(500, { ok: false, error: "Verification could not complete. Do not pay again; contact support with your receipt." });
  }
};
