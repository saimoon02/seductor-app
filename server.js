/* Servidor de producción de Seductor (sin dependencias externas).
 * Pensado para Coolify (Dockerfile o Docker Compose) con almacenamiento persistente en DATA_DIR (/app/data).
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
const SECRET_FILE = path.join(DATA_DIR, ".secret");

const GOOGLE_CLIENT_ID = String(process.env.GOOGLE_CLIENT_ID || "").trim();
const REQUIRE_CODE_FOR_GOOGLE = String(process.env.REQUIRE_CODE_FOR_GOOGLE || "true").toLowerCase() !== "false";
const ALLOW_DEMO_ACCESS = String(process.env.ALLOW_DEMO_ACCESS || "true").toLowerCase() !== "false";
const ACCESS_CODES = String(process.env.ACCESS_CODES || "SEDUCTOR-VIP,SEDUCTOR-2026,WHOP-ACCESS")
  .split(",")
  .map((c) => c.trim().toUpperCase())
  .filter(Boolean);
const WHOP_API_KEY = String(process.env.WHOP_API_KEY || "").trim();
const CHECKOUT_URL = String(process.env.CHECKOUT_URL || "").trim();
const PRICE_LABEL = String(process.env.PRICE_LABEL || "").trim();
const PRICE_PERIOD = String(process.env.PRICE_PERIOD || "").trim();
const GUARANTEE_LABEL = String(process.env.GUARANTEE_LABEL || "").trim();
const SUPPORT_EMAIL = String(process.env.SUPPORT_EMAIL || "").trim();
const HOME_PAGE = String(process.env.HOME_PAGE || "app").toLowerCase() === "landing" ? "landing.html" : "index.html";

const TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 días
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB

function ensureDirs() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(PROGRESS_DIR, { recursive: true });
}

ensureDirs();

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

function atomicWriteFile(filePath, content) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  fs.writeFileSync(tmpPath, content, "utf8");
  fs.renameSync(tmpPath, filePath);
}

const SESSION_SECRET = loadOrCreateSecret();

function readUsers() {
  try {
    if (!fs.existsSync(USERS_FILE)) return {};
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeUsers(users) {
  atomicWriteFile(USERS_FILE, JSON.stringify(users, null, 2));
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== "string") return false;
  if (!storedHash.startsWith("scrypt:")) return false;
  const parts = storedHash.split(":");
  if (parts.length !== 3) return false;
  const salt = parts[1];
  const expectedHex = parts[2];
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signToken(email, provider) {
  const payload = {
    email,
    provider: provider || "email",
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
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!payload || !payload.email || typeof payload.exp !== "number") return null;
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function getProgressPath(email) {
  const digest = crypto.createHash("sha256").update(email.toLowerCase()).digest("hex");
  return path.join(PROGRESS_DIR, `${digest}.json`);
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin"
  });
  res.end(body);
}

function readJsonBody(req) {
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
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", () => reject(new Error("READ_ERROR")));
  });
}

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

async function verifyAccessCode(code) {
  if (!code) return false;
  if (ACCESS_CODES.includes(code)) return true;
  return verifyWhopKey(code);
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

async function handleAuth(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, err.message === "BODY_TOO_LARGE" ? 413 : 400, {
      ok: false,
      error: err.message === "BODY_TOO_LARGE" ? "Solicitud demasiado grande." : "Solicitud JSON inválida."
    });
  }

  const action = String(body.action || "").trim();
  const code = String(body.code || "").trim().toUpperCase();
  const users = readUsers();

  if (action === "google") {
    const credential = String(body.credential || "").trim();
    const gUser = await verifyGoogleIdToken(credential);
    if (!gUser) {
      return sendJson(res, 401, { ok: false, error: "No pudimos verificar el token de Google." });
    }

    const existing = users[gUser.email];
    if (existing) {
      existing.provider = "google";
      existing.picture = gUser.picture || existing.picture || "";
      existing.googleSub = gUser.sub || existing.googleSub || "";
      users[gUser.email] = existing;
      writeUsers(users);
      return sendJson(res, 200, {
        ok: true,
        user: {
          email: existing.email,
          name: existing.name || gUser.name,
          picture: existing.picture,
          accessCode: existing.accessCode || "GOOGLE",
          provider: "google",
          verified: true
        },
        token: signToken(existing.email, "google")
      });
    }

    const isCodeValid = code ? await verifyAccessCode(code) : false;
    if (REQUIRE_CODE_FOR_GOOGLE && !isCodeValid) {
      return sendJson(res, code ? 403 : 200, {
        ok: false,
        needsCode: true,
        user: { email: gUser.email, name: gUser.name, picture: gUser.picture },
        error: code
          ? "El código de compra no es válido o no está activo."
          : "Ingresa tu código de compra para activar tu cuenta con Google."
      });
    }

    const record = {
      email: gUser.email,
      name: gUser.name,
      picture: gUser.picture,
      provider: "google",
      googleSub: gUser.sub,
      accessCode: isCodeValid ? code : "GOOGLE",
      createdAt: new Date().toISOString()
    };
    users[gUser.email] = record;
    writeUsers(users);

    return sendJson(res, 200, {
      ok: true,
      user: {
        email: record.email,
        name: record.name,
        picture: record.picture,
        accessCode: record.accessCode,
        provider: "google",
        verified: true
      },
      token: signToken(record.email, "google")
    });
  }

  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const name = String(body.name || "").trim();

  if (!email || !email.includes("@")) {
    return sendJson(res, 400, { ok: false, error: "Ingresa un correo válido." });
  }

  if (action === "register") {
    if (password.length < 6) {
      return sendJson(res, 400, { ok: false, error: "La contraseña debe tener al menos 6 caracteres." });
    }
    if (users[email]) {
      return sendJson(res, 409, { ok: false, error: "Este correo ya tiene una cuenta registrada." });
    }
    const isCodeValid = await verifyAccessCode(code);
    if (!isCodeValid) {
      return sendJson(res, 403, { ok: false, error: "El código de compra no es válido o no está activo." });
    }

    const record = {
      email,
      name: name || email.split("@")[0],
      passwordHash: hashPassword(password),
      provider: "email",
      picture: "",
      accessCode: code,
      createdAt: new Date().toISOString()
    };
    users[email] = record;
    writeUsers(users);

    return sendJson(res, 200, {
      ok: true,
      user: {
        email: record.email,
        name: record.name,
        picture: "",
        accessCode: record.accessCode,
        provider: "email",
        verified: true
      },
      token: signToken(record.email, "email")
    });
  }

  if (action === "login") {
    const record = users[email];
    if (!record) {
      return sendJson(res, 404, { ok: false, error: "No encontramos una cuenta con ese correo." });
    }
    if (!record.passwordHash) {
      return sendJson(res, 401, {
        ok: false,
        error: "Esta cuenta fue creada con Google. Pulsa «Continuar con Google» para entrar."
      });
    }
    if (!verifyPassword(password, record.passwordHash)) {
      return sendJson(res, 401, { ok: false, error: "Contraseña incorrecta." });
    }
    return sendJson(res, 200, {
      ok: true,
      user: {
        email: record.email,
        name: record.name,
        picture: record.picture || "",
        accessCode: record.accessCode || "VERIFIED",
        provider: record.provider || "email",
        verified: true
      },
      token: signToken(record.email, record.provider || "email")
    });
  }

  if (action === "reset") {
    const record = users[email];
    if (!record) {
      return sendJson(res, 404, { ok: false, error: "No encontramos una cuenta con ese correo." });
    }
    const matchesOwnerCode = record.accessCode && code === String(record.accessCode).toUpperCase();
    const isCodeValid = matchesOwnerCode || (await verifyAccessCode(code));
    if (!isCodeValid) {
      return sendJson(res, 403, { ok: false, error: "El código de compra no coincide con esta cuenta." });
    }
    if (password.length < 6) {
      return sendJson(res, 400, { ok: false, error: "La nueva contraseña debe tener al menos 6 caracteres." });
    }
    record.passwordHash = hashPassword(password);
    users[email] = record;
    writeUsers(users);
    return sendJson(res, 200, { ok: true, message: "Contraseña actualizada correctamente." });
  }

  return sendJson(res, 400, { ok: false, error: "Acción no reconocida." });
}

function getAuthPayload(req) {
  const header = String(req.headers.authorization || "");
  if (!header.startsWith("Bearer ")) return null;
  return verifyToken(header.slice(7).trim());
}

async function handleProgress(req, res) {
  const auth = getAuthPayload(req);
  if (!auth) {
    return sendJson(res, 401, { ok: false, error: "Sesión no autorizada o expirada." });
  }

  const filePath = getProgressPath(auth.email);

  if (req.method === "GET") {
    try {
      if (!fs.existsSync(filePath)) {
        return sendJson(res, 200, { ok: true, data: null });
      }
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return sendJson(res, 200, { ok: true, data });
    } catch {
      return sendJson(res, 500, { ok: false, error: "No se pudo leer el progreso." });
    }
  }

  if (req.method === "PUT") {
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, err.message === "BODY_TOO_LARGE" ? 413 : 400, {
        ok: false,
        error: err.message === "BODY_TOO_LARGE" ? "Datos demasiado grandes." : "JSON inválido."
      });
    }
    if (!body || typeof body.data !== "object" || body.data === null) {
      return sendJson(res, 400, { ok: false, error: "Falta el objeto data." });
    }
    try {
      const payload = Object.assign({}, body.data, { updatedAt: new Date().toISOString() });
      atomicWriteFile(filePath, JSON.stringify(payload));
      return sendJson(res, 200, { ok: true, updatedAt: payload.updatedAt });
    } catch {
      return sendJson(res, 500, { ok: false, error: "No se pudo guardar el progreso." });
    }
  }

  return sendJson(res, 405, { ok: false, error: "Método no permitido." });
}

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

const ALLOWED_STATIC_ROOTS = new Set(["index.html", "landing.html", "css", "js", "assets"]);

function serveStatic(req, res, pathname) {
  let cleanPath = decodeURIComponent(pathname);
  if (cleanPath === "/") cleanPath = `/${HOME_PAGE}`;
  else if (cleanPath === "/app" || cleanPath === "/app/") cleanPath = "/index.html";
  else if (cleanPath === "/landing" || cleanPath === "/landing/") cleanPath = "/landing.html";

  const relative = cleanPath.replace(/^\/+/, "");
  if (!relative || relative.includes("\0")) {
    return sendJson(res, 404, { ok: false, error: "No encontrado." });
  }

  const normalized = path.posix.normalize(relative);
  if (normalized.startsWith("..") || normalized.includes("/..")) {
    return sendJson(res, 403, { ok: false, error: "Acceso denegado." });
  }

  const firstSegment = normalized.split("/")[0];
  if (!ALLOWED_STATIC_ROOTS.has(firstSegment)) {
    return sendJson(res, 404, { ok: false, error: "No encontrado." });
  }

  const filePath = path.join(ROOT_DIR, normalized);
  if (!filePath.startsWith(ROOT_DIR + path.sep) && filePath !== ROOT_DIR) {
    return sendJson(res, 403, { ok: false, error: "Acceso denegado." });
  }

  let stat;
  try {
    stat = fs.statSync(filePath);
    if (!stat.isFile()) return sendJson(res, 404, { ok: false, error: "No encontrado." });
  } catch {
    return sendJson(res, 404, { ok: false, error: "No encontrado." });
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const cacheControl =
    ext === ".html"
      ? "no-cache"
      : normalized.startsWith("assets/")
      ? "public, max-age=604800"
      : "public, max-age=300";

  res.writeHead(200, {
    "Content-Type": contentType,
    "Content-Length": stat.size,
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin"
  });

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
    return sendJson(res, 400, { ok: false, error: "URL inválida." });
  }

  const pathname = urlObj.pathname;

  if (pathname === "/health" && (req.method === "GET" || req.method === "HEAD")) {
    return sendJson(res, 200, {
      ok: true,
      service: "seductor",
      googleEnabled: Boolean(GOOGLE_CLIENT_ID),
      storage: DATA_DIR
    });
  }

  if (pathname === "/api/public-config" && req.method === "GET") {
    const cfg = {
      ok: true,
      apiEndpoint: "/api/auth",
      progressEndpoint: "/api/progress",
      googleClientId: GOOGLE_CLIENT_ID,
      requireCodeForGoogle: REQUIRE_CODE_FOR_GOOGLE,
      allowDemoAccess: ALLOW_DEMO_ACCESS
    };
    if (CHECKOUT_URL) cfg.checkoutUrl = CHECKOUT_URL;
    if (PRICE_LABEL) cfg.priceLabel = PRICE_LABEL;
    if (PRICE_PERIOD) cfg.pricePeriod = PRICE_PERIOD;
    if (GUARANTEE_LABEL) cfg.guaranteeLabel = GUARANTEE_LABEL;
    if (SUPPORT_EMAIL) cfg.supportEmail = SUPPORT_EMAIL;
    return sendJson(res, 200, cfg);
  }

  if (pathname === "/api/auth") {
    if (req.method !== "POST") return sendJson(res, 405, { ok: false, error: "Método no permitido." });
    return handleAuth(req, res);
  }

  if (pathname === "/api/progress") {
    return handleProgress(req, res);
  }

  if (req.method === "GET" || req.method === "HEAD") {
    return serveStatic(req, res, pathname);
  }

  return sendJson(res, 404, { ok: false, error: "Ruta no encontrada." });
});

server.listen(PORT, HOST, () => {
  console.log(`[Seductor] Servidor listo en http://${HOST}:${PORT} (home: ${HOME_PAGE}, google: ${GOOGLE_CLIENT_ID ? "ON" : "PREVIEW"}, data: ${DATA_DIR})`);
});
