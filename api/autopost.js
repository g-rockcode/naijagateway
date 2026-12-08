/**
 * NaijaGateway — Hands-Free 3x Daily Social Media Auto-Poster (Vercel Serverless Function)
 * Endpoint: /api/autopost?slot=morning|midday|evening
 *
 * Dispatches verified Nigerian portal alerts + hosted posters automatically with ZERO manual approval.
 * Powered by G.Rock | Contact: naijagateway.ng@gmail.com | +2347044956858
 */

const crypto = require("crypto");

const SITE_URL = "https://www.naijagateway.ng/";

const DAILY_ROTATION_THEMES = [
  {
    day: "Sunday",
    morningFocus: "Weekly Deadline Check: NYSC, NELFUND Student Loans & Federal Scholarships",
    middayFocus: "Diaspora Passport Renewal (NIS), NIN Verification (NIMC) & Consular Updates",
    eveningFocus: "Plan Your Week: FMBN House Mortgages, CAC Business Registration & NHIA Health Plans"
  },
  {
    day: "Monday",
    morningFocus: "Monday Recruitment & Scholarship Alert: Military, Customs, NSCDC & PTDF Windows",
    middayFocus: "Verified Identity & Civic Portals: International Passports, INEC CVR & FRSC License",
    eveningFocus: "SME & Youth Grants: BOI, SMEDAN, CREDICORP & NELFUND Official Access Links"
  },
  {
    day: "Tuesday",
    morningFocus: "Closing-Soon Alert: Check Red 5-Day Countdown Tags Across All 9 Portal Categories",
    middayFocus: "Daily Verified News Digest from Punch, TVC News, NTA, BBC Nigeria & Channels TV",
    eveningFocus: "Housing & Health Spotlight: FMBN NHF Mortgage & NHIA Health Insurance Enrollment"
  },
  {
    day: "Wednesday",
    morningFocus: "Midweek Opportunity Alert: Federal & State Recruitment Portals (100% Free to Apply)",
    middayFocus: "Anti-Phishing Reminder: Always Verify .gov.ng & .mil.ng Links Before Submitting NIN/BVN",
    eveningFocus: "Education & Careers: NYSC Mobilization, JAMB, NOUN & NELFUND Official Links"
  },
  {
    day: "Thursday",
    morningFocus: "Urgent Deadline Watch: Applications Closing Within 5 Days on NaijaGateway",
    middayFocus: "Business & Tax Portals: CAC Pre-Incorporation, FIRS TaxPro Max & PenCom Verification",
    eveningFocus: "Diaspora & Consular Services: NIS Passport Portal, NIDCOM & Embassy Links"
  },
  {
    day: "Friday",
    morningFocus: "Friday Final Call: Submit Open Scholarship, Loan & Recruitment Applications Early",
    middayFocus: "Trusted Institutional News & Public Notices Verified Across Nigeria",
    eveningFocus: "Weekend Portal Prep: Checklist of Documents (NIN, Remita, Credentials) Before Applying"
  },
  {
    day: "Saturday",
    morningFocus: "Saturday Civic Roundup: All 37+ Verified Official Nigerian Portals in One Secure Hub",
    middayFocus: "Create & Share Free Verified Recruitment Posters with Our Built-In Poster Studio",
    eveningFocus: "Evening Spotlight: Protect Family & Friends from Fake Links — Share NaijaGateway.ng"
  }
];

function getWatNow() {
  const now = new Date();
  // WAT is UTC+1 year-round
  return new Date(now.getTime() + 60 * 60 * 1000);
}

function resolveSlot(rawSlot, watDate) {
  const s = String(rawSlot || "").toLowerCase().trim();
  if (s === "morning" || s === "midday" || s === "evening") return s;
  const hour = watDate.getUTCHours();
  if (hour < 11) return "morning";
  if (hour < 16) return "midday";
  return "evening";
}

function buildSlotPayload(slot, watDate) {
  const dateLabel = watDate.toISOString().slice(0, 10);
  const theme = DAILY_ROTATION_THEMES[watDate.getUTCDay()] || DAILY_ROTATION_THEMES[0];

  if (slot === "morning") {
    const caption = [
      `🚨 MORNING DEADLINE & PORTAL ALERT (${dateLabel} • 08:00 WAT)`,
      ``,
      `📌 ${theme.morningFocus}`,
      ``,
      `Avoid fake links and touts. Check live Red Closing-Soon Tags (≤5 Days) and launch verified .gov.ng, .mil.ng & statutory Nigerian portals in one click:`,
      `🔗 ${SITE_URL}`,
      ``,
      `✉️ naijagateway.ng@gmail.com | 📞 +2347044956858`,
      `⚡ Powered by G.Rock`,
      `#NaijaGateway #Nigeria #NigerianPortals #NYSC #NELFUND #NigerianJobs #AntiPhishing`
    ].join("\n");

    const shortCaption = `🚨 ${theme.morningFocus} (${dateLabel}). Check Red Closing-Soon Alerts & official .gov.ng links: ${SITE_URL} | Powered by G.Rock #NaijaGateway #Nigeria`;

    return {
      slot: "morning",
      watTime: "08:00 WAT",
      dateWat: dateLabel,
      title: `Morning Deadline Alert — ${dateLabel}`,
      caption,
      shortCaption: shortCaption.slice(0, 275),
      imageUrl: `${SITE_URL}daily-alert-poster.jpg`,
      videoUrl: `${SITE_URL}evening-spotlight-tiktok.mp4`
    };
  }

  if (slot === "midday") {
    const caption = [
      `📰 MIDDAY VERIFIED PORTAL & NEWS DIGEST (${dateLabel} • 13:00 WAT)`,
      ``,
      `🇳🇬 ${theme.middayFocus}`,
      ``,
      `Explore all 9 categories — Passports, NIN, INEC, Scholarships, FMBN Mortgages, Military Recruitment, FRSC, NHIA & Diaspora Services — plus daily trusted news:`,
      `🔗 ${SITE_URL}`,
      ``,
      `✉️ naijagateway.ng@gmail.com | 📞 +2347044956858`,
      `⚡ Powered by G.Rock`,
      `#NaijaGateway #NigeriaNews #NigeriansInDiaspora #NIMC #ImmigrationNG #FMBN`
    ].join("\n");

    const shortCaption = `📰 ${theme.middayFocus} (${dateLabel}). Access verified official Nigerian portals & daily news in one hub: ${SITE_URL} | Powered by G.Rock #NaijaGateway #Nigeria`;

    return {
      slot: "midday",
      watTime: "13:00 WAT",
      dateWat: dateLabel,
      title: `Midday Civic & News Digest — ${dateLabel}`,
      caption,
      shortCaption: shortCaption.slice(0, 275),
      imageUrl: `${SITE_URL}launch-poster.jpg`,
      videoUrl: `${SITE_URL}evening-spotlight-tiktok.mp4`
    };
  }

  const caption = [
    `🌆 EVENING PORTAL SPOTLIGHT (${dateLabel} • 18:00 WAT)`,
    ``,
    `✅ ${theme.eveningFocus}`,
    ``,
    `Every portal on NaijaGateway is verified against official Nigerian domains with step-by-step requirements and zero middlemen fees:`,
    `🔗 ${SITE_URL}`,
    ``,
    `✉️ naijagateway.ng@gmail.com | 📞 +2347044956858`,
    `⚡ Powered by G.Rock`,
    `#NaijaGateway #Nigeria #OpportunitiesNG #ScholarshipsNG #PoweredByGRock`
  ].join("\n");

  const shortCaption = `🌆 ${theme.eveningFocus} (${dateLabel}). Launch verified Nigerian portals safely: ${SITE_URL} | Powered by G.Rock #NaijaGateway #Nigeria`;

  return {
    slot: "evening",
    watTime: "18:00 WAT",
    dateWat: dateLabel,
    title: `Evening Portal Spotlight — ${dateLabel}`,
    caption,
    shortCaption: shortCaption.slice(0, 275),
    imageUrl: `${SITE_URL}evening-spotlight-poster.jpg`,
    videoUrl: `${SITE_URL}evening-spotlight-tiktok.mp4`
  };
}

// ============================================================================
// Platform Broadcasters (Zero External Dependencies)
// ============================================================================

async function postToTelegram(payload) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || "@NaijaGatewayAlerts";
  if (!token) return { status: "skipped", reason: "TELEGRAM_BOT_TOKEN not set" };

  try {
    const photoRes = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        photo: payload.imageUrl,
        caption: payload.caption.slice(0, 1020)
      })
    });
    const photoJson = await photoRes.json();
    if (photoRes.ok && photoJson.ok) {
      return { status: "posted", messageId: photoJson.result?.message_id, mode: "sendPhoto" };
    }

    // Fallback to sendMessage if photo fetch fails
    const msgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: payload.caption
      })
    });
    const msgJson = await msgRes.json();
    if (msgRes.ok && msgJson.ok) {
      return { status: "posted", messageId: msgJson.result?.message_id, mode: "sendMessage" };
    }
    return { status: "error", detail: msgJson.description || photoJson.description };
  } catch (err) {
    return { status: "error", detail: err.message };
  }
}

async function postToFacebook(payload) {
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const accessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!pageId || !accessToken) {
    return { status: "skipped", reason: "FACEBOOK_PAGE_ID or FACEBOOK_PAGE_ACCESS_TOKEN not set" };
  }

  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${pageId}/photos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: payload.imageUrl,
        message: payload.caption,
        access_token: accessToken
      })
    });
    const data = await res.json();
    if (res.ok && data.id) {
      return { status: "posted", postId: data.post_id || data.id };
    }
    return { status: "error", detail: data.error?.message || "Facebook API error" };
  } catch (err) {
    return { status: "error", detail: err.message };
  }
}

async function postToInstagram(payload) {
  const igId = process.env.INSTAGRAM_ACCOUNT_ID;
  const accessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!igId || !accessToken) {
    return { status: "skipped", reason: "INSTAGRAM_ACCOUNT_ID or FACEBOOK_PAGE_ACCESS_TOKEN not set" };
  }

  try {
    const createRes = await fetch(`https://graph.facebook.com/v21.0/${igId}/media`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image_url: payload.imageUrl,
        caption: payload.caption,
        access_token: accessToken
      })
    });
    const createData = await createRes.json();
    if (!createRes.ok || !createData.id) {
      return { status: "error", detail: createData.error?.message || "IG media container failed" };
    }

    const pubRes = await fetch(`https://graph.facebook.com/v21.0/${igId}/media_publish`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        creation_id: createData.id,
        access_token: accessToken
      })
    });
    const pubData = await pubRes.json();
    if (pubRes.ok && pubData.id) {
      return { status: "posted", mediaId: pubData.id };
    }
    return { status: "error", detail: pubData.error?.message || "IG publish failed" };
  } catch (err) {
    return { status: "error", detail: err.message };
  }
}

async function postToLinkedIn(payload) {
  const token = process.env.LINKEDIN_ACCESS_TOKEN;
  const orgUrn = process.env.LINKEDIN_ORG_URN || "urn:li:organization:147046979";
  if (!token) return { status: "skipped", reason: "LINKEDIN_ACCESS_TOKEN not set" };

  try {
    const res = await fetch("https://api.linkedin.com/v2/ugcPosts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0"
      },
      body: JSON.stringify({
        author: orgUrn,
        lifecycleState: "PUBLISHED",
        specificContent: {
          "com.linkedin.ugc.ShareContent": {
            shareCommentary: { text: payload.caption },
            shareMediaCategory: "ARTICLE",
            media: [
              {
                status: "READY",
                originalUrl: SITE_URL,
                title: { text: payload.title }
              }
            ]
          }
        },
        visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" }
      })
    });
    const text = await res.text();
    if (res.ok) {
      return { status: "posted", id: res.headers.get("x-restli-id") || "published" };
    }
    return { status: "error", detail: text.slice(0, 200) };
  } catch (err) {
    return { status: "error", detail: err.message };
  }
}

function pctEncode(str) {
  return encodeURIComponent(str).replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
}

function buildOAuth1Header(method, url, consumerKey, consumerSecret, accessToken, accessSecret) {
  const oauthParams = {
    oauth_consumer_key: consumerKey,
    oauth_nonce: crypto.randomBytes(16).toString("hex"),
    oauth_signature_method: "HMAC-SHA1",
    oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
    oauth_token: accessToken,
    oauth_version: "1.0"
  };

  const paramString = Object.keys(oauthParams)
    .sort()
    .map((k) => `${pctEncode(k)}=${pctEncode(oauthParams[k])}`)
    .join("&");

  const baseString = [method.toUpperCase(), pctEncode(url), pctEncode(paramString)].join("&");
  const signingKey = `${pctEncode(consumerSecret)}&${pctEncode(accessSecret)}`;
  const signature = crypto.createHmac("sha1", signingKey).update(baseString).digest("base64");

  oauthParams.oauth_signature = signature;
  return (
    "OAuth " +
    Object.keys(oauthParams)
      .sort()
      .map((k) => `${pctEncode(k)}="${pctEncode(oauthParams[k])}"`)
      .join(", ")
  );
}

async function postToX(payload) {
  const apiKey = process.env.X_API_KEY;
  const apiSecret = process.env.X_API_SECRET;
  const accessToken = process.env.X_ACCESS_TOKEN;
  const accessSecret = process.env.X_ACCESS_SECRET;

  if (!apiKey || !apiSecret || !accessToken || !accessSecret) {
    return { status: "skipped", reason: "X API OAuth 1.0a credentials not set" };
  }

  try {
    const endpoint = "https://api.twitter.com/2/tweets";
    const authHeader = buildOAuth1Header(
      "POST",
      endpoint,
      apiKey,
      apiSecret,
      accessToken,
      accessSecret
    );
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: payload.shortCaption })
    });
    const data = await res.json();
    if (res.ok && data.data?.id) {
      return { status: "posted", tweetId: data.data.id };
    }
    return { status: "error", detail: data.detail || data.title || "X API error" };
  } catch (err) {
    return { status: "error", detail: err.message };
  }
}

async function postToOmnichannelWebhook(payload) {
  const webhookUrl = process.env.SOCIAL_OMNICHANNEL_WEBHOOK_URL;
  if (!webhookUrl) {
    return { status: "skipped", reason: "SOCIAL_OMNICHANNEL_WEBHOOK_URL not set" };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        brand: "NaijaGateway",
        brandCredit: "Powered by G.Rock",
        contactEmail: "naijagateway.ng@gmail.com",
        contactPhone: "+2347044956858",
        siteUrl: SITE_URL,
        ...payload,
        dispatchedAt: new Date().toISOString()
      })
    });
    if (res.ok) {
      return { status: "posted", httpStatus: res.status };
    }
    return { status: "error", httpStatus: res.status };
  } catch (err) {
    return { status: "error", detail: err.message };
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  // Optional CRON_SECRET verification (automatically passed by Vercel Cron when configured)
  const expectedSecret = process.env.CRON_SECRET;
  if (expectedSecret) {
    const authHeader = req.headers.authorization || "";
    const querySecret = req.query?.secret || "";
    const authorized =
      authHeader === `Bearer ${expectedSecret}` ||
      querySecret === expectedSecret;
    if (!authorized) {
      return res.status(401).json({ ok: false, error: "Unauthorized cron trigger — provide CRON_SECRET." });
    }
  }

  const watNow = getWatNow();
  const slot = resolveSlot(req.query?.slot, watNow);
  const payload = buildSlotPayload(slot, watNow);
  const dryRun = String(req.query?.dryRun || "").toLowerCase() === "true";

  if (dryRun) {
    return res.status(200).json({
      ok: true,
      dryRun: true,
      slot: payload.slot,
      watTime: payload.watTime,
      dateWat: payload.dateWat,
      payload
    });
  }

  const [telegram, facebook, instagram, linkedin, x, webhook] = await Promise.all([
    postToTelegram(payload),
    postToFacebook(payload),
    postToInstagram(payload),
    postToLinkedIn(payload),
    postToX(payload),
    postToOmnichannelWebhook(payload)
  ]);

  return res.status(200).json({
    ok: true,
    slot: payload.slot,
    watTime: payload.watTime,
    dateWat: payload.dateWat,
    imageUrl: payload.imageUrl,
    results: { telegram, facebook, instagram, linkedin, x, webhook }
  });
};
