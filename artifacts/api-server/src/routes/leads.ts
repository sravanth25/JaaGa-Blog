import { Router, type IRouter } from "express";

/**
 * Lead capture for blog forms (e.g. "Find my property tax").
 *
 * Submissions are validated here and forwarded to a Google Apps Script web app
 * that appends a row to a private Google Sheet. Customer details are never
 * stored in this repository or on this server.
 *
 * The Apps Script URL can be overridden with the LEADS_WEBHOOK_URL env var.
 */
const DEFAULT_WEBHOOK_URL = "";
const WEBHOOK_URL = process.env.LEADS_WEBHOOK_URL || DEFAULT_WEBHOOK_URL;

const CORPORATIONS = ["GHMC", "Cyberabad (CMC)", "Malkajgiri (MMC)", "Other municipality", "Not sure"];

const router: IRouter = Router();

// Very small per-instance rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number): string =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

router.post("/leads/property-tax", async (req, res) => {
  const body = req.body ?? {};

  // Honeypot: real users never fill this hidden field.
  if (clean(body.website, 200)) {
    return res.json({ ok: true });
  }

  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  if (rateLimited(ip)) {
    return res.status(429).json({ ok: false, error: "Too many requests. Please try again in a few minutes." });
  }

  const lead = {
    name: clean(body.name, 100),
    mobile: clean(body.mobile, 20).replace(/[^\d+]/g, ""),
    email: clean(body.email, 120),
    corporation: clean(body.corporation, 40),
    houseNumber: clean(body.houseNumber, 80),
    ownerName: clean(body.ownerName, 120),
    ptin: clean(body.ptin, 20),
    locality: clean(body.locality, 120),
    page: clean(body.page, 300),
  };

  const errors: string[] = [];
  if (lead.name.length < 2) errors.push("Please enter your name.");
  if (!/^(\+?91)?[6-9]\d{9}$/.test(lead.mobile)) errors.push("Please enter a valid 10-digit mobile number.");
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.push("Please enter a valid email address.");
  if (!CORPORATIONS.includes(lead.corporation)) errors.push("Please choose your corporation.");
  if (!lead.houseNumber && !lead.ownerName && !lead.ptin) {
    errors.push("Please enter a house/door number, owner name or PTIN.");
  }
  if (body.consent !== true) errors.push("Please agree to be contacted about your request.");
  if (errors.length) {
    return res.status(400).json({ ok: false, error: errors.join(" ") });
  }

  if (!WEBHOOK_URL) {
    console.error("LEADS_WEBHOOK_URL is not configured");
    return res.status(503).json({ ok: false, error: "This form is not available right now. Please contact JaaGa at +91 88851 66880." });
  }

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...lead, source: "blog: property tax search" }),
      redirect: "follow",
    });
    const text = await response.text();
    let ok = response.ok;
    try {
      ok = ok && JSON.parse(text).ok === true;
    } catch {
      ok = false;
    }
    if (!ok) {
      console.error({ status: response.status }, "Lead webhook rejected the submission");
      return res.status(502).json({ ok: false, error: "We couldn't save your request. Please try again or call +91 88851 66880." });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error({ err }, "Lead webhook request failed");
    return res.status(502).json({ ok: false, error: "We couldn't save your request. Please try again or call +91 88851 66880." });
  }
});

export default router;
