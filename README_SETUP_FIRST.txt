RXDRA SENSI — SECURE PREMIUM GATEWAY BUILD
===========================================

IMPORTANT: This ZIP is an integration-ready website package, not a live payment account.
Razorpay keys and Netlify Functions must be configured before customers can pay. Do not
advertise automatic unlock or accept customer payments until the live test succeeds.

WHAT IS INCLUDED
- Mobile-first luxury blue/cyan RXDRA SENSI site with Rudra Playz logo.
- Free sensitivity starter calculator and popular device model list.
- ₹199 Razorpay Checkout integration.
- Server-side order creation, Razorpay signature verification, and payment-status/amount check.
- Premium data is returned only after server verifies a captured ₹199 INR payment.
- Signed access token and restore access endpoint.
- One-time 7-day creator trial code claim. Trial follow is manually checked by the owner;
  Instagram does not expose a simple public endpoint for automatic follower verification.
- Netlify Forms request form for trial requests.

BEFORE GOING LIVE — PARENT/GUARDIAN MUST HELP
1. A parent/guardian should own/manage the payment gateway account and complete the
   provider's KYC, bank and compliance requirements. Do not use someone else's keys.
2. Create a Razorpay account under the guardian's supervision and obtain TEST keys first.
   Never paste secret keys into the website, chat, or public Git repository.
3. Create a private GitHub repository and upload the CONTENTS of this folder
   (index.html, assets/, netlify/, netlify.toml, package.json).
4. In Netlify, import that repository as a new site. Build command: npm install
   Publish directory: .   Functions directory: netlify/functions
   This Git/build deployment is required for the serverless functions and Blobs.
   A simple static Drop deploy may publish HTML but does not guarantee that Functions
   and Blobs are built or available.
5. Netlify site > Project configuration / Environment variables: add:
   RAZORPAY_KEY_ID       = your Razorpay TEST key ID
   RAZORPAY_KEY_SECRET   = your Razorpay TEST key secret
   ACCESS_TOKEN_SECRET   = a random secret at least 32 characters long
   TRIAL_DURATION_DAYS   = 7
   Never share the secret values. Do not add the secret key to index.html.
6. Redeploy after adding environment variables.
7. Test with Razorpay TEST mode and test payment credentials only. Confirm:
   - create-order function creates ₹199 INR order;
   - successful test payment is verified server-side;
   - premium vault appears only after captured payment;
   - a fake/edited UTR is not used anywhere and cannot unlock premium;
   - the public phrase RUDRA SENSI TRIAL can be claimed once per email; a repeat claim with the same email is rejected.
8. Only after successful testing, switch to LIVE Razorpay keys in Netlify environment variables
   and redeploy. Make a small supervised live test before sharing the site with customers.

TRIAL WORKFLOW
- Customer enters an email and the exact public phrase: RUDRA SENSI TRIAL.
- The server activates a 7-day trial and returns premium reference settings.
- Netlify Blobs allows one claim per email address. A repeat claim using that same email is rejected.
- Because the phrase is public, anyone who learns it can request the trial. This does not automatically verify Instagram follows, and email-only limits can be bypassed by using another email.
- Never ask for Instagram password, OTP, UPI PIN, or bank credentials.

PAYMENT FLOW
- The customer pays through Razorpay Checkout.
- Netlify Function creates the fixed ₹199 INR order.
- Server validates the Razorpay signature, fetches payment status, and confirms the
  exact amount, currency, and order before issuing a signed access token.
- Only captured payment unlocks premium. A UTR text or browser animation is never proof.
- If the payment is pending/failed, no unlock is granted. Do not ask customer to pay again
  until the provider dashboard/receipt confirms the original transaction status.

NOTES
- Sensitivity and DPI values are reference starting points, not device-lab-tested
  guarantees. No settings can guarantee headshots.
- Premium access token is stored in that browser's local storage and is valid for 365 days.
- The site is not affiliated with Garena / Free Fire.
- This build uses Razorpay. If you choose a different gateway, the server functions must
  be rewritten for that provider; do not reuse Razorpay keys with another provider.


UPI SCREENSHOT REVIEW FORM
- The Premium page now includes a Netlify Forms receipt-upload form (JPG/PNG/WEBP/PDF, max 8 MB).
- Netlify Forms detection must be enabled in Site settings > Forms. Redeploy this exact folder/ZIP after enabling it.
- Submissions appear in Netlify > Forms > rxdra-payment-proof. Check the actual credited transaction in the guardian-managed UPI/bank account before granting access. A screenshot or UTR alone is not proof.
- This upload flow intentionally does NOT unlock the premium vault automatically. Use the secure Razorpay checkout for automatic verification/unlock, or manually verify the actual credit and issue access through a secure admin process. Do not place secret keys in the website.
- Payment account and customer-payment handling must be supervised by a parent/guardian. Never ask customers for UPI PINs, OTPs or passwords.
