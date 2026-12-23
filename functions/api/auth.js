/* Cloudflare Pages Function: /api/auth
 * Plantilla lista para conectar compras reales (Whop, Hotmart o códigos propios)
 * y verificación de Google Identity Services cuando despliegues Seductor en Cloudflare Pages.
 *
 * Variables de entorno opcionales en Cloudflare Pages:
 *   ACCESS_CODES     -> Códigos separados por coma (ej. "SEDUCTOR-VIP,WHOP-2026")
 *   GOOGLE_CLIENT_ID -> OAuth 2.0 Web Client ID para validar el aud del token de Google
 *   WHOP_API_KEY     -> Token privado de Whop si deseas validar membresías por API
 *   SESSION_SECRET   -> Secreto aleatorio para firmar tokens HMAC
 *   KV Binding       -> USERS_KV (opcional, para guardar usuarios persistentes)
 */

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function parseCodes(env) {
  const raw = (env && env.ACCESS_CODES) || "SEDUCTOR-VIP,SEDUCTOR-2026,WHOP-ACCESS";
  return raw
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
}

async function verifyWhopKey(code, env) {
  if (!env || !env.WHOP_API_KEY) return false;
  try {
    const res = await fetch(
      `https://api.whop.com/api/v5/company/memberships?valid=true&license_key=${encodeURIComponent(code)}`,
      { headers: { Authorization: `Bearer ${env.WHOP_API_KEY}` } }
    );
    if (!res.ok) return false;
    const data = await res.json();
    return Array.isArray(data.data) && data.data.length > 0;
  } catch {
    return false;
  }
}

async function verifyGoogleIdToken(idToken, env) {
  if (!idToken) return null;
  try {
    const res = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    if (!res.ok) return null;
    const info = await res.json();
    if (!info || !info.email || info.email_verified !== "true") return null;
    if (env && env.GOOGLE_CLIENT_ID && info.aud !== env.GOOGLE_CLIENT_ID) return null;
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

export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Solicitud JSON inválida." }, 400);
  }

  const action = String(body.action || "").trim();
  const code = String(body.code || "").trim().toUpperCase();
  const kv = env && env.USERS_KV ? env.USERS_KV : null;

  // Validar Google Identity Services antes de exigir body.email
  if (action === "google") {
    const credential = String(body.credential || "").trim();
    const gUser = await verifyGoogleIdToken(credential, env);
    if (!gUser) {
      return jsonResponse({ ok: false, error: "No pudimos verificar el token de Google." }, 401);
    }

    let existingRecord = null;
    if (kv) {
      const raw = await kv.get(`user:${gUser.email}`);
      if (raw) existingRecord = JSON.parse(raw);
    }

    if (existingRecord) {
      existingRecord.provider = "google";
      existingRecord.picture = gUser.picture || existingRecord.picture || "";
      if (kv) await kv.put(`user:${gUser.email}`, JSON.stringify(existingRecord));
      const token = await sha256Hex(`${gUser.email}:${Date.now()}:${(env && env.SESSION_SECRET) || "seductor"}`);
      return jsonResponse({
        ok: true,
        user: {
          email: existingRecord.email,
          name: existingRecord.name || gUser.name,
          picture: existingRecord.picture,
          accessCode: existingRecord.accessCode || "GOOGLE",
          provider: "google",
          verified: true
        },
        token
      });
    }

    const requireCode = !(env && env.REQUIRE_CODE_FOR_GOOGLE === "false");
    const allowedCodes = parseCodes(env);
    const isCodeValid = code ? allowedCodes.includes(code) || (await verifyWhopKey(code, env)) : false;

    if (requireCode && !isCodeValid) {
      return jsonResponse(
        {
          ok: false,
          needsCode: true,
          user: { email: gUser.email, name: gUser.name, picture: gUser.picture },
          error: code
            ? "El código de compra no es válido o no está activo."
            : "Ingresa tu código de compra para activar tu cuenta con Google."
        },
        code ? 403 : 200
      );
    }

    const newRecord = {
      email: gUser.email,
      name: gUser.name,
      picture: gUser.picture,
      provider: "google",
      googleSub: gUser.sub,
      accessCode: isCodeValid ? code : "GOOGLE",
      createdAt: new Date().toISOString()
    };

    if (kv) {
      await kv.put(`user:${gUser.email}`, JSON.stringify(newRecord));
    }

    const token = await sha256Hex(`${gUser.email}:${Date.now()}:${(env && env.SESSION_SECRET) || "seductor"}`);
    return jsonResponse({
      ok: true,
      user: {
        email: newRecord.email,
        name: newRecord.name,
        picture: newRecord.picture,
        accessCode: newRecord.accessCode,
        provider: "google",
        verified: true
      },
      token
    });
  }

  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const name = String(body.name || "").trim();

  if (!email || !email.includes("@")) {
    return jsonResponse({ ok: false, error: "Ingresa un correo válido." }, 400);
  }

  if (action === "register") {
    if (password.length < 6) {
      return jsonResponse({ ok: false, error: "La contraseña debe tener al menos 6 caracteres." }, 400);
    }
    const allowedCodes = parseCodes(env);
    const isCodeValid = allowedCodes.includes(code) || (await verifyWhopKey(code, env));
    if (!isCodeValid) {
      return jsonResponse({ ok: false, error: "El código de compra no es válido o no está activo." }, 403);
    }

    const passwordHash = await sha256Hex(`${email}:${password}`);
    const userRecord = {
      email,
      name: name || email.split("@")[0],
      passwordHash,
      accessCode: code,
      createdAt: new Date().toISOString()
    };

    if (kv) {
      const existing = await kv.get(`user:${email}`);
      if (existing) {
        return jsonResponse({ ok: false, error: "Este correo ya tiene una cuenta registrada." }, 409);
      }
      await kv.put(`user:${email}`, JSON.stringify(userRecord));
    }

    const token = await sha256Hex(`${email}:${Date.now()}:${(env && env.SESSION_SECRET) || "seductor"}`);
    return jsonResponse({
      ok: true,
      user: { email: userRecord.email, name: userRecord.name, accessCode: code, verified: true },
      token
    });
  }

  if (action === "login") {
    if (!kv) {
      return jsonResponse(
        { ok: false, error: "El inicio de sesión en servidor requiere configurar el binding USERS_KV en Cloudflare Pages." },
        503
      );
    }
    const raw = await kv.get(`user:${email}`);
    if (!raw) {
      return jsonResponse({ ok: false, error: "No encontramos una cuenta con ese correo." }, 404);
    }
    const userRecord = JSON.parse(raw);
    const passwordHash = await sha256Hex(`${email}:${password}`);
    if (userRecord.passwordHash !== passwordHash) {
      return jsonResponse({ ok: false, error: "Contraseña incorrecta." }, 401);
    }
    const token = await sha256Hex(`${email}:${Date.now()}:${(env && env.SESSION_SECRET) || "seductor"}`);
    return jsonResponse({
      ok: true,
      user: { email: userRecord.email, name: userRecord.name, accessCode: userRecord.accessCode, verified: true },
      token
    });
  }

  if (action === "reset") {
    if (!kv) {
      return jsonResponse(
        { ok: false, error: "La recuperación en servidor requiere configurar el binding USERS_KV." },
        503
      );
    }
    const raw = await kv.get(`user:${email}`);
    if (!raw) {
      return jsonResponse({ ok: false, error: "No encontramos una cuenta con ese correo." }, 404);
    }
    const userRecord = JSON.parse(raw);
    const allowedCodes = parseCodes(env);
    if (code !== userRecord.accessCode && !allowedCodes.includes(code)) {
      return jsonResponse({ ok: false, error: "El código de compra no coincide con esta cuenta." }, 403);
    }
    if (password.length < 6) {
      return jsonResponse({ ok: false, error: "La nueva contraseña debe tener al menos 6 caracteres." }, 400);
    }
    userRecord.passwordHash = await sha256Hex(`${email}:${password}`);
    await kv.put(`user:${email}`, JSON.stringify(userRecord));
    return jsonResponse({ ok: true, message: "Contraseña actualizada correctamente." });
  }

  return jsonResponse({ ok: false, error: "Acción no reconocida." }, 400);
}
