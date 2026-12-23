/* Servidor de producción endurecido de Seductor (sin dependencias externas).
 * Incluye:
 * - Licencias individuales (SED-XXXX-XXXX) y por correo de compra
 * - Webhooks reales con verificación criptográfica: Hotmart, Whop y Stripe
 * - Sesiones HMAC-SHA256 en cookie HttpOnly + Bearer + sessionVersion (revocación instantánea)
 * - Recuperación de contraseña segura (token único 15 min o licencia exclusiva del usuario)
 * - Rate limiting anti fuerza bruta en /api/auth y /api/admin/*
 * - Bitácora JSONL de auditoría de seguridad (sin contraseñas ni tokens)
 * - API privada de administración (/api/admin/*) protegida por X-Admin-Key
 * - Cabeceras de seguridad HTTP (HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy)
 */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT_DIR = __dirname;
const PORT = parseInt(process.env.PORT || "3000", 10);
const HOST = process.env.HOST || "0.0.0.0";
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT_DIR, "data"));
const PROGRESS_DIR = path.join(DATA_DIR, "progress");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const LICENSES_FILE = path.join(DATA_DIR, "licenses.json");
const RESET_TOKENS_FILE = path.join(DATA_DIR, "reset-tokens.json");
const AUDIT_LOG_FILE = path.join(DATA_DIR, "audit.log.jsonl");
const SECRET_FILE = path.join(DATA_DIR, ".secret");

const GOOGLE_CLIENT_ID = String(process.env.GOOGLE_CLIENT_ID || "").trim();
const REQUIRE_CODE_FOR_GOOGLE = String(process.env.REQUIRE_CODE_FOR_GOOGLE || "true").toLowerCase() !== "false";
const ALLOW_DEMO_ACCESS = String(process.env.ALLOW_DEMO_ACCESS || "false").toLowerCase() === "true";
const ACCESS_CODES = String(process.env.ACCESS_CODES || "")
  .split(",")
  .map((c) => c.trim().toUpperCase())
  .filter(Boolean);
const WHOP_API_KEY = String(process.env.WHOP_API_KEY || "").trim();
const WHOP_PRODUCT_ID = String(process.env.WHOP_PRODUCT_ID || "").trim();
const HOTMART_HOTTOK = String(process.env.HOTMART_HOTTOK || "").trim();
const WHOP_WEBHOOK_SECRET = String(process.env.WHOP_WEBHOOK_SECRET || "").trim();
const STRIPE_WEBHOOK_SECRET = String(process.env.STRIPE_WEBHOOK_SECRET || "").trim();
const ADMIN_KEY = String(process.env.ADMIN_KEY || "").trim();
const META_PIXEL_ID = String(process.env.META_PIXEL_ID || "").trim();

const CHECKOUT_URL = String(process.env.CHECKOUT_URL || "").trim();
const PRICE_LABEL = String(process.env.PRICE_LABEL || "").trim();
const PRICE_PERIOD = String(process.env.PRICE_PERIOD || "").trim();
const GUARANTEE_LABEL = String(process.env.GUARANTEE_LABEL || "").trim();
const SUPPORT_EMAIL = String(process.env.SUPPORT_EMAIL || "").trim();
const HOME_PAGE = String(process.env.HOME_PAGE || "landing").toLowerCase() === "app" ? "index.html" : "landing.html";

const TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 días
const RESET_TTL_MS = 15 * 60 * 1000; // 15 minutos
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB
const COOKIE_NAME = "seductor_session";
const RATE_WINDOW_MS = 15 * 60 * 1000;

function ensureDirs() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(PROGRESS_DIR, { recursive: true });
}
ensureDirs();

// Cola ligera para serializar escrituras críticas y evitar condiciones de carrera
let writeQueue = Promise.resolve();
function runSerialized(fn) {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => {});
  return next;
}

function atomicWriteFile(filePath, content) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  fs.writeFileSync(tmpPath, content, "utf8");
  fs.renameSync(tmpPath, filePath);
}

function readJsonFile(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function loadOrCreateSecret() {
  const envSecret = String(process.env.SESSION_SECRET || "").trim();
  if (envSecret) return envSecret;
  try {
    if (fs.existsSync(SECRET_FILE)) {
      const stored = fs.readFileSync(SECRET_FILE, "utf8").trim();
      if (stored.length >= 16) return stored;
    }
    const generated = crypto.randomBytes(32).toString("hex");
    atomicWriteFile(SECRET_FILE, generated);
    return generated;
  } catch {
    return crypto.randomBytes(32).toString("hex");
  }
}

const SESSION_SECRET = loadOrCreateSecret();

function readUsers() {
  return readJsonFile(USERS_FILE, {});
}
function writeUsers(users) {
  atomicWriteFile(USERS_FILE, JSON.stringify(users, null, 2));
}

function readLicenses() {
  return readJsonFile(LICENSES_FILE, {});
}
function writeLicenses(licenses) {
  atomicWriteFile(LICENSES_FILE, JSON.stringify(licenses, null, 2));
}

function readResetTokens() {
  return readJsonFile(RESET_TOKENS_FILE, {});
}
function writeResetTokens(tokens) {
  atomicWriteFile(RESET_TOKENS_FILE, JSON.stringify(tokens, null, 2));
}

function auditLog(event, details) {
  try {
    const entry = Object.assign({ ts: new Date().toISOString(), event }, details || {});
    fs.appendFileSync(AUDIT_LOG_FILE, JSON.stringify(entry) + "\n", "utf8");
  } catch {
    // Nunca interrumpir tráfico si falla la bitácora
  }
}

function readRecentAudit(limit = 30) {
  try {
    if (!fs.existsSync(AUDIT_LOG_FILE)) return [];
    const lines = fs.readFileSync(AUDIT_LOG_FILE, "utf8").trim().split("\n").filter(Boolean);
    return lines
      .slice(-limit)
      .reverse()
      .map((line) => {
        try { return JSON.parse(line); } catch { return null; }
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function timingSafeEqualStr(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== "string" || !storedHash.startsWith("scrypt:")) return false;
  const parts = storedHash.split(":");
  if (parts.length !== 3) return false;
  const derived = crypto.scryptSync(password, parts[1], 64);
  const expected = Buffer.from(parts[2], "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function generateLicenseCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (n) =>
    Array.from(crypto.randomBytes(n), (b) => alphabet[b % alphabet.length]).join("");
  return `SED-${pick(4)}-${pick(4)}`;
}

function generateResetCode() {
  return crypto.randomBytes(4).toString("hex").toUpperCase();
}

function getClientIp(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  if (fwd) return fwd;
  const realIp = String(req.headers["x-real-ip"] || "").trim();
  if (realIp) return realIp;
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

function isHttpsRequest(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim().toLowerCase();
  return proto === "https" || process.env.NODE_ENV === "production";
}

// Rate limiter en memoria con limpieza automática
const rateBuckets = new Map();
function checkRateLimit(bucketKey, maxHits, windowMs = RATE_WINDOW_MS) {
  const now = Date.now();
  let entry = rateBuckets.get(bucketKey);
  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + windowMs };
    rateBuckets.set(bucketKey, entry);
  }
  if (entry.count >= maxHits) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) };
  }
  return { allowed: true, retryAfter: 0 };
}
function hitRateLimit(bucketKey, windowMs = RATE_WINDOW_MS) {
  const now = Date.now();
  let entry = rateBuckets.get(bucketKey);
  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + windowMs };
    rateBuckets.set(bucketKey, entry);
  }
  entry.count += 1;
}
function clearRateLimit(bucketKey) {
  rateBuckets.delete(bucketKey);
}
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of rateBuckets.entries()) {
    if (now > v.resetAt) rateBuckets.delete(k);
  }
}, 5 * 60 * 1000).unref();

// Tokens y cookies HttpOnly
function signToken(email, provider, sessionVersion) {
  const payload = {
    email: email.toLowerCase(),
    provider: provider || "email",
    ver: Number(sessionVersion || 1),
    exp: Date.now() + TOKEN_TTL_MS
  };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== "string") return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(body).digest("base64url");
  if (!timingSafeEqualStr(sig, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!payload || !payload.email || typeof payload.exp !== "number") return null;
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const out = {};
  const header = String(req.headers.cookie || "");
  header.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx <= 0) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  });
  return out;
}

function buildSessionCookie(req, token) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.floor(TOKEN_TTL_MS / 1000)}`
  ];
  if (isHttpsRequest(req)) parts.push("Secure");
  return parts.join("; ");
}

function buildClearSessionCookie(req) {
  const parts = [`${COOKIE_NAME}=`, "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=0"];
  if (isHttpsRequest(req)) parts.push("Secure");
  return parts.join("; ");
}

function getSecurityHeaders(req, isHtml = false) {
  const headers = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
  };
  if (isHttpsRequest(req)) {
    headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
  }
  if (isHtml) {
    headers["Content-Security-Policy"] = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://accounts.google.com https://connect.facebook.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: https://lh3.googleusercontent.com https://*.googleusercontent.com https://www.facebook.com",
      "connect-src 'self' https://accounts.google.com https://oauth2.googleapis.com https://www.facebook.com https://connect.facebook.net",
      "frame-src https://accounts.google.com",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'"
    ].join("; ");
  }
  return headers;
}

function sendJson(req, res, status, data, extraHeaders) {
  const body = JSON.stringify(data);
  res.writeHead(
    status,
    Object.assign(
      {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store"
      },
      getSecurityHeaders(req, false),
      extraHeaders || {}
    )
  );
  res.end(body);
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        req.destroy();
        reject(new Error("BODY_TOO_LARGE"));
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", () => reject(new Error("READ_ERROR")));
  });
}

async function readJsonBody(req) {
  const raw = await readRawBody(req);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("INVALID_JSON");
  }
}

function getProgressPath(email) {
  const digest = crypto.createHash("sha256").update(email.toLowerCase()).digest("hex");
  return path.join(PROGRESS_DIR, `${digest}.json`);
}

function safeUserDto(u) {
  return {
    email: u.email,
    name: u.name || u.email.split("@")[0],
    picture: u.picture || "",
    accessCode: u.accessCode || "",
    licenseId: u.licenseId || "",
    provider: u.provider || "email",
    status: u.status || "active",
    verified: true
  };
}

// Verificación externa Whop API
async function verifyWhopKey(code) {
  if (!WHOP_API_KEY || !code) return false;
  try {
    const res = await fetch(
      `https://api.whop.com/api/v5/company/memberships?valid=true&license_key=${encodeURIComponent(code)}`,
      { headers: { Authorization: `Bearer ${WHOP_API_KEY}` } }
    );
    if (!res.ok) return false;
    const data = await res.json();
    return Array.isArray(data.data) && data.data.length > 0;
  } catch {
    return false;
  }
}

async function verifyGoogleIdToken(idToken) {
  if (!idToken) return null;
  try {
    const res = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    if (!res.ok) return null;
    const info = await res.json();
    if (!info || !info.email || String(info.email_verified) !== "true") return null;
    if (GOOGLE_CLIENT_ID && info.aud !== GOOGLE_CLIENT_ID) return null;
    return {
      email: String(info.email).trim().toLowerCase(),
      name: String(info.name || info.given_name || info.email.split("@")[0]).trim(),
      picture: info.picture ? String(info.picture) : "",
      sub: info.sub ? String(info.sub) : ""
    };
  } catch {
    return null;
  }
}

// Validación centralizada de licencia (por correo pre-autorizado o por código)
function findActiveEmailLicense(licenses, email) {
  const normalized = email.toLowerCase();
  for (const [key, lic] of Object.entries(licenses)) {
    if (!lic || lic.status !== "active") continue;
    if (String(lic.buyerEmail || "").toLowerCase() === normalized) {
      if (!lic.claimedBy || String(lic.claimedBy).toLowerCase() === normalized) {
        return { key, lic };
      }
    }
  }
  return null;
}

async function evaluateLicenseForUser(email, rawCode, licenses) {
  const code = String(rawCode || "").trim().toUpperCase();
  const normalized = email.toLowerCase();

  // 1. Si ya hay una licencia activa asignada a su correo (webhook o /admin)
  if (!code) {
    const byEmail = findActiveEmailLicense(licenses, normalized);
    if (byEmail) {
      return {
        ok: true,
        licenseId: byEmail.key,
        accessCode: byEmail.lic.code || byEmail.key,
        singleUse: Boolean(byEmail.lic.singleUse),
        licenseKeyToClaim: byEmail.key
      };
    }
    return { ok: false, error: "Ingresa tu código de compra (o usa el mismo correo con el que compraste)." };
  }

  // 2. Revisar si el código coincide con una licencia en licenses.json
  const lic = licenses[code];
  if (lic) {
    if (lic.status !== "active") {
      return { ok: false, error: "Esta licencia fue revocada o ya no está activa." };
    }
    if (lic.buyerEmail && String(lic.buyerEmail).toLowerCase() !== normalized) {
      return { ok: false, error: "Esta licencia está vinculada a otro correo electrónico." };
    }
    if (lic.singleUse && lic.claimedBy && String(lic.claimedBy).toLowerCase() !== normalized) {
      return { ok: false, error: "Este código único ya fue utilizado por otra cuenta." };
    }
    return {
      ok: true,
      licenseId: code,
      accessCode: code,
      singleUse: Boolean(lic.singleUse),
      licenseKeyToClaim: code
    };
  }

  // 3. Revisar si el usuario también tiene licencia activa por correo aunque haya escrito otro código
  const byEmailFallback = findActiveEmailLicense(licenses, normalized);
  if (byEmailFallback && String(byEmailFallback.lic.code || "").toUpperCase() === code) {
    return {
      ok: true,
      licenseId: byEmailFallback.key,
      accessCode: code,
      singleUse: Boolean(byEmailFallback.lic.singleUse),
      licenseKeyToClaim: byEmailFallback.key
    };
  }

  // 4. Códigos globales configurados en ACCESS_CODES (si se definieron)
  if (ACCESS_CODES.includes(code)) {
    return { ok: true, licenseId: "", accessCode: code, singleUse: false, licenseKeyToClaim: "" };
  }

  // 5. Verificación directa contra Whop API
  if (await verifyWhopKey(code)) {
    return { ok: true, licenseId: code, accessCode: code, singleUse: true, licenseKeyToClaim: "" };
  }

  return { ok: false, error: "El código de compra no es válido o no está activo." };
}

function getAuthenticatedSession(req) {
  const header = String(req.headers.authorization || "");
  let rawToken = "";
  if (header.startsWith("Bearer ")) rawToken = header.slice(7).trim();
  if (!rawToken) {
    const cookies = parseCookies(req);
    rawToken = cookies[COOKIE_NAME] || "";
  }
  const payload = verifyToken(rawToken);
  if (!payload) return { ok: false, status: 401, error: "Sesión no autorizada o expirada." };

  const users = readUsers();
  const user = users[payload.email];
  if (!user) return { ok: false, status: 401, error: "Cuenta no encontrada." };

  if (user.status === "revoked") {
    return { ok: false, status: 403, revoked: true, error: "Tu acceso fue revocado o reembolsado. Contacta a soporte." };
  }

  if (user.licenseId) {
    const licenses = readLicenses();
    const lic = licenses[user.licenseId];
    if (lic && lic.status === "revoked") {
      return { ok: false, status: 403, revoked: true, error: "Tu licencia fue revocada. Contacta a soporte." };
    }
  }

  const currentVer = Number(user.sessionVersion || 1);
  if (Number(payload.ver || 1) !== currentVer) {
    return { ok: false, status: 401, error: "Tu sesión expiró por un cambio de seguridad. Inicia sesión de nuevo." };
  }

  return { ok: true, payload, user };
}

function upsertPurchaseLicense({ email, name, source, orderId, code }) {
  const normalized = String(email || "").trim().toLowerCase();
  const hasEmail = Boolean(normalized && normalized.includes("@"));
  const cleanCode = code ? String(code).trim().toUpperCase() : "";
  if (!hasEmail && !cleanCode) return null;

  const licenses = readLicenses();
  const users = readUsers();

  const existing = hasEmail ? findActiveEmailLicense(licenses, normalized) : null;
  let licCode = existing ? existing.key : (cleanCode || generateLicenseCode());
  while (!existing && !cleanCode && licenses[licCode]) licCode = generateLicenseCode();

  const prev = licenses[licCode] || {};
  licenses[licCode] = Object.assign(
    {
      code: licCode,
      buyerEmail: hasEmail ? normalized : String(prev.buyerEmail || ""),
      buyerName: name || prev.buyerName || "",
      singleUse: true,
      source: source || prev.source || "webhook",
      orderId: orderId || prev.orderId || "",
      createdAt: prev.createdAt || new Date().toISOString()
    },
    prev,
    {
      buyerEmail: hasEmail ? normalized : String(prev.buyerEmail || ""),
      buyerName: name || prev.buyerName || "",
      source: source || prev.source || "webhook",
      orderId: orderId || prev.orderId || "",
      status: "active",
      revokedAt: null,
      updatedAt: new Date().toISOString()
    }
  );
  writeLicenses(licenses);

  if (hasEmail && users[normalized]) {
    users[normalized].status = "active";
    users[normalized].licenseId = licCode;
    users[normalized].accessCode = licCode;
    writeUsers(users);
  }
  return licCode;
}

function revokeByEmailOrCode({ email, code, orderId, reason }) {
  const licenses = readLicenses();
  const users = readUsers();
  const normEmail = email ? String(email).trim().toLowerCase() : "";
  const normCode = code ? String(code).trim().toUpperCase() : "";
  let affected = 0;
  const now = new Date().toISOString();

  for (const [key, lic] of Object.entries(licenses)) {
    const matchCode = normCode && key === normCode;
    const matchEmail = normEmail && String(lic.buyerEmail || "").toLowerCase() === normEmail;
    const matchClaim = normEmail && String(lic.claimedBy || "").toLowerCase() === normEmail;
    const matchOrder = orderId && lic.orderId && String(lic.orderId) === String(orderId);
    if (matchCode || matchEmail || matchClaim || matchOrder) {
      lic.status = "revoked";
      lic.revokedAt = now;
      lic.revokeReason = reason || "refund_or_admin";
      affected += 1;
      const targetEmail = String(lic.claimedBy || lic.buyerEmail || "").toLowerCase();
      if (targetEmail && users[targetEmail]) {
        users[targetEmail].status = "revoked";
        users[targetEmail].sessionVersion = Number(users[targetEmail].sessionVersion || 1) + 1;
      }
    }
  }

  if (normEmail && users[normEmail]) {
    users[normEmail].status = "revoked";
    users[normEmail].sessionVersion = Number(users[normEmail].sessionVersion || 1) + 1;
    affected += 1;
  }

  writeLicenses(licenses);
  writeUsers(users);
  return affected;
}

// =========================================================
// HANDLERS: AUTENTICACIÓN
// =========================================================
async function handleAuth(req, res) {
  const ip = getClientIp(req);
  const ipLimit = checkRateLimit(`auth:ip:${ip}`, 15);
  if (!ipLimit.allowed) {
    auditLog("auth_rate_limited", { ip });
    return sendJson(
      req,
      res,
      429,
      { ok: false, error: "Demasiados intentos. Espera unos minutos e intenta de nuevo." },
      { "Retry-After": String(ipLimit.retryAfter) }
    );
  }
  hitRateLimit(`auth:ip:${ip}`);

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(req, res, err.message === "BODY_TOO_LARGE" ? 413 : 400, {
      ok: false,
      error: err.message === "BODY_TOO_LARGE" ? "Solicitud demasiado grande." : "Solicitud JSON inválida."
    });
  }

  const action = String(body.action || "").trim();
  const code = String(body.code || "").trim().toUpperCase();

  // GOOGLE OAUTH
  if (action === "google") {
    const credential = String(body.credential || "").trim();
    const gUser = await verifyGoogleIdToken(credential);
    if (!gUser) {
      auditLog("google_invalid_token", { ip });
      return sendJson(req, res, 401, { ok: false, error: "No pudimos verificar el token de Google." });
    }

    return runSerialized(async () => {
      const users = readUsers();
      const licenses = readLicenses();
      const existing = users[gUser.email];

      if (existing) {
        if (existing.status === "revoked") {
          auditLog("google_revoked_blocked", { email: gUser.email, ip });
          return sendJson(req, res, 403, { ok: false, error: "Tu acceso fue revocado o reembolsado. Contacta a soporte." });
        }
        existing.provider = "google";
        existing.picture = gUser.picture || existing.picture || "";
        existing.googleSub = gUser.sub || existing.googleSub || "";
        existing.lastLoginAt = new Date().toISOString();
        users[gUser.email] = existing;
        writeUsers(users);
        const token = signToken(existing.email, "google", existing.sessionVersion || 1);
        auditLog("login_google", { email: gUser.email, ip });
        return sendJson(
          req,
          res,
          200,
          { ok: true, user: safeUserDto(existing), token },
          { "Set-Cookie": buildSessionCookie(req, token) }
        );
      }

      let licResult = { ok: true, licenseId: "", accessCode: "GOOGLE", singleUse: false, licenseKeyToClaim: "" };
      if (REQUIRE_CODE_FOR_GOOGLE) {
        licResult = await evaluateLicenseForUser(gUser.email, code, licenses);
        if (!licResult.ok) {
          return sendJson(req, res, code ? 403 : 200, {
            ok: false,
            needsCode: true,
            user: { email: gUser.email, name: gUser.name, picture: gUser.picture },
            error: code ? licResult.error : "Ingresa tu código de compra para activar tu cuenta con Google."
          });
        }
      }

      const newUser = {
        email: gUser.email,
        name: gUser.name,
        picture: gUser.picture,
        provider: "google",
        googleSub: gUser.sub,
        licenseId: licResult.licenseId,
        accessCode: licResult.accessCode,
        singleUseLicense: Boolean(licResult.singleUse),
        status: "active",
        sessionVersion: 1,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      };
      if (licResult.licenseKeyToClaim && licenses[licResult.licenseKeyToClaim]) {
        licenses[licResult.licenseKeyToClaim].claimedBy = gUser.email;
        licenses[licResult.licenseKeyToClaim].claimedAt = new Date().toISOString();
        writeLicenses(licenses);
      }
      users[gUser.email] = newUser;
      writeUsers(users);
      const token = signToken(newUser.email, "google", 1);
      auditLog("register_google", { email: newUser.email, licenseId: newUser.licenseId, ip });
      return sendJson(
        req,
        res,
        200,
        { ok: true, user: safeUserDto(newUser), token },
        { "Set-Cookie": buildSessionCookie(req, token) }
      );
    });
  }

  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const name = String(body.name || "").trim();

  if (!email || !email.includes("@")) {
    return sendJson(req, res, 400, { ok: false, error: "Ingresa un correo válido." });
  }

  // REGISTRO
  if (action === "register") {
    if (password.length < 6) {
      return sendJson(req, res, 400, { ok: false, error: "La contraseña debe tener al menos 6 caracteres." });
    }
    return runSerialized(async () => {
      const users = readUsers();
      if (users[email]) {
        return sendJson(req, res, 409, { ok: false, error: "Este correo ya tiene una cuenta registrada." });
      }
      const licenses = readLicenses();
      const licResult = await evaluateLicenseForUser(email, code, licenses);
      if (!licResult.ok) {
        auditLog("register_rejected", { email, ip, reason: licResult.error });
        return sendJson(req, res, 403, { ok: false, error: licResult.error });
      }

      const newUser = {
        email,
        name: name || email.split("@")[0],
        passwordHash: hashPassword(password),
        provider: "email",
        picture: "",
        licenseId: licResult.licenseId,
        accessCode: licResult.accessCode,
        singleUseLicense: Boolean(licResult.singleUse),
        status: "active",
        sessionVersion: 1,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      };
      if (licResult.licenseKeyToClaim && licenses[licResult.licenseKeyToClaim]) {
        licenses[licResult.licenseKeyToClaim].claimedBy = email;
        licenses[licResult.licenseKeyToClaim].claimedAt = new Date().toISOString();
        writeLicenses(licenses);
      }
      users[email] = newUser;
      writeUsers(users);
      const token = signToken(email, "email", 1);
      auditLog("register_email", { email, licenseId: newUser.licenseId, ip });
      return sendJson(
        req,
        res,
        200,
        { ok: true, user: safeUserDto(newUser), token },
        { "Set-Cookie": buildSessionCookie(req, token) }
      );
    });
  }

  // LOGIN
  if (action === "login") {
    const emailLimit = checkRateLimit(`login:email:${email}`, 6);
    if (!emailLimit.allowed) {
      auditLog("login_email_rate_limited", { email, ip });
      return sendJson(
        req,
        res,
        429,
        { ok: false, error: "Demasiados intentos fallidos para esta cuenta. Espera 15 minutos." },
        { "Retry-After": String(emailLimit.retryAfter) }
      );
    }

    const users = readUsers();
    const record = users[email];
    if (!record) {
      hitRateLimit(`login:email:${email}`);
      auditLog("login_failed_unknown", { email, ip });
      return sendJson(req, res, 404, { ok: false, error: "No encontramos una cuenta con ese correo." });
    }
    if (record.status === "revoked") {
      auditLog("login_revoked_blocked", { email, ip });
      return sendJson(req, res, 403, { ok: false, error: "Tu acceso fue revocado o reembolsado. Contacta a soporte." });
    }
    if (!record.passwordHash) {
      return sendJson(req, res, 401, {
        ok: false,
        error: "Esta cuenta fue creada con Google. Pulsa «Continuar con Google» para entrar."
      });
    }
    if (!verifyPassword(password, record.passwordHash)) {
      hitRateLimit(`login:email:${email}`);
      auditLog("login_failed_password", { email, ip });
      return sendJson(req, res, 401, { ok: false, error: "Contraseña incorrecta." });
    }

    clearRateLimit(`login:email:${email}`);
    return runSerialized(() => {
      const latest = readUsers();
      latest[email].lastLoginAt = new Date().toISOString();
      writeUsers(latest);
      const token = signToken(email, latest[email].provider || "email", latest[email].sessionVersion || 1);
      auditLog("login_email", { email, ip });
      return sendJson(
        req,
        res,
        200,
        { ok: true, user: safeUserDto(latest[email]), token },
        { "Set-Cookie": buildSessionCookie(req, token) }
      );
    });
  }

  // RESET DE CONTRASEÑA ENDURECIDO (solo token único de 15 min o licencia exclusiva del usuario)
  if (action === "reset") {
    if (password.length < 6) {
      return sendJson(req, res, 400, { ok: false, error: "La nueva contraseña debe tener al menos 6 caracteres." });
    }
    return runSerialized(() => {
      const users = readUsers();
      const record = users[email];
      if (!record) {
        return sendJson(req, res, 404, { ok: false, error: "No encontramos una cuenta con ese correo." });
      }
      const tokens = readResetTokens();
      const tk = tokens[email];
      const matchesResetToken =
        tk &&
        !tk.used &&
        Date.now() <= Number(tk.expiresAt || 0) &&
        timingSafeEqualStr(String(tk.code || "").toUpperCase(), code);

      const licenses = readLicenses();
      const ownLic = record.licenseId ? licenses[record.licenseId] : null;
      const matchesUniqueLicense =
        ownLic &&
        ownLic.singleUse &&
        ownLic.status === "active" &&
        String(ownLic.claimedBy || ownLic.buyerEmail || "").toLowerCase() === email &&
        timingSafeEqualStr(String(record.licenseId).toUpperCase(), code);

      if (!matchesResetToken && !matchesUniqueLicense) {
        auditLog("reset_rejected", { email, ip });
        return sendJson(req, res, 403, {
          ok: false,
          error: "Código inválido o expirado. Usa tu código único de licencia o solicita un código temporal de recuperación a soporte."
        });
      }

      if (matchesResetToken) {
        tk.used = true;
        tk.usedAt = new Date().toISOString();
        tokens[email] = tk;
        writeResetTokens(tokens);
      }

      record.passwordHash = hashPassword(password);
      record.sessionVersion = Number(record.sessionVersion || 1) + 1;
      users[email] = record;
      writeUsers(users);
      auditLog("reset_success", { email, ip, via: matchesResetToken ? "reset_token" : "unique_license" });
      return sendJson(
        req,
        res,
        200,
        { ok: true, message: "Contraseña actualizada. Por seguridad, inicia sesión con tu nueva clave." },
        { "Set-Cookie": buildClearSessionCookie(req) }
      );
    });
  }

  return sendJson(req, res, 400, { ok: false, error: "Acción no reconocida." });
}

// =========================================================
// HANDLERS: WEBHOOKS DE PAGO (HOTMART, WHOP, STRIPE)
// =========================================================
async function handleHotmartWebhook(req, res) {
  if (!HOTMART_HOTTOK) {
    return sendJson(req, res, 503, { ok: false, error: "HOTMART_HOTTOK no está configurado." });
  }
  const hottok = String(req.headers["x-hotmart-hottok"] || "").trim();
  if (!hottok || !timingSafeEqualStr(hottok, HOTMART_HOTTOK)) {
    auditLog("webhook_hotmart_unauthorized", { ip: getClientIp(req) });
    return sendJson(req, res, 401, { ok: false, error: "Hottok inválido." });
  }
  let body;
  try { body = await readJsonBody(req); } catch { return sendJson(req, res, 400, { ok: false, error: "JSON inválido." }); }

  const event = String(body.event || "").toUpperCase();
  const data = body.data || {};
  const buyer = data.buyer || {};
  const purchase = data.purchase || {};
  const email = String(buyer.email || body.email || "").trim().toLowerCase();
  const name = String(buyer.name || "").trim();
  const orderId = String(purchase.transaction || body.id || "").trim();

  return runSerialized(() => {
    if (event === "PURCHASE_APPROVED" || event === "PURCHASE_COMPLETE") {
      const code = upsertPurchaseLicense({ email, name, source: "hotmart", orderId });
      auditLog("webhook_hotmart_approved", { email, orderId, license: code });
      return sendJson(req, res, 200, { ok: true, status: "activated", license: code });
    }
    if (event === "PURCHASE_REFUNDED" || event === "PURCHASE_CHARGEBACK" || event === "PURCHASE_CANCELED") {
      const affected = revokeByEmailOrCode({ email, orderId, reason: event.toLowerCase() });
      auditLog("webhook_hotmart_revoked", { email, orderId, event, affected });
      return sendJson(req, res, 200, { ok: true, status: "revoked", affected });
    }
    return sendJson(req, res, 200, { ok: true, ignored: event });
  });
}

function verifyWhopSignature(rawBody, headers, secret) {
  if (!secret) return false;
  const webhookId = String(headers["webhook-id"] || "").trim();
  const webhookTimestamp = String(headers["webhook-timestamp"] || "").trim();
  const stdSig = String(headers["webhook-signature"] || "").trim();
  const legacySig = String(headers["whop-signature"] || "").trim();

  // Standard Webhooks path (triggered if either webhook-id or webhook-timestamp is present;
  // never downgrades to legacy raw-body check so replay protection cannot be bypassed).
  if (webhookId || webhookTimestamp) {
    if (!webhookId || !webhookTimestamp || !stdSig) return false;
    const ts = Number(webhookTimestamp);
    if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > 300) return false;
    const signedContent = `${webhookId}.${webhookTimestamp}.${rawBody}`;
    // Whop ws_... secrets use raw UTF-8 string bytes directly (do NOT base64-decode ws_).
    const expectedRawB64 = crypto.createHmac("sha256", secret).update(signedContent).digest("base64");
    const expectedDecodedB64 = secret.startsWith("whsec_")
      ? crypto.createHmac("sha256", Buffer.from(secret.slice(6), "base64")).update(signedContent).digest("base64")
      : "";

    const tokens = stdSig.split(/\s+/).filter(Boolean);
    return tokens.some((tok) => {
      if (/^v\d+[,=]/.test(tok) && !/^v1[,=]/.test(tok)) return false;
      const candidate = tok.replace(/^v1[,=]/, "").trim();
      if (!candidate) return false;
      if (timingSafeEqualStr(candidate, expectedRawB64)) return true;
      if (expectedDecodedB64 && timingSafeEqualStr(candidate, expectedDecodedB64)) return true;
      return false;
    });
  }

  // Legacy fallback path (only when neither webhook-id nor webhook-timestamp is present).
  const sigHeader = legacySig || stdSig;
  if (!sigHeader) return false;
  const expectedHex = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const expectedB64 = crypto.createHmac("sha256", secret).update(rawBody).digest("base64");
  const tokens = sigHeader.split(/\s+/).filter(Boolean);
  return tokens.some((tok) => {
    if (/^v\d+[,=]/.test(tok) && !/^v1[,=]/.test(tok)) return false;
    const candidate = tok.replace(/^v1[,=]/, "").trim();
    if (!candidate) return false;
    return timingSafeEqualStr(candidate, expectedHex) || timingSafeEqualStr(candidate, expectedB64);
  });
}

async function handleWhopWebhook(req, res) {
  if (!WHOP_WEBHOOK_SECRET) {
    return sendJson(req, res, 503, { ok: false, error: "WHOP_WEBHOOK_SECRET no está configurado." });
  }
  let raw;
  try { raw = await readRawBody(req); } catch { return sendJson(req, res, 400, { ok: false, error: "Error leyendo cuerpo." }); }
  if (!verifyWhopSignature(raw, req.headers, WHOP_WEBHOOK_SECRET)) {
    auditLog("webhook_whop_unauthorized", { ip: getClientIp(req) });
    return sendJson(req, res, 401, { ok: false, error: "Firma Whop inválida." });
  }

  let body;
  try { body = JSON.parse(raw); } catch { return sendJson(req, res, 400, { ok: false, error: "JSON inválido." }); }

  const event = String(body.type || body.action || body.event || "").trim().toLowerCase();
  const data = body.data || {};
  const productId = String(
    data.product_id || (data.product && data.product.id) || (data.membership && data.membership.product_id) || ""
  ).trim();
  if (WHOP_PRODUCT_ID && productId && productId !== WHOP_PRODUCT_ID) {
    auditLog("webhook_whop_ignored_product", { event, productId });
    return sendJson(req, res, 200, { ok: true, ignored: "other_product", productId });
  }

  const email = String(
    data.email ||
      (data.user && data.user.email) ||
      (data.member && data.member.email) ||
      (data.membership && data.membership.user && data.membership.user.email) ||
      (data.customer && data.customer.email) ||
      ""
  )
    .trim()
    .toLowerCase();
  const name = String(
    (data.user && (data.user.name || data.user.username)) ||
      (data.member && data.member.name) ||
      data.name ||
      ""
  ).trim();
  const code = String(data.license_key || (data.membership && data.membership.license_key) || "").trim().toUpperCase();
  const orderId = String((data.membership && data.membership.id) || data.membership_id || data.id || body.id || "").trim();

  return runSerialized(() => {
    if (
      event === "payment.succeeded" ||
      event === "payment_succeeded" ||
      event === "membership.activated" ||
      event === "membership.went_valid" ||
      event === "membership_went_valid"
    ) {
      const lic = upsertPurchaseLicense({ email, name, source: "whop", orderId, code: code || undefined });
      if (!lic) {
        auditLog("webhook_whop_missing_email", { event, orderId });
        return sendJson(req, res, 200, { ok: true, warning: "missing_email" });
      }
      auditLog("webhook_whop_approved", { email: email || null, orderId, license: lic, event });
      return sendJson(req, res, 200, { ok: true, status: "activated", license: lic });
    }
    if (event.includes("canceled") && data.valid === true) {
      auditLog("webhook_whop_cancel_scheduled", { email: email || null, orderId, event });
      return sendJson(req, res, 200, { ok: true, ignored: "cancel_scheduled_still_valid" });
    }
    if (
      event === "membership.deactivated" ||
      event === "membership.went_invalid" ||
      event === "membership_went_invalid" ||
      event === "payment.refunded" ||
      event === "payment_refunded" ||
      event === "refund.created" ||
      event === "dispute.created" ||
      event.includes("went_invalid") ||
      event.includes("deactivated") ||
      event.includes("refunded") ||
      event.includes("canceled")
    ) {
      const affected = revokeByEmailOrCode({ email, code, orderId, reason: event });
      auditLog("webhook_whop_revoked", { email: email || null, orderId, event, affected });
      return sendJson(req, res, 200, { ok: true, status: "revoked", affected });
    }
    return sendJson(req, res, 200, { ok: true, ignored: event });
  });
}

function verifyStripeSignature(rawBody, sigHeader, secret) {
  if (!sigHeader || !secret) return false;
  const parts = {};
  sigHeader.split(",").forEach((kv) => {
    const idx = kv.indexOf("=");
    if (idx > 0) parts[kv.slice(0, idx).trim()] = kv.slice(idx + 1).trim();
  });
  if (!parts.t || !parts.v1) return false;
  const ts = Number(parts.t);
  if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > 300) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${parts.t}.${rawBody}`).digest("hex");
  return timingSafeEqualStr(expected, parts.v1);
}

async function handleStripeWebhook(req, res) {
  if (!STRIPE_WEBHOOK_SECRET) {
    return sendJson(req, res, 503, { ok: false, error: "STRIPE_WEBHOOK_SECRET no está configurado." });
  }
  let raw;
  try { raw = await readRawBody(req); } catch { return sendJson(req, res, 400, { ok: false, error: "Error leyendo cuerpo." }); }
  if (!verifyStripeSignature(raw, String(req.headers["stripe-signature"] || ""), STRIPE_WEBHOOK_SECRET)) {
    auditLog("webhook_stripe_unauthorized", { ip: getClientIp(req) });
    return sendJson(req, res, 401, { ok: false, error: "Firma Stripe inválida." });
  }

  let body;
  try { body = JSON.parse(raw); } catch { return sendJson(req, res, 400, { ok: false, error: "JSON inválido." }); }

  const event = String(body.type || "").toLowerCase();
  const obj = (body.data && body.data.object) || {};
  const email = String(
    obj.customer_email ||
      (obj.customer_details && obj.customer_details.email) ||
      (obj.billing_details && obj.billing_details.email) ||
      ""
  )
    .trim()
    .toLowerCase();
  const name = String((obj.customer_details && obj.customer_details.name) || "").trim();
  const orderId = String(obj.payment_intent || obj.id || "").trim();

  return runSerialized(() => {
    if (event === "checkout.session.completed" || event === "invoice.paid") {
      const lic = upsertPurchaseLicense({ email, name, source: "stripe", orderId });
      auditLog("webhook_stripe_approved", { email, orderId, license: lic });
      return sendJson(req, res, 200, { ok: true, status: "activated", license: lic });
    }
    if (event === "charge.refunded" || event === "customer.subscription.deleted") {
      const affected = revokeByEmailOrCode({ email, orderId, reason: event });
      auditLog("webhook_stripe_revoked", { email, orderId, event, affected });
      return sendJson(req, res, 200, { ok: true, status: "revoked", affected });
    }
    return sendJson(req, res, 200, { ok: true, ignored: event });
  });
}

// =========================================================
// HANDLERS: API DE ADMINISTRACIÓN (/api/admin/*)
// =========================================================
function requireAdmin(req, res) {
  const ip = getClientIp(req);
  if (!ADMIN_KEY) {
    sendJson(req, res, 503, { ok: false, error: "ADMIN_KEY no está configurada en las variables de entorno del servidor." });
    return false;
  }
  const lim = checkRateLimit(`admin:ip:${ip}`, 10);
  if (!lim.allowed) {
    sendJson(req, res, 429, { ok: false, error: "Demasiados intentos fallidos. Espera 15 minutos." }, { "Retry-After": String(lim.retryAfter) });
    return false;
  }
  const provided = String(req.headers["x-admin-key"] || "").trim();
  if (!provided || !timingSafeEqualStr(provided, ADMIN_KEY)) {
    hitRateLimit(`admin:ip:${ip}`);
    auditLog("admin_auth_failed", { ip });
    sendJson(req, res, 401, { ok: false, error: "Clave de administrador inválida." });
    return false;
  }
  clearRateLimit(`admin:ip:${ip}`);
  return true;
}

async function handleAdmin(req, res, pathname) {
  if (!requireAdmin(req, res)) return;

  if (pathname === "/api/admin/overview" && req.method === "GET") {
    const users = readUsers();
    const licenses = readLicenses();
    const userList = Object.values(users).map((u) => ({
      email: u.email,
      name: u.name,
      provider: u.provider || "email",
      status: u.status || "active",
      licenseId: u.licenseId || u.accessCode || "",
      createdAt: u.createdAt || "",
      lastLoginAt: u.lastLoginAt || ""
    }));
    const licenseList = Object.values(licenses).sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    return sendJson(req, res, 200, {
      ok: true,
      stats: {
        usersTotal: userList.length,
        usersActive: userList.filter((u) => u.status === "active").length,
        usersRevoked: userList.filter((u) => u.status === "revoked").length,
        licensesTotal: licenseList.length,
        licensesActive: licenseList.filter((l) => l.status === "active").length,
        licensesRevoked: licenseList.filter((l) => l.status === "revoked").length
      },
      integrations: {
        googleOAuth: Boolean(GOOGLE_CLIENT_ID),
        metaPixel: Boolean(META_PIXEL_ID),
        hotmartWebhook: Boolean(HOTMART_HOTTOK),
        whopWebhook: Boolean(WHOP_WEBHOOK_SECRET),
        stripeWebhook: Boolean(STRIPE_WEBHOOK_SECRET),
        demoEnabled: ALLOW_DEMO_ACCESS,
        requireCodeForGoogle: REQUIRE_CODE_FOR_GOOGLE
      },
      users: userList,
      licenses: licenseList,
      audit: readRecentAudit(30)
    });
  }

  if (pathname === "/api/admin/licenses" && req.method === "POST") {
    let body;
    try { body = await readJsonBody(req); } catch { return sendJson(req, res, 400, { ok: false, error: "JSON inválido." }); }
    const buyerEmail = String(body.email || "").trim().toLowerCase();
    const buyerName = String(body.name || "").trim();
    const customCode = String(body.code || "").trim().toUpperCase();
    const singleUse = body.singleUse !== false;

    return runSerialized(() => {
      const licenses = readLicenses();
      let code = customCode || generateLicenseCode();
      if (licenses[code]) {
        return sendJson(req, res, 409, { ok: false, error: "Ese código de licencia ya existe." });
      }
      const lic = {
        code,
        buyerEmail,
        buyerName,
        singleUse,
        status: "active",
        source: "admin",
        orderId: "",
        claimedBy: "",
        createdAt: new Date().toISOString()
      };
      licenses[code] = lic;
      writeLicenses(licenses);
      auditLog("admin_create_license", { code, buyerEmail: buyerEmail || null });
      return sendJson(req, res, 200, { ok: true, license: lic });
    });
  }

  if (pathname === "/api/admin/revoke" && req.method === "POST") {
    let body;
    try { body = await readJsonBody(req); } catch { return sendJson(req, res, 400, { ok: false, error: "JSON inválido." }); }
    const action = String(body.action || "revoke").toLowerCase();
    const email = String(body.email || "").trim().toLowerCase();
    const code = String(body.code || "").trim().toUpperCase();

    return runSerialized(() => {
      if (action === "reactivate") {
        const licenses = readLicenses();
        const users = readUsers();
        let affected = 0;
        if (code && licenses[code]) {
          licenses[code].status = "active";
          licenses[code].revokedAt = null;
          affected += 1;
          const target = String(licenses[code].claimedBy || licenses[code].buyerEmail || "").toLowerCase();
          if (target && users[target]) { users[target].status = "active"; affected += 1; }
        }
        if (email && users[email]) {
          users[email].status = "active";
          if (users[email].licenseId && licenses[users[email].licenseId]) {
            licenses[users[email].licenseId].status = "active";
          }
          affected += 1;
        }
        writeLicenses(licenses);
        writeUsers(users);
        auditLog("admin_reactivate", { email: email || null, code: code || null, affected });
        return sendJson(req, res, 200, { ok: true, affected });
      }

      const affected = revokeByEmailOrCode({ email, code, reason: "admin_manual" });
      auditLog("admin_revoke", { email: email || null, code: code || null, affected });
      return sendJson(req, res, 200, { ok: true, affected });
    });
  }

  if (pathname === "/api/admin/reset-token" && req.method === "POST") {
    let body;
    try { body = await readJsonBody(req); } catch { return sendJson(req, res, 400, { ok: false, error: "JSON inválido." }); }
    const email = String(body.email || "").trim().toLowerCase();
    if (!email || !email.includes("@")) return sendJson(req, res, 400, { ok: false, error: "Correo inválido." });

    return runSerialized(() => {
      const users = readUsers();
      if (!users[email]) return sendJson(req, res, 404, { ok: false, error: "No existe un usuario con ese correo." });
      const tokens = readResetTokens();
      const resetCode = generateResetCode();
      const expiresAt = Date.now() + RESET_TTL_MS;
      tokens[email] = { code: resetCode, expiresAt, used: false, createdAt: new Date().toISOString() };
      writeResetTokens(tokens);
      auditLog("admin_reset_token_created", { email });
      return sendJson(req, res, 200, {
        ok: true,
        email,
        resetCode,
        expiresAt: new Date(expiresAt).toISOString(),
        validMinutes: 15
      });
    });
  }

  return sendJson(req, res, 404, { ok: false, error: "Ruta admin no encontrada." });
}

// =========================================================
// HANDLERS: PROGRESO Y SESIÓN ACTIVA
// =========================================================
async function handleProgress(req, res) {
  const auth = getAuthenticatedSession(req);
  if (!auth.ok) {
    return sendJson(req, res, auth.status, {
      ok: false,
      revoked: Boolean(auth.revoked),
      error: auth.error
    });
  }

  const filePath = getProgressPath(auth.payload.email);

  if (req.method === "GET") {
    try {
      if (!fs.existsSync(filePath)) return sendJson(req, res, 200, { ok: true, data: null });
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return sendJson(req, res, 200, { ok: true, data });
    } catch {
      return sendJson(req, res, 500, { ok: false, error: "No se pudo leer el progreso." });
    }
  }

  if (req.method === "PUT") {
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(req, res, err.message === "BODY_TOO_LARGE" ? 413 : 400, {
        ok: false,
        error: err.message === "BODY_TOO_LARGE" ? "Datos demasiado grandes." : "JSON inválido."
      });
    }
    if (!body || typeof body.data !== "object" || body.data === null) {
      return sendJson(req, res, 400, { ok: false, error: "Falta el objeto data." });
    }
    try {
      const payload = Object.assign({}, body.data, { updatedAt: new Date().toISOString() });
      atomicWriteFile(filePath, JSON.stringify(payload));
      return sendJson(req, res, 200, { ok: true, updatedAt: payload.updatedAt });
    } catch {
      return sendJson(req, res, 500, { ok: false, error: "No se pudo guardar el progreso." });
    }
  }

  return sendJson(req, res, 405, { ok: false, error: "Método no permitido." });
}

// =========================================================
// SERVIDOR DE ARCHIVOS ESTÁTICOS SEGURO
// =========================================================
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};

const ALLOWED_STATIC_ROOTS = new Set([
  "index.html",
  "landing.html",
  "admin.html",
  "privacidad.html",
  "terminos.html",
  "css",
  "js",
  "assets"
]);

function serveStatic(req, res, pathname) {
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(pathname);
  } catch {
    return sendJson(req, res, 400, { ok: false, error: "Ruta inválida." });
  }

  if (cleanPath === "/") cleanPath = `/${HOME_PAGE}`;
  else if (cleanPath === "/app" || cleanPath === "/app/") cleanPath = "/index.html";
  else if (cleanPath === "/landing" || cleanPath === "/landing/") cleanPath = "/landing.html";
  else if (cleanPath === "/admin" || cleanPath === "/admin/") cleanPath = "/admin.html";
  else if (cleanPath === "/privacidad" || cleanPath === "/privacidad/") cleanPath = "/privacidad.html";
  else if (cleanPath === "/terminos" || cleanPath === "/terminos/") cleanPath = "/terminos.html";

  const relative = cleanPath.replace(/^\/+/, "");
  if (!relative || relative.includes("\0")) {
    return sendJson(req, res, 404, { ok: false, error: "No encontrado." });
  }

  const normalized = path.posix.normalize(relative);
  if (normalized.startsWith("..") || normalized.includes("/..")) {
    return sendJson(req, res, 403, { ok: false, error: "Acceso denegado." });
  }

  const firstSegment = normalized.split("/")[0];
  if (!ALLOWED_STATIC_ROOTS.has(firstSegment)) {
    return sendJson(req, res, 404, { ok: false, error: "No encontrado." });
  }

  const filePath = path.join(ROOT_DIR, normalized);
  if (!filePath.startsWith(ROOT_DIR + path.sep) && filePath !== ROOT_DIR) {
    return sendJson(req, res, 403, { ok: false, error: "Acceso denegado." });
  }

  let stat;
  try {
    stat = fs.statSync(filePath);
    if (!stat.isFile()) return sendJson(req, res, 404, { ok: false, error: "No encontrado." });
  } catch {
    return sendJson(req, res, 404, { ok: false, error: "No encontrado." });
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const cacheControl =
    ext === ".html"
      ? "no-cache"
      : normalized.startsWith("assets/")
      ? "public, max-age=604800"
      : "public, max-age=300";

  res.writeHead(
    200,
    Object.assign(
      {
        "Content-Type": contentType,
        "Content-Length": stat.size,
        "Cache-Control": cacheControl
      },
      getSecurityHeaders(req, ext === ".html")
    )
  );

  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  let urlObj;
  try {
    urlObj = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  } catch {
    return sendJson(req, res, 400, { ok: false, error: "URL inválida." });
  }

  const pathname = urlObj.pathname;

  if (pathname === "/health" && (req.method === "GET" || req.method === "HEAD")) {
    return sendJson(req, res, 200, {
      ok: true,
      service: "seductor",
      homePage: HOME_PAGE,
      googleEnabled: Boolean(GOOGLE_CLIENT_ID),
      metaPixel: Boolean(META_PIXEL_ID),
      demoEnabled: ALLOW_DEMO_ACCESS,
      adminConfigured: Boolean(ADMIN_KEY),
      webhooks: {
        hotmart: Boolean(HOTMART_HOTTOK),
        whop: Boolean(WHOP_WEBHOOK_SECRET),
        stripe: Boolean(STRIPE_WEBHOOK_SECRET)
      },
      storage: DATA_DIR
    });
  }

  if (pathname === "/api/public-config" && req.method === "GET") {
    const cfg = {
      ok: true,
      apiEndpoint: "/api/auth",
      meEndpoint: "/api/me",
      logoutEndpoint: "/api/auth/logout",
      progressEndpoint: "/api/progress",
      googleClientId: GOOGLE_CLIENT_ID,
      metaPixelId: META_PIXEL_ID,
      requireCodeForGoogle: REQUIRE_CODE_FOR_GOOGLE,
      allowDemoAccess: ALLOW_DEMO_ACCESS
    };
    if (CHECKOUT_URL) cfg.checkoutUrl = CHECKOUT_URL;
    if (PRICE_LABEL) cfg.priceLabel = PRICE_LABEL;
    if (PRICE_PERIOD) cfg.pricePeriod = PRICE_PERIOD;
    if (GUARANTEE_LABEL) cfg.guaranteeLabel = GUARANTEE_LABEL;
    if (SUPPORT_EMAIL) cfg.supportEmail = SUPPORT_EMAIL;
    return sendJson(req, res, 200, cfg);
  }

  if (pathname === "/api/me" && req.method === "GET") {
    const authHeader = String(req.headers.authorization || "").trim();
    const cookies = parseCookies(req);
    const hasAnyToken = authHeader.startsWith("Bearer ") || Boolean(cookies[COOKIE_NAME]);
    if (!hasAnyToken) {
      return sendJson(req, res, 200, { ok: true, authenticated: false, user: null });
    }
    const auth = getAuthenticatedSession(req);
    if (!auth.ok) {
      return sendJson(
        req,
        res,
        auth.status,
        { ok: false, authenticated: false, revoked: Boolean(auth.revoked), error: auth.error },
        auth.revoked ? { "Set-Cookie": buildClearSessionCookie(req) } : undefined
      );
    }
    return sendJson(req, res, 200, { ok: true, authenticated: true, user: safeUserDto(auth.user) });
  }

  if (pathname === "/api/auth/logout" && req.method === "POST") {
    return sendJson(req, res, 200, { ok: true }, { "Set-Cookie": buildClearSessionCookie(req) });
  }

  if (pathname === "/api/auth") {
    if (req.method !== "POST") return sendJson(req, res, 405, { ok: false, error: "Método no permitido." });
    return handleAuth(req, res);
  }

  if (pathname === "/api/progress") {
    return handleProgress(req, res);
  }

  if (pathname === "/api/webhooks/hotmart" && req.method === "POST") {
    return handleHotmartWebhook(req, res);
  }
  if (pathname === "/api/webhooks/whop" && req.method === "POST") {
    return handleWhopWebhook(req, res);
  }
  if (pathname === "/api/webhooks/stripe" && req.method === "POST") {
    return handleStripeWebhook(req, res);
  }

  if (pathname.startsWith("/api/admin/")) {
    return handleAdmin(req, res, pathname);
  }

  if (req.method === "GET" || req.method === "HEAD") {
    return serveStatic(req, res, pathname);
  }

  return sendJson(req, res, 404, { ok: false, error: "Ruta no encontrada." });
});

server.listen(PORT, HOST, () => {
  console.log(
    `[Seductor] Servidor seguro listo en http://${HOST}:${PORT} (home: ${HOME_PAGE}, demo: ${ALLOW_DEMO_ACCESS}, google: ${GOOGLE_CLIENT_ID ? "ON" : "OFF"}, admin: ${ADMIN_KEY ? "ON" : "OFF"})`
  );
});
