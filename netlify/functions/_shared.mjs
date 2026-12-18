import crypto from "node:crypto";

export const json = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" }
});

export function signToken(payload) {
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret || secret.length < 32) throw new Error("ACCESS_TOKEN_SECRET must be at least 32 characters.");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifyToken(token) {
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const expected = crypto.createHmac("sha256", secret).update(parts[0]).digest();
  let actual;
  try { actual = Buffer.from(parts[1], "base64url"); } catch { return null; }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return null;
  let payload;
  try { payload = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8")); } catch { return null; }
  if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
  return payload;
}

export const premiumSens = [
  ["Samsung",183,162,144,93,93,73],["Vivo",194,136,135,126,77,83],["Xiaomi / Redmi",159,149,156,100,97,60],
  ["Realme",194,147,164,111,114,70],["OPPO",154,127,145,123,111,66],["OnePlus",179,174,120,143,80,77],
  ["POCO",171,129,147,131,71,72],["iQOO",166,127,126,99,72,83],["Motorola",160,156,124,117,96,71],
  ["Infinix",153,131,129,143,116,77],["Tecno",167,165,134,142,104,73],["Itel",195,146,119,120,66,51],
  ["Nokia",162,122,108,149,66,60],["Lava",176,158,114,148,69,66],["Nothing",142,146,119,143,63,75],
  ["Google Pixel",140,152,132,131,80,88]
];
export const premiumDpi = [
  ["Samsung",660],["Vivo",660],["Xiaomi / Redmi",640],["Realme",700],["OPPO",700],["OnePlus",740],
  ["POCO",660],["iQOO",680],["Motorola",700],["Infinix",640],["Tecno",740],["Itel",640],
  ["Nokia",680],["Lava",700],["Nothing",700],["Google Pixel",740]
];
export const premiumData = { sensitivity: premiumSens, dpi: premiumDpi };
