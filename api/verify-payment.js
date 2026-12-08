/**
 * NaijaGateway — Paystack ₦1,000 CV & Cover Letter Payment Verification (Vercel Serverless Function)
 * Endpoint: GET /api/verify-payment?reference=<paystack_ref>&expectedNgn=1000
 *
 * Requires PAYSTACK_SECRET_KEY in Vercel Environment Variables to cryptographically verify
 * Paystack Naira payments before unlocking clean HD CV & Cover Page packs.
 * Powered by G.Rock | Contact: naijagateway.ng@gmail.com | +2347044956858
 */

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const reference = String(req.query?.reference || req.body?.reference || "").trim();
  const expectedNgn = Number(req.query?.expectedNgn || req.body?.expectedNgn || 1000);
  const expectedKobo = Math.max(100, expectedNgn) * 100;

  if (!reference) {
    return res.status(400).json({ ok: false, verified: false, error: "Missing transaction reference" });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return res.status(200).json({
      ok: true,
      verified: false,
      configured: false,
      message: "PAYSTACK_SECRET_KEY is not configured yet in Vercel Environment Variables."
    });
  }

  try {
    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json"
        }
      }
    );
    const payload = await verifyRes.json();

    if (!verifyRes.ok || !payload.status || !payload.data) {
      return res.status(400).json({
        ok: false,
        verified: false,
        error: payload.message || "Paystack verification failed"
      });
    }

    const tx = payload.data;
    const isPaid =
      tx.status === "success" &&
      String(tx.currency || "NGN").toUpperCase() === "NGN" &&
      Number(tx.amount) >= expectedKobo;

    return res.status(200).json({
      ok: true,
      configured: true,
      verified: isPaid,
      reference: tx.reference,
      amountNgn: Number(tx.amount) / 100,
      currency: tx.currency,
      status: tx.status,
      paidAt: tx.paid_at,
      customerEmail: tx.customer?.email || null
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      verified: false,
      error: "Failed to reach Paystack verification API: " + err.message
    });
  }
};
