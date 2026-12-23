/* SEDUCTOR — Motor principal de la aplicación
 * Funciona tanto en servidor HTTP / Cloudflare Pages como en file:// local.
 */
(function () {
  "use strict";

  const CFG = window.SEDUCTOR_CONFIG;
  const PROG = window.SEDUCTOR_PROGRAM;
  const SIM = window.SEDUCTOR_SIMULATOR;

  const STORAGE_USERS = "seductor_users_v1";
  const STORAGE_SESSION = "seductor_session_v1";
  const STORAGE_DATA_PREFIX = "seductor_data_v1_";

  const root = document.getElementById("root");
  const toastContainer = document.getElementById("toast-container");

  // Iconos SVG minimalistas (trazo 1.75)
  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>',
    route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H13a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h4.5"/></svg>',
    academy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 9.5L12 4l10 5.5-10 5.5L2 9.5z"/><path d="M6 12v5c0 1.6 2.7 3 6 3s6-1.4 6-3v-5"/></svg>',
    sim: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 5h16v11H8l-4 4V5z"/><path d="M8 10h8M8 13h5"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 11c0 2.5-1.5 4.5-4 5l-1-2c1.5-.5 2-1.5 2-3H4V6h5v5z"/><path d="M19 11c0 2.5-1.5 4.5-4 5l-1-2c1.5-.5 2-1.5 2-3h-2V6h5v5z"/></svg>',
    manual: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4z"/><path d="M9 8h6M9 12h6M5 17a2 2 0 0 1 2-2h12"/></svg>',
    mission: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    progress: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 20v-7M10 20V8M15 20v-9M20 20V4"/></svg>',
    profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M9 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><path d="M5 12l5 5L20 7"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h4l10-10-4-4L4 16v4z"/><path d="M13 7l4 4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.2" width="15" height="15"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="16" height="16"><path d="M20 11a8 8 0 1 1-2.3-5.6L20 8"/><path d="M20 3v5h-5"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5"/></svg>',
    google: '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>'
  };

  // Estado en memoria
  const state = {
    session: null,
    authMode: "login", // login | register | reset
    authAlert: null,
    pendingGoogleUser: null,
    showGoogleModal: false,
    resetStep: 1,
    resetEmail: "",
    resetToken: "",
    onboardingStep: "welcome", // welcome | quiz | result
    tempName: "",
    quizIndex: 0,
    quizAnswers: {},
    data: null,
    view: "home", // home | transform | academy | simulator | bank | manual | missions | progress | profile
    activeDay: null,
    activeModuleId: null,
    activeLessonId: null,
    activeScenarioId: null,
    simTurn: 0,
    simHistory: [],
    simPendingFeedback: null,
    simScore: 0,
    simBestStreak: 0,
    simDone: false,
    bankCategory: "Todas",
    bankSearch: "",
    bankOnlyFavs: false,
    manualTab: "antes",
    missionFilter: "Todas",
    mobileMenuOpen: false
  };

  // Utilidades seguras
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 200ms ease";
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  // SHA-256 con crypto.subtle y fallback JS puro para file://
  async function hashPassword(input) {
    if (window.crypto && window.crypto.subtle) {
      try {
        const bytes = new TextEncoder().encode(input);
        const digest = await window.crypto.subtle.digest("SHA-256", bytes);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch (e) {
        // Fallback abajo
      }
    }
    return sha256Fallback(input);
  }

  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    const lengthProperty = "length";
    let i, j;
    let result = "";
    const words = [];
    const asciiBitLength = ascii[lengthProperty] * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii[lengthProperty] % 64) - 56) ascii += "\x00";
    for (i = 0; i < ascii[lengthProperty]; i++) {
      j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
    words[words[lengthProperty]] = asciiBitLength;
    for (j = 0; j < words[lengthProperty]; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : "") + b.toString(16);
      }
    }
    return result;
  }

  // Persistencia localStorage
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Sin almacenamiento disponible
    }
  }

  function defaultUserData(name) {
    return {
      name: name || "",
      onboarded: false,
      diagnostic: null,
      xp: 0,
      completedDays: [],
      dayNotes: {},
      completedLessons: [],
      completedScenarios: {},
      favorites: [],
      checklist: [],
      completedMissions: [],
      missionNotes: {}
    };
  }

  function loadUserData(email) {
    const key = STORAGE_DATA_PREFIX + email.toLowerCase();
    const saved = loadJSON(key, null);
    if (!saved) return defaultUserData(state.session ? state.session.name : "");
    return Object.assign(defaultUserData(state.session ? state.session.name : ""), saved);
  }

  let progressSyncTimer = null;

  function scheduleRemoteProgressSync() {
    if (!CFG.progressEndpoint || !state.session || state.session.isDemo || !state.data) return;
    if (progressSyncTimer) clearTimeout(progressSyncTimer);
    progressSyncTimer = setTimeout(async () => {
      try {
        const headers = { "Content-Type": "application/json" };
        if (state.session.token) headers.Authorization = `Bearer ${state.session.token}`;
        const res = await fetch(CFG.progressEndpoint, {
          method: "PUT",
          credentials: "same-origin",
          headers,
          body: JSON.stringify({ data: state.data })
        });
        if (res.status === 403 || res.status === 401) {
          const payload = await res.json().catch(() => ({}));
          if (payload && payload.revoked) forceRevokedLogout(payload.error);
        }
      } catch {
        // Mantiene localStorage como respaldo sin interrumpir la experiencia
      }
    }, 600);
  }

  async function pullRemoteProgress() {
    if (!CFG.progressEndpoint || !state.session || state.session.isDemo) return false;
    try {
      const headers = {};
      if (state.session.token) headers.Authorization = `Bearer ${state.session.token}`;
      const res = await fetch(CFG.progressEndpoint, { credentials: "same-origin", headers });
      if (res.status === 403) {
        const payload = await res.json().catch(() => ({}));
        if (payload && payload.revoked) {
          forceRevokedLogout(payload.error);
          return false;
        }
      }
      if (!res.ok) return false;
      const payload = await res.json();
      if (!payload || !payload.ok || !payload.data) return false;
      state.data = Object.assign(defaultUserData(state.session.name), payload.data);
      saveJSON(STORAGE_DATA_PREFIX + state.session.email.toLowerCase(), state.data);
      return true;
    } catch {
      return false;
    }
  }

  function forceRevokedLogout(msg) {
    localStorage.removeItem(STORAGE_SESSION);
    state.session = null;
    state.data = null;
    state.pendingGoogleUser = null;
    state.showGoogleModal = false;
    state.authMode = "login";
    state.authAlert = {
      type: "error",
      msg: msg || "Tu acceso fue revocado o reembolsado. Contacta a soporte."
    };
    render();
  }

  async function loadRuntimeConfig() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 1500) : null;
    try {
      const res = await fetch("/api/public-config", ctrl ? { signal: ctrl.signal } : undefined);
      if (!res.ok) return;
      const remote = await res.json();
      if (!remote || !remote.ok) return;
      [
        "apiEndpoint",
        "meEndpoint",
        "logoutEndpoint",
        "progressEndpoint",
        "googleClientId",
        "metaPixelId",
        "requireCodeForGoogle",
        "allowDemoAccess",
        "checkoutUrl",
        "priceLabel",
        "pricePeriod",
        "guaranteeLabel",
        "supportEmail"
      ].forEach((key) => {
        if (remote[key] !== undefined && remote[key] !== null) CFG[key] = remote[key];
      });
      if (remote && remote.metaPixelId) initMetaPixel(remote.metaPixelId);
    } catch {
      // Modo estático / servidor sin API: mantiene js/auth-config.js
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function initMetaPixel(pixelId) {
    if (!pixelId || window.fbq) return;
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }

  function trackMetaEvent(eventName, params) {
    if (window.fbq) {
      try { window.fbq("track", eventName, params || {}); } catch {}
    }
  }

  function saveUserData() {
    if (!state.session || !state.data) return;
    saveJSON(STORAGE_DATA_PREFIX + state.session.email.toLowerCase(), state.data);
    scheduleRemoteProgressSync();
  }

  function getUsers() {
    return loadJSON(STORAGE_USERS, {});
  }
  function saveUsers(users) {
    saveJSON(STORAGE_USERS, users);
  }

  function addXp(amount, reason) {
    const prevRank = getRank(state.data.xp);
    state.data.xp = Math.max(0, (state.data.xp || 0) + amount);
    saveUserData();
    const newRank = getRank(state.data.xp);
    if (reason) showToast(`+${amount} XP · ${reason}`);
    if (newRank.name !== prevRank.name) {
      setTimeout(() => showToast(`Subiste de rango: ${newRank.name}`), 500);
    }
  }

  function getRank(xp) {
    let current = CFG.ranks[0];
    for (const r of CFG.ranks) {
      if (xp >= r.minXp) current = r;
    }
    return current;
  }

  function getNextRank(xp) {
    for (const r of CFG.ranks) {
      if (r.minXp > xp) return r;
    }
    return null;
  }

  function computeDiagnosticProfile(answers) {
    const totals = {};
    const counts = {};
    for (const d of CFG.dimensions) {
      totals[d.id] = 0;
      counts[d.id] = 0;
    }
    PROG.diagnosticQuestions.forEach((q) => {
      const idx = answers[q.id];
      const opt = q.options[idx];
      if (opt) {
        totals[q.dimension] += opt.score;
        counts[q.dimension] += 1;
      }
    });
    const scores = {};
    let sumPct = 0;
    for (const d of CFG.dimensions) {
      const avg = counts[d.id] ? totals[d.id] / counts[d.id] : 1;
      const pct = Math.round((avg / 4) * 100);
      scores[d.id] = pct;
      sumPct += pct;
    }
    const overall = Math.round(sumPct / CFG.dimensions.length);
    let archetype = "Reservado con potencial";
    let summary = "Observas mucho y te lanzas poco. Vamos a empezar con pasos pequeños y repetidos.";
    let shyness = "alto";
    if (overall >= 76) {
      archetype = "Presencia sólida";
      summary = "Ya tienes buena base social. Toca afinar tu intención clara, el ritmo y tus cierres.";
      shyness = "bajo";
    } else if (overall >= 52) {
      archetype = "En construcción constante";
      summary = "Sabes socializar en confianza, pero aún frenas en momentos clave. La práctica guiada te desbloqueará rápido.";
      shyness = "medio";
    }
    const weakest = CFG.dimensions
      .slice()
      .sort((a, b) => scores[a.id] - scores[b.id])[0];
    const modRec =
      PROG.academyModules.find((m) => m.dimension === weakest.id) || PROG.academyModules[0];
    return {
      scores,
      overall,
      archetype,
      summary,
      shyness,
      recommendedModuleId: modRec.id,
      recommendedModuleTitle: modRec.title,
      recommendedScenarioId: overall < 55 ? "fiesta" : overall < 75 ? "cafeteria" : "primera-cita"
    };
  }

  function getLevelTag(pct) {
    if (pct >= 75) return "Sólido";
    if (pct >= 50) return "En progreso";
    return "Por trabajar";
  }

  function getNextDayNumber() {
    for (let d = 1; d <= 30; d++) {
      if (!state.data.completedDays.includes(d)) return d;
    }
    return 30;
  }

  function getModuleProgress(mod) {
    const done = mod.lessons.filter((l) => state.data.completedLessons.includes(l.id)).length;
    const pct = Math.round((done / mod.lessons.length) * 100);
    return { done, total: mod.lessons.length, pct };
  }

  // =========================================================
  // HELPERS: GOOGLE IDENTITY SERVICES
  // =========================================================
  let gsiRetryTimer = null;

  function decodeJwtPayload(token) {
    try {
      const parts = String(token || "").split(".");
      if (parts.length < 2) return null;
      const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
      const binary = atob(padded);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      const json = new TextDecoder("utf-8").decode(bytes);
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  function renderGoogleAvatar(user) {
    const initial = esc(((user && (user.name || user.email)) || "G").charAt(0).toUpperCase());
    if (user && user.picture) {
      return `<img class="google-avatar" src="${esc(user.picture)}" alt="${esc(user.name || "Google")}" referrerpolicy="no-referrer">`;
    }
    return `<span class="google-avatar" aria-hidden="true">${initial}</span>`;
  }

  function renderGoogleUserCard(user, badgeLabel) {
    return `
      <div class="google-user-card">
        ${renderGoogleAvatar(user)}
        <div class="google-user-meta">
          <strong>${esc(user.name || user.email)}</strong>
          <span>${esc(user.email)}</span>
        </div>
        ${badgeLabel ? `<span class="google-badge">${ICONS.google}${esc(badgeLabel)}</span>` : ""}
      </div>
    `;
  }

  function mountGoogleSignIn() {
    if (gsiRetryTimer) {
      clearTimeout(gsiRetryTimer);
      gsiRetryTimer = null;
    }
    const container = document.getElementById("google-gsi-container");
    if (!container || !CFG.googleClientId) return;

    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.initialize({
          client_id: CFG.googleClientId,
          callback: handleGoogleCredential,
          auto_select: false,
          cancel_on_tap_outside: true
        });
        container.innerHTML = "";
        window.google.accounts.id.renderButton(container, {
          type: "standard",
          theme: "filled_black",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          logo_alignment: "left",
          locale: "es",
          width: Math.min(400, Math.max(260, container.parentElement ? container.parentElement.clientWidth : 340))
        });
      } catch {
        container.innerHTML = `<button type="button" id="btn-google-fallback" class="btn-google">${ICONS.google}<span>Continuar con Google</span></button>`;
        const fb = document.getElementById("btn-google-fallback");
        if (fb) fb.addEventListener("click", onGoogleFallbackClick);
      }
    } else {
      gsiRetryTimer = setTimeout(() => {
        if (!state.session && !state.pendingGoogleUser) mountGoogleSignIn();
      }, 300);
    }
  }

  function onGoogleFallbackClick() {
    if (CFG.allowDemoAccess) {
      state.showGoogleModal = true;
      state.authAlert = null;
      render();
      return;
    }
    state.authAlert = {
      type: "info",
      msg: "Para activar el inicio de sesión con Google, configura googleClientId en js/auth-config.js."
    };
    render();
  }

  function handleGoogleCredential(response) {
    const rawCredential = response && response.credential ? String(response.credential) : "";
    const payload = decodeJwtPayload(rawCredential);
    if (!payload || !payload.email) {
      state.authAlert = { type: "error", msg: "No pudimos leer tu cuenta de Google. Intenta de nuevo." };
      render();
      return;
    }
    const profile = {
      email: String(payload.email).trim().toLowerCase(),
      name: String(payload.name || payload.given_name || payload.email.split("@")[0]).trim(),
      picture: payload.picture ? String(payload.picture) : "",
      sub: payload.sub ? String(payload.sub) : "",
      credential: rawCredential
    };
    processGoogleProfile(profile, rawCredential);
  }

  async function processGoogleProfile(profile, rawCredential, accessCode) {
    state.showGoogleModal = false;
    const email = String(profile.email || "").trim().toLowerCase();
    const code = String(accessCode || "").trim().toUpperCase();

    // Modo servidor real (/api/auth)
    if (CFG.apiEndpoint && rawCredential) {
      try {
        const res = await fetch(CFG.apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "google", credential: rawCredential, code })
        });
        const payload = await res.json();
        if (payload && payload.needsCode) {
          state.pendingGoogleUser = {
            email: (payload.user && payload.user.email) || email,
            name: (payload.user && payload.user.name) || profile.name,
            picture: (payload.user && payload.user.picture) || profile.picture || "",
            sub: profile.sub || "",
            credential: rawCredential
          };
          state.authAlert = code
            ? { type: "error", msg: payload.error || "El código de compra no es válido." }
            : { type: "info", msg: "Cuenta de Google verificada. Ingresa tu código de compra para activar el acceso." };
          render();
          return;
        }
        if (!res.ok || !payload.ok) {
          state.authAlert = { type: "error", msg: (payload && payload.error) || "No se pudo iniciar sesión con Google." };
          render();
          return;
        }
        state.pendingGoogleUser = null;
        startSession(payload.user.email, payload.user.name, payload.user.accessCode || "GOOGLE", false, {
          provider: "google",
          picture: payload.user.picture || profile.picture || "",
          token: payload.token || ""
        });
        trackMetaEvent("CompleteRegistration", { content_name: "Seductor Google" });
        showToast("Sesión iniciada con Google");
        return;
      } catch {
        state.authAlert = { type: "error", msg: "Error de conexión con el servidor al validar Google." };
        render();
        return;
      }
    }

    // Modo local (sin backend)
    const users = getUsers();
    const existing = users[email];
    if (existing) {
      existing.provider = "google";
      if (profile.picture) existing.picture = profile.picture;
      if (!existing.name && profile.name) existing.name = profile.name;
      saveUsers(users);
      state.pendingGoogleUser = null;
      startSession(existing.email, existing.name || profile.name, existing.accessCode || "GOOGLE", false, {
        provider: "google",
        picture: existing.picture || profile.picture || ""
      });
      showToast("Sesión iniciada con Google");
      return;
    }

    const requireCode = CFG.requireCodeForGoogle !== false;
    if (requireCode) {
      if (!code) {
        state.pendingGoogleUser = profile;
        state.authAlert = {
          type: "info",
          msg: "Es tu primer ingreso con Google. Ingresa tu código de compra una sola vez para activar tu cuenta."
        };
        render();
        return;
      }
      const validCodes = CFG.validAccessCodes.map((c) => c.toUpperCase());
      if (!validCodes.includes(code)) {
        state.pendingGoogleUser = profile;
        state.authAlert = {
          type: "error",
          msg: "Código de compra inválido. Verifica tu correo de compra o prueba con SEDUCTOR-VIP."
        };
        render();
        return;
      }
    }

    users[email] = {
      email,
      name: profile.name || email.split("@")[0],
      picture: profile.picture || "",
      provider: "google",
      googleSub: profile.sub || "",
      accessCode: code || "GOOGLE",
      createdAt: new Date().toISOString()
    };
    saveUsers(users);
    state.pendingGoogleUser = null;
    startSession(email, users[email].name, users[email].accessCode, false, {
      provider: "google",
      picture: users[email].picture
    });
    showToast("Cuenta vinculada con Google");
  }

  // =========================================================
  // RENDERIZADO: AUTENTICACIÓN (Candado Seguro)
  // =========================================================
  function renderAuthGate() {
    const mode = state.authMode;
    let alertHtml = "";
    if (state.authAlert) {
      alertHtml = `<div class="alert alert-${esc(state.authAlert.type)}">${esc(state.authAlert.msg)}</div>`;
    }

    // Pantalla de activación de código tras primer ingreso con Google
    if (state.pendingGoogleUser) {
      const gu = state.pendingGoogleUser;
      root.innerHTML = `
        <div class="split-screen">
          <div class="split-left">
            <div class="brand-stack">
              <img class="brand-mark" src="assets/logo-mark.svg" alt="Seductor">
              <span class="brand-word">${esc(CFG.brandName)}</span>
            </div>

            <h1 class="auth-title">Activa tu acceso<br>con Google.</h1>
            <p class="auth-subtitle">Solo te lo pedimos la primera vez para vincular tu licencia. Después entrarás en un clic.</p>

            ${renderGoogleUserCard(gu, "Google")}
            ${alertHtml}

            <form id="google-code-form">
              <div class="field">
                <label for="google-access-code">Código de acceso (Whop / compra)</label>
                <input class="input" id="google-access-code" type="text" required placeholder="Ej. SEDUCTOR-VIP" style="text-transform:uppercase;">
                <p class="helper-text">No necesitas crear contraseña.${CFG.allowDemoAccess ? ` Código de prueba: <strong>${esc(CFG.demoHintCode)}</strong>` : ""}</p>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Activar y entrar ${ICONS.arrowRight}</button>
              <div class="auth-links">
                <a class="text-link" href="${esc(CFG.checkoutUrl)}" target="_blank" rel="noopener">¿Aún no tienes acceso? Adquiérelo</a>
                <button type="button" class="text-link" id="btn-google-cancel">Usar otra cuenta</button>
              </div>
            </form>
          </div>
          <div class="split-right">
            <img src="assets/hero-onboarding.jpg" alt="Seductor editorial">
          </div>
        </div>
      `;
      bindAuthEvents();
      return;
    }

    const googleBlockHtml = (mode === "login" || mode === "register")
      ? `
        <div class="google-auth-wrap">
          ${CFG.googleClientId
            ? `<div id="google-gsi-container"></div>`
            : `<button type="button" id="btn-google-auth" class="btn-google">${ICONS.google}<span>Continuar con Google</span></button>`}
        </div>
        <div class="auth-divider">o con correo y contraseña</div>
      `
      : "";

    let formHtml = "";
    if (mode === "login") {
      formHtml = `
        <form id="auth-login-form" autocomplete="on">
          <div class="field">
            <label for="login-email">Correo electrónico</label>
            <input class="input" id="login-email" type="email" required placeholder="tu@correo.com">
          </div>
          <div class="field">
            <label for="login-pass">Contraseña</label>
            <input class="input" id="login-pass" type="password" required placeholder="••••••••">
          </div>
          <button type="submit" class="btn btn-primary btn-block">Iniciar sesión ${ICONS.arrowRight}</button>
          <div class="auth-links">
            <button type="button" class="text-link" data-auth-mode="reset">¿Olvidaste tu contraseña?</button>
            <button type="button" class="text-link text-link-crimson" data-auth-mode="register">Activar mi acceso</button>
          </div>
        </form>
      `;
    } else if (mode === "register") {
      formHtml = `
        <form id="auth-register-form" autocomplete="on">
          <div class="field">
            <label for="reg-name">Tu nombre</label>
            <input class="input" id="reg-name" type="text" required placeholder="Ej. Mario">
          </div>
          <div class="field">
            <label for="reg-email">Correo de compra</label>
            <input class="input" id="reg-email" type="email" required placeholder="tu@correo.com">
          </div>
          <div class="field">
            <label for="reg-code">Código de acceso ${CFG.apiEndpoint ? "(opcional si compraste con este correo)" : "(Whop / compra)"}</label>
            <input class="input" id="reg-code" type="text" ${CFG.apiEndpoint ? "" : "required"} placeholder="Ej. SED-XXXX-XXXX" style="text-transform:uppercase;">
            <p class="helper-text">${CFG.apiEndpoint ? "Si tu compra ya fue aprobada con este correo, se activa automáticamente." : "Usa tu código de compra para desbloquear la app."}${CFG.allowDemoAccess ? ` Código de prueba: <strong>${esc(CFG.demoHintCode)}</strong>` : ""}</p>
          </div>
          <div class="field">
            <label for="reg-pass">Crea una contraseña</label>
            <input class="input" id="reg-pass" type="password" minlength="6" required placeholder="Mínimo 6 caracteres">
          </div>
          <button type="submit" class="btn btn-primary btn-block">Crear cuenta y entrar ${ICONS.arrowRight}</button>
          <div class="auth-links">
            <a class="text-link" href="${esc(CFG.checkoutUrl)}" target="_blank" rel="noopener">¿Aún no tienes acceso? Adquiérelo</a>
            <button type="button" class="text-link" data-auth-mode="login">Ya tengo cuenta</button>
          </div>
        </form>
      `;
    } else {
      if (state.resetStep === 1) {
        formHtml = `
          <form id="auth-reset-step1">
            <div class="field">
              <label for="reset-email">Correo registrado</label>
              <input class="input" id="reset-email" type="email" required placeholder="tu@correo.com" value="${esc(state.resetEmail)}">
            </div>
            <p class="helper-text" style="margin-bottom:14px;">Verificaremos tu cuenta para cambiar tu contraseña usando tu licencia única o un código temporal de recuperación de soporte.</p>
            <button type="submit" class="btn btn-primary btn-block">Continuar ${ICONS.arrowRight}</button>
            <div class="auth-links">
              <button type="button" class="text-link" data-auth-mode="login">← Volver a iniciar sesión</button>
            </div>
          </form>
        `;
      } else {
        formHtml = `
          <form id="auth-reset-step2">
            <p class="helper-text" style="margin-bottom:12px;">Cuenta: <strong>${esc(state.resetEmail)}</strong></p>
            <div class="field">
              <label for="reset-code">Código de acceso original (o código de verificación)</label>
              <input class="input" id="reset-code" type="text" required placeholder="SEDUCTOR-VIP" style="text-transform:uppercase;">
            </div>
            <div class="field">
              <label for="reset-new-pass">Nueva contraseña</label>
              <input class="input" id="reset-new-pass" type="password" minlength="6" required placeholder="Mínimo 6 caracteres">
            </div>
            <button type="submit" class="btn btn-primary btn-block">Guardar nueva contraseña</button>
            <div class="auth-links">
              <button type="button" class="text-link" data-auth-mode="login">← Cancelar</button>
            </div>
          </form>
        `;
      }
    }

    const demoBlock = CFG.allowDemoAccess
      ? `
        <div class="auth-divider">o prueba la experiencia</div>
        <button type="button" id="btn-demo-login" class="btn btn-secondary btn-block">Explorar en modo demo</button>
      `
      : "";

    const googleModalHtml = state.showGoogleModal
      ? `
        <div class="modal-backdrop" id="google-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="google-modal-heading">
          <div class="google-modal">
            <div class="google-modal-head">
              <span class="google-modal-title" id="google-modal-heading">${ICONS.google} Continuar con Google</span>
              <button type="button" class="google-modal-close" id="btn-google-modal-close" aria-label="Cerrar">${ICONS.close}</button>
            </div>
            <p class="helper-text" style="margin-bottom:6px;">Vista previa local. Selecciona una cuenta de prueba para comprobar el flujo completo de Google:</p>

            <div class="google-account-list">
              <button type="button" class="google-account-item" data-mock-google="mario.google@gmail.com|Mario López">
                <span class="google-avatar">M</span>
                <span class="google-user-meta">
                  <strong>Mario López</strong>
                  <span>mario.google@gmail.com</span>
                </span>
              </button>
              <button type="button" class="google-account-item" data-mock-google="carlos.demo@gmail.com|Carlos Rivera">
                <span class="google-avatar" style="background:#3F3F46;">C</span>
                <span class="google-user-meta">
                  <strong>Carlos Rivera</strong>
                  <span>carlos.demo@gmail.com</span>
                </span>
              </button>
            </div>

            <form id="google-mock-form">
              <div class="field" style="margin-bottom:10px;">
                <label for="google-mock-email">O usa otro correo Gmail de prueba</label>
                <input class="input" id="google-mock-email" type="email" required placeholder="tu.nombre@gmail.com">
              </div>
              <button type="submit" class="btn btn-primary btn-block btn-sm">Continuar con este correo</button>
            </form>

            <p class="helper-text" style="margin-top:12px;">Para activar OAuth 2.0 real, pega tu <strong>googleClientId</strong> en <code>js/auth-config.js</code>.</p>
          </div>
        </div>
      `
      : "";

    root.innerHTML = `
      <div class="split-screen">
        <div class="split-left">
          <div class="brand-stack">
            <img class="brand-mark" src="assets/logo-mark.svg" alt="Seductor">
            <span class="brand-word">${esc(CFG.brandName)}</span>
          </div>

          <h1 class="auth-title">Acceso privado<br>para miembros.</h1>
          <p class="auth-subtitle">Solo las personas con licencia activa pueden ingresar al entrenamiento de 30 días y al simulador.</p>

          <div class="lock-badge">${ICONS.lock} Área protegida</div>

          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab ${mode === "login" ? "active" : ""}" data-auth-mode="login">Iniciar sesión</button>
            <button type="button" class="auth-tab ${mode === "register" ? "active" : ""}" data-auth-mode="register">Registro</button>
            <button type="button" class="auth-tab ${mode === "reset" ? "active" : ""}" data-auth-mode="reset">Recuperar</button>
          </div>

          ${alertHtml}
          ${googleBlockHtml}
          ${formHtml}
          ${demoBlock}

          <div style="margin-top:20px;font-size:12.5px;color:var(--text-dim);display:flex;flex-wrap:wrap;gap:14px;align-items:center;">
            <a href="${window.location.protocol === "file:" ? "landing.html" : "/"}" class="text-link">← Presentación</a>
            <a href="${window.location.protocol === "file:" ? "privacidad.html" : "/privacidad"}" class="text-link">Privacidad</a>
            <a href="${window.location.protocol === "file:" ? "terminos.html" : "/terminos"}" class="text-link">Términos</a>
          </div>
        </div>
        <div class="split-right">
          <img src="assets/hero-onboarding.jpg" alt="Seductor editorial">
        </div>
      </div>
      ${googleModalHtml}
    `;

    bindAuthEvents();
    mountGoogleSignIn();
  }

  function bindAuthEvents() {
    root.querySelectorAll("[data-auth-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.authMode = btn.getAttribute("data-auth-mode");
        state.authAlert = null;
        state.resetStep = 1;
        render();
      });
    });

    const loginForm = document.getElementById("auth-login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const pass = document.getElementById("login-pass").value;

        if (CFG.apiEndpoint) {
          try {
            const res = await fetch(CFG.apiEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "login", email, password: pass })
            });
            const payload = await res.json();
            if (!res.ok || !payload.ok) {
              state.authAlert = { type: "error", msg: payload.error || "No se pudo iniciar sesión." };
              render();
              return;
            }
            startSession(payload.user.email, payload.user.name, payload.user.accessCode, false, {
              provider: payload.user.provider || "email",
              picture: payload.user.picture || "",
              token: payload.token || ""
            });
            return;
          } catch {
            state.authAlert = { type: "error", msg: "Error de conexión con el servidor de acceso." };
            render();
            return;
          }
        }

        const users = getUsers();
        const record = users[email];
        if (!record) {
          state.authAlert = { type: "error", msg: "No encontramos una cuenta con ese correo. Regístrate con tu código de compra." };
          render();
          return;
        }
        const hash = await hashPassword(`${email}:${pass}`);
        if (record.passwordHash !== hash) {
          state.authAlert = { type: "error", msg: "Contraseña incorrecta. Verifica o usa la opción de recuperar." };
          render();
          return;
        }
        startSession(record.email, record.name, record.accessCode, false);
      });
    }

    const regForm = document.getElementById("auth-register-form");
    if (regForm) {
      regForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim().toLowerCase();
        const code = document.getElementById("reg-code").value.trim().toUpperCase();
        const pass = document.getElementById("reg-pass").value;

        if (CFG.apiEndpoint) {
          try {
            const res = await fetch(CFG.apiEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "register", name, email, code, password: pass })
            });
            const payload = await res.json();
            if (!res.ok || !payload.ok) {
              state.authAlert = { type: "error", msg: payload.error || "Código inválido o error en el registro." };
              render();
              return;
            }
            startSession(payload.user.email, payload.user.name, code, false, {
              provider: payload.user.provider || "email",
              picture: payload.user.picture || "",
              token: payload.token || ""
            });
            trackMetaEvent("CompleteRegistration", { content_name: "Seductor Email" });
            return;
          } catch {
            state.authAlert = { type: "error", msg: "No pudimos validar tu licencia en el servidor." };
            render();
            return;
          }
        }

        const validCodes = CFG.validAccessCodes.map((c) => c.toUpperCase());
        if (!validCodes.includes(code)) {
          state.authAlert = { type: "error", msg: "Código de compra inválido. Verifica el correo de tu compra o prueba con SEDUCTOR-VIP." };
          render();
          return;
        }
        const users = getUsers();
        if (users[email]) {
          state.authAlert = { type: "error", msg: "Este correo ya está registrado. Inicia sesión." };
          render();
          return;
        }
        const passwordHash = await hashPassword(`${email}:${pass}`);
        users[email] = {
          email,
          name: name || email.split("@")[0],
          passwordHash,
          accessCode: code,
          createdAt: new Date().toISOString()
        };
        saveUsers(users);
        startSession(email, users[email].name, code, false);
        showToast("Acceso activado correctamente");
      });
    }

    const r1 = document.getElementById("auth-reset-step1");
    if (r1) {
      r1.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("reset-email").value.trim().toLowerCase();
        if (!CFG.apiEndpoint) {
          const users = getUsers();
          if (!users[email]) {
            state.authAlert = { type: "error", msg: "No encontramos una cuenta local con ese correo." };
            render();
            return;
          }
        }
        state.resetEmail = email;
        state.resetStep = 2;
        state.authAlert = { type: "info", msg: "Ingresa tu código de compra para confirmar tu identidad y crear una nueva contraseña." };
        render();
      });
    }

    const r2 = document.getElementById("auth-reset-step2");
    if (r2) {
      r2.addEventListener("submit", async (e) => {
        e.preventDefault();
        const code = document.getElementById("reset-code").value.trim().toUpperCase();
        const newPass = document.getElementById("reset-new-pass").value;

        if (CFG.apiEndpoint) {
          try {
            const res = await fetch(CFG.apiEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "reset", email: state.resetEmail, code, password: newPass })
            });
            const payload = await res.json();
            if (!res.ok || !payload.ok) {
              state.authAlert = { type: "error", msg: payload.error || "No se pudo actualizar la contraseña." };
              render();
              return;
            }
            state.authMode = "login";
            state.resetStep = 1;
            state.authAlert = { type: "success", msg: "Contraseña actualizada. Ya puedes iniciar sesión." };
            render();
            return;
          } catch {
            state.authAlert = { type: "error", msg: "Error de conexión al recuperar contraseña." };
            render();
            return;
          }
        }

        const users = getUsers();
        const record = users[state.resetEmail];
        const validCodes = CFG.validAccessCodes.map((c) => c.toUpperCase());
        if (!record || (record.accessCode !== code && !validCodes.includes(code))) {
          state.authAlert = { type: "error", msg: "El código de compra no coincide con esta cuenta." };
          render();
          return;
        }
        record.passwordHash = await hashPassword(`${state.resetEmail}:${newPass}`);
        saveUsers(users);
        state.authMode = "login";
        state.resetStep = 1;
        state.authAlert = { type: "success", msg: "Contraseña actualizada correctamente. Inicia sesión." };
        render();
      });
    }

    const demoBtn = document.getElementById("btn-demo-login");
    if (demoBtn) {
      demoBtn.addEventListener("click", () => {
        startSession("demo@seductor.pro", "Mario", "DEMO", true, { provider: "demo" });
        showToast("Modo demo activado");
      });
    }

    const googleAuthBtn = document.getElementById("btn-google-auth");
    if (googleAuthBtn) {
      googleAuthBtn.addEventListener("click", onGoogleFallbackClick);
    }

    const googleCodeForm = document.getElementById("google-code-form");
    if (googleCodeForm) {
      googleCodeForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = document.getElementById("google-access-code").value.trim().toUpperCase();
        const pending = state.pendingGoogleUser;
        if (!pending) return;
        processGoogleProfile(pending, pending.credential || "", code);
      });
    }

    const googleCancel = document.getElementById("btn-google-cancel");
    if (googleCancel) {
      googleCancel.addEventListener("click", () => {
        state.pendingGoogleUser = null;
        state.authAlert = null;
        render();
      });
    }

    const gModalClose = document.getElementById("btn-google-modal-close");
    if (gModalClose) {
      gModalClose.addEventListener("click", () => {
        state.showGoogleModal = false;
        render();
      });
    }

    const gModalBackdrop = document.getElementById("google-modal-backdrop");
    if (gModalBackdrop) {
      gModalBackdrop.addEventListener("click", (e) => {
        if (e.target === gModalBackdrop) {
          state.showGoogleModal = false;
          render();
        }
      });
    }

    root.querySelectorAll("[data-mock-google]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parts = btn.getAttribute("data-mock-google").split("|");
        processGoogleProfile({ email: parts[0], name: parts[1] || parts[0].split("@")[0], picture: "", sub: "mock-" + parts[0] }, "");
      });
    });

    const gMockForm = document.getElementById("google-mock-form");
    if (gMockForm) {
      gMockForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("google-mock-email").value.trim().toLowerCase();
        if (!email) return;
        const guess = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        processGoogleProfile({ email, name: guess, picture: "", sub: "mock-" + email }, "");
      });
    }
  }

  function startSession(email, name, accessCode, isDemo, meta) {
    const provider = (meta && meta.provider) || (isDemo ? "demo" : "email");
    const picture = (meta && meta.picture) || "";
    const token = (meta && meta.token) || "";
    state.session = { email, name, accessCode, isDemo, provider, picture, token };
    saveJSON(STORAGE_SESSION, state.session);
    state.data = loadUserData(email);
    if (!state.data.name && name) state.data.name = name;
    state.tempName = state.data.name || "";
    state.onboardingStep = "welcome";
    state.quizIndex = 0;
    state.quizAnswers = {};
    state.authAlert = null;
    state.pendingGoogleUser = null;
    state.showGoogleModal = false;
    state.view = "home";
    saveUserData();
    render();
    if (token) {
      pullRemoteProgress().then((updated) => {
        if (updated && state.session && state.session.email === email) render();
      });
    }
  }

  // =========================================================
  // RENDERIZADO: ONBOARDING & DIAGNÓSTICO (7 PREGUNTAS)
  // =========================================================
  function renderOnboarding() {
    let body = "";
    if (state.onboardingStep === "welcome") {
      body = `
        <div class="brand-stack">
          <img class="brand-mark" src="assets/logo-mark.svg" alt="Seductor">
          <span class="brand-word">${esc(CFG.brandName)}</span>
        </div>
        <h1 class="auth-title">La confianza<br>también se entrena.</h1>
        <p class="auth-subtitle">Responde siete preguntas y te decimos por dónde empezar.</p>
        <form id="onboarding-welcome-form">
          <div class="field">
            <label for="onb-name">¿Cómo te llamas?</label>
            <input class="input" id="onb-name" type="text" required placeholder="Tu nombre" value="${esc(state.tempName)}">
          </div>
          <button type="submit" class="btn btn-primary btn-block">Comenzar ${ICONS.arrowRight}</button>
        </form>
        <div style="margin-top:16px;text-align:center;">
          <button type="button" id="btn-sample-data" class="text-link">Explorar con datos de ejemplo</button>
        </div>
      `;
    } else if (state.onboardingStep === "quiz") {
      const qs = PROG.diagnosticQuestions;
      const q = qs[state.quizIndex];
      const pct = Math.round(((state.quizIndex + 1) / qs.length) * 100);
      const selectedIdx = state.quizAnswers[q.id];
      body = `
        <div class="brand" style="margin-bottom:26px;">
          <img class="brand-mark" src="assets/logo-mark.svg" alt="Seductor">
          <span class="brand-word">${esc(CFG.brandName)}</span>
        </div>
        <div class="diag-progress-wrap">
          <div class="diag-meta">
            <span>Pregunta ${state.quizIndex + 1} de ${qs.length}</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <h2 class="diag-question">${esc(q.title)}</h2>
        <div class="diag-options">
          ${q.options
            .map(
              (o, i) => `
              <button type="button" class="diag-option ${selectedIdx === i ? "selected" : ""}" data-q-opt="${i}">
                ${esc(o.text)}
              </button>
            `
            )
            .join("")}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:22px;">
          <button type="button" id="btn-quiz-back" class="btn btn-ghost btn-sm">${ICONS.arrowLeft} Atrás</button>
          <span class="helper-text" style="align-self:center;">Elige la que más se parezca a ti hoy</span>
        </div>
      `;
    } else {
      const p = state.data.diagnostic;
      const scenarioRec = SIM.scenarios.find((s) => s.id === p.recommendedScenarioId) || SIM.scenarios[0];
      body = `
        <p class="page-eyebrow" style="margin-bottom:6px;">${esc(state.data.name)}, este es tu punto de partida</p>
        <h1 class="auth-title" style="margin-top:0;">${esc(p.archetype)}</h1>
        <p class="auth-subtitle" style="margin-bottom:14px;">${esc(p.summary)}</p>

        <div class="profile-card">
          ${CFG.dimensions
            .map((d) => {
              const val = p.scores[d.id];
              return `
                <div class="dim-row">
                  <div class="dim-head">
                    <strong>${esc(d.label)}</strong>
                    <span>${esc(getLevelTag(val))}</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${val}%"></div></div>
                </div>
              `;
            })
            .join("")}
          <div class="dim-foot">Nivel de timidez: <strong>${esc(p.shyness)}</strong></div>
        </div>

        <p style="font-size:14px;font-weight:700;margin:0 0 10px;">Te recomendamos empezar así</p>
        <div class="rec-list">
          <div class="rec-item">${ICONS.route}<span>Día 1: Identifica tus inseguridades</span></div>
          <div class="rec-item">${ICONS.academy}<span>Módulo: ${esc(p.recommendedModuleTitle)}</span></div>
          <div class="rec-item">${ICONS.sim}<span>Simulador: ${esc(scenarioRec.title)}</span></div>
        </div>

        <button type="button" id="btn-enter-app" class="btn btn-primary btn-block">Entrar a Seductor ${ICONS.arrowRight}</button>
      `;
    }

    root.innerHTML = `
      <div class="split-screen">
        <div class="split-left">${body}</div>
        <div class="split-right">
          <img src="assets/hero-onboarding.jpg" alt="Seductor editorial">
        </div>
      </div>
    `;

    const wForm = document.getElementById("onboarding-welcome-form");
    if (wForm) {
      wForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("onb-name").value.trim();
        state.tempName = name || "Usuario";
        state.data.name = state.tempName;
        saveUserData();
        state.onboardingStep = "quiz";
        state.quizIndex = 0;
        render();
      });
    }

    const sampleBtn = document.getElementById("btn-sample-data");
    if (sampleBtn) {
      sampleBtn.addEventListener("click", () => {
        state.data.name = state.tempName || state.data.name || "Mario";
        state.data.diagnostic = computeDiagnosticProfile({ q1: 1, q2: 1, q3: 1, q4: 1, q5: 1, q6: 0, q7: 1 });
        state.data.onboarded = true;
        if (state.data.xp === 0) state.data.xp = 15;
        saveUserData();
        showToast("Perfil de ejemplo cargado");
        render();
      });
    }

    root.querySelectorAll("[data-q-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-q-opt"));
        const q = PROG.diagnosticQuestions[state.quizIndex];
        state.quizAnswers[q.id] = idx;
        if (state.quizIndex < PROG.diagnosticQuestions.length - 1) {
          state.quizIndex += 1;
          render();
        } else {
          state.data.diagnostic = computeDiagnosticProfile(state.quizAnswers);
          saveUserData();
          state.onboardingStep = "result";
          render();
        }
      });
    });

    const backBtn = document.getElementById("btn-quiz-back");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (state.quizIndex > 0) state.quizIndex -= 1;
        else state.onboardingStep = "welcome";
        render();
      });
    }

    const enterBtn = document.getElementById("btn-enter-app");
    if (enterBtn) {
      enterBtn.addEventListener("click", () => {
        state.data.onboarded = true;
        saveUserData();
        state.view = "home";
        render();
      });
    }
  }

  // =========================================================
  // RENDERIZADO: APP SHELL & 9 VISTAS
  // =========================================================
  const NAV_ITEMS = [
    { id: "home", label: "Inicio", icon: "home" },
    { id: "transform", label: "Mi transformación", icon: "route" },
    { id: "academy", label: "Academia", icon: "academy" },
    { id: "simulator", label: "Simulador", icon: "sim" },
    { id: "bank", label: "Banco de conversaciones", icon: "bank" },
    { id: "manual", label: "Manual de citas", icon: "manual" },
    { id: "missions", label: "Misiones", icon: "mission" },
    { id: "progress", label: "Mi progreso", icon: "progress" },
    { id: "profile", label: "Perfil", icon: "profile" }
  ];

  function renderAppShell() {
    const rank = getRank(state.data.xp);
    const nextRank = getNextRank(state.data.xp);
    const rankPct = nextRank
      ? Math.min(100, Math.round(((state.data.xp - rank.minXp) / (nextRank.minXp - rank.minXp)) * 100))
      : 100;

    let mainHtml = "";
    switch (state.view) {
      case "home": mainHtml = renderHome(); break;
      case "transform": mainHtml = renderTransform(); break;
      case "academy": mainHtml = renderAcademy(); break;
      case "simulator": mainHtml = renderSimulator(); break;
      case "bank": mainHtml = renderBank(); break;
      case "manual": mainHtml = renderManual(); break;
      case "missions": mainHtml = renderMissions(); break;
      case "progress": mainHtml = renderProgress(); break;
      case "profile": mainHtml = renderProfile(); break;
      default: mainHtml = renderHome();
    }

    root.innerHTML = `
      <div class="mobile-bar">
        <div class="brand">
          <img class="brand-mark" src="assets/logo-mark.svg" alt="Seductor" style="width:24px;height:24px;">
          <span class="brand-word" style="font-size:20px;">${esc(CFG.brandName)}</span>
        </div>
        <button type="button" class="mobile-menu-btn" id="btn-mobile-menu" aria-label="Abrir menú">${ICONS.menu}</button>
      </div>
      <div class="sidebar-backdrop ${state.mobileMenuOpen ? "open" : ""}" id="sidebar-backdrop"></div>
      <div class="app-shell">
        <aside class="sidebar ${state.mobileMenuOpen ? "open" : ""}" id="sidebar">
          <div class="sidebar-head">
            <div class="brand">
              <img class="brand-mark" src="assets/logo-mark.svg" alt="Seductor">
              <span class="brand-word">${esc(CFG.brandName)}</span>
            </div>
            <button type="button" class="sidebar-close" id="btn-sidebar-close" aria-label="Cerrar menú">${ICONS.close}</button>
          </div>
          <nav class="nav-list" aria-label="Navegación principal">
            ${NAV_ITEMS.map(
              (item) => `
              <button type="button" class="nav-item ${state.view === item.id ? "active" : ""}" data-nav="${item.id}">
                ${ICONS[item.icon]}
                <span>${esc(item.label)}</span>
              </button>`
            ).join("")}
          </nav>
          <div class="sidebar-foot">
            <div class="rank-row">
              <span class="rank-name">${esc(rank.name)}</span>
              <span class="rank-xp">${state.data.xp} XP</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${rankPct}%"></div></div>
          </div>
        </aside>
        <main class="main-content">${mainHtml}</main>
      </div>
    `;

    bindShellEvents();
    bindViewEvents();
  }

  function bindShellEvents() {
    root.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-nav");
        state.view = target;
        state.activeDay = null;
        state.activeModuleId = null;
        state.activeLessonId = null;
        if (target !== "simulator") state.activeScenarioId = null;
        state.mobileMenuOpen = false;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const menuBtn = document.getElementById("btn-mobile-menu");
    const closeBtn = document.getElementById("btn-sidebar-close");
    const backdrop = document.getElementById("sidebar-backdrop");
    if (menuBtn) menuBtn.addEventListener("click", () => { state.mobileMenuOpen = true; render(); });
    if (closeBtn) closeBtn.addEventListener("click", () => { state.mobileMenuOpen = false; render(); });
    if (backdrop) backdrop.addEventListener("click", () => { state.mobileMenuOpen = false; render(); });
  }

  // 1) INICIO
  function renderHome() {
    const nextDayNum = getNextDayNumber();
    const nextDay = PROG.days.find((d) => d.day === nextDayNum) || PROG.days[0];
    const doneDays = state.data.completedDays.length;
    const fiesta = SIM.scenarios[0];
    const nextMission = PROG.missions.find((m) => !state.data.completedMissions.includes(m.id)) || PROG.missions[0];

    const homeMods = PROG.academyModules.slice(0, 4);

    return `
      <div class="hero-card">
        <div class="hero-card-media">
          <img src="${esc(fiesta.image)}" alt="Practica antes de vivirlo">
        </div>
        <div class="hero-card-body">
          <h2>Practica antes de vivirlo</h2>
          <p>${esc(fiesta.context)}</p>
          <div class="hero-card-actions">
            <button type="button" class="btn btn-secondary" data-open-scenario="fiesta">${ICONS.sim} Simular: una fiesta</button>
            <button type="button" class="text-link" data-nav="simulator">Ver los siete escenarios ›</button>
          </div>
        </div>
      </div>

      <div class="quick-grid">
        <button type="button" class="quick-card" data-open-day="${nextDay.day}">
          <div>
            <span class="quick-tag">Día ${nextDay.day} de 30 · ${doneDays} completados</span>
            <h3>${esc(nextDay.title)}</h3>
            <p>${esc(nextDay.duration)} · +${nextDay.xp} XP</p>
          </div>
          ${ICONS.chevronRight}
        </button>
        <button type="button" class="quick-card" data-nav="missions">
          <div>
            <span class="quick-tag">Misión destacada · ${esc(nextMission.level)}</span>
            <h3>${esc(nextMission.title)}</h3>
            <p>${esc(nextMission.desc)}</p>
          </div>
          ${ICONS.chevronRight}
        </button>
      </div>

      <div class="section-row">
        <h2 class="section-title">Academia Seductor</h2>
        <button type="button" class="text-link" data-nav="academy">Ver todo ›</button>
      </div>
      <div class="module-grid">
        ${homeMods
          .map((m) => {
            const prog = getModuleProgress(m);
            const recLabel = state.data.diagnostic && state.data.diagnostic.recommendedModuleId === m.id ? "Recomendado para ti. " : "";
            return `
            <button type="button" class="module-card" data-open-module="${esc(m.id)}">
              <img src="${esc(m.image)}" alt="${esc(m.title)}">
              <div class="module-card-content">
                <h3>${esc(m.title)}</h3>
                <p>${esc(recLabel + m.description)}</p>
                <div class="module-prog-row">
                  <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
                  <span>${prog.pct}%</span>
                </div>
              </div>
            </button>`;
          })
          .join("")}
      </div>
    `;
  }

  // 2) MI TRANSFORMACIÓN (30 DÍAS)
  function renderTransform() {
    if (state.activeDay) {
      const d = PROG.days.find((item) => item.day === state.activeDay);
      const stage = PROG.stages.find((s) => s.id === d.stageId);
      const isDone = state.data.completedDays.includes(d.day);
      const note = state.data.dayNotes[d.day] || "";
      const hasNext = d.day < 30;
      return `
        <div class="reader-wrap">
          <button type="button" class="back-btn" id="btn-back-transform">${ICONS.arrowLeft} Mi transformación</button>
          <div class="reader-banner"><img src="${esc(stage.image)}" alt="${esc(stage.title)}"></div>
          <p class="page-eyebrow">Día ${d.day} · ${esc(stage.title)}</p>
          <h1 class="page-title" style="margin-bottom:18px;">${esc(d.title)}</h1>
          <div class="reader-body">
            ${d.lesson.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>

          <div class="action-box">
            <div class="action-box-head">${ICONS.edit}<span>Ejercicio práctico</span></div>
            <p>${esc(d.exercise)}</p>
            <textarea class="textarea" id="day-note-input" placeholder="Escribe aquí tu reflexión (se guarda automáticamente en tu navegador)...">${esc(note)}</textarea>
            <p class="helper-text" id="note-status" style="margin-top:6px;">${note ? "Guardado localmente." : "Sin notas aún."}</p>
          </div>

          <div class="action-box">
            <div class="action-box-head">${ICONS.mission}<span>Misión de hoy</span></div>
            <p>${esc(d.mission)}</p>
          </div>

          <div class="reader-actions">
            <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-primary"}" id="btn-toggle-day" data-day="${d.day}">
              ${isDone ? `${ICONS.check} Completado (+${d.xp} XP)` : `Marcar como completado`}
            </button>
            ${hasNext ? `<button type="button" class="btn btn-secondary" data-open-day="${d.day + 1}">Día siguiente ${ICONS.arrowRight}</button>` : ""}
          </div>
        </div>
      `;
    }

    const doneCount = state.data.completedDays.length;
    const nextNum = getNextDayNumber();

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Mi transformación</h1>
          <p class="page-desc">Treinta días, seis etapas. Avanza a tu ritmo: lo que cuenta es volver.</p>
        </div>
      </div>

      <div class="days-strip-card">
        <div class="days-strip-head">
          <span>Tu recorrido</span>
          <strong>${doneCount} de 30 días</strong>
        </div>
        <div class="days-blocks">
          ${PROG.days
            .map((d) => {
              const cls = state.data.completedDays.includes(d.day)
                ? "done"
                : d.day === nextNum
                ? "current"
                : "";
              return `<button type="button" class="day-block ${cls}" title="Día ${d.day}: ${esc(d.title)}" data-open-day="${d.day}"></button>`;
            })
            .join("")}
        </div>
      </div>

      ${PROG.stages
        .map((st) => {
          const stageDays = PROG.days.filter((d) => d.stageId === st.id);
          return `
            <section class="stage-card">
              <div class="stage-media">
                <img src="${esc(st.image)}" alt="${esc(st.title)}">
                <div>
                  <span class="stage-range">${esc(st.range)}</span>
                  <h3>${esc(st.title)}</h3>
                  <p>${esc(st.description)}</p>
                </div>
              </div>
              <div class="lesson-list">
                ${stageDays
                  .map((d) => {
                    const isDone = state.data.completedDays.includes(d.day);
                    const isCurrent = !isDone && d.day === nextNum;
                    return `
                      <button type="button" class="lesson-row ${isDone ? "done" : ""} ${isCurrent ? "current" : ""}" data-open-day="${d.day}">
                        <span class="lesson-num">${isDone ? ICONS.check : d.day}</span>
                        <span class="lesson-info">
                          <span class="lesson-title">${esc(d.title)}</span>
                          <span class="lesson-sub">${isCurrent ? "Tu siguiente paso" : esc(d.duration)}</span>
                        </span>
                        <span class="lesson-chevron">${ICONS.chevronRight}</span>
                      </button>
                    `;
                  })
                  .join("")}
              </div>
            </section>
          `;
        })
        .join("")}
    `;
  }

  // 3) ACADEMIA
  function renderAcademy() {
    if (state.activeModuleId && state.activeLessonId) {
      const mod = PROG.academyModules.find((m) => m.id === state.activeModuleId);
      const lesson = mod.lessons.find((l) => l.id === state.activeLessonId);
      const idx = mod.lessons.findIndex((l) => l.id === lesson.id);
      const nextLesson = mod.lessons[idx + 1];
      const isDone = state.data.completedLessons.includes(lesson.id);

      return `
        <div class="reader-wrap">
          <button type="button" class="back-btn" id="btn-back-module">${ICONS.arrowLeft} ${esc(mod.title)}</button>
          <p class="page-eyebrow">Lección ${idx + 1} de ${mod.lessons.length} · ${esc(lesson.duration)}</p>
          <h1 class="page-title" style="margin-bottom:20px;">${esc(lesson.title)}</h1>
          <div class="reader-body">
            ${lesson.content.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>
          <div class="action-box" style="border-color:var(--crimson-border);">
            <div class="action-box-head">${ICONS.award}<span>Idea clave</span></div>
            <p style="font-weight:600;color:var(--text);">${esc(lesson.takeaway)}</p>
          </div>
          <div class="reader-actions">
            <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-primary"}" id="btn-complete-lesson" data-lesson-id="${esc(lesson.id)}">
              ${isDone ? `${ICONS.check} Lección completada` : "Completar lección (+15 XP)"}
            </button>
            ${nextLesson ? `<button type="button" class="btn btn-secondary" data-open-lesson="${esc(nextLesson.id)}">Siguiente lección ${ICONS.arrowRight}</button>` : ""}
          </div>
        </div>
      `;
    }

    if (state.activeModuleId) {
      const mod = PROG.academyModules.find((m) => m.id === state.activeModuleId);
      const prog = getModuleProgress(mod);
      return `
        <div class="reader-wrap">
          <button type="button" class="back-btn" id="btn-back-academy">${ICONS.arrowLeft} Academia</button>
          <div class="reader-banner"><img src="${esc(mod.image)}" alt="${esc(mod.title)}"></div>
          <h1 class="page-title">${esc(mod.title)}</h1>
          <p class="page-desc" style="margin-bottom:18px;">${esc(mod.description)}</p>
          <div class="module-prog-row" style="margin-bottom:24px;">
            <div class="progress-track" style="height:6px;"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
            <span>${prog.pct}%</span>
          </div>
          <div class="action-box" style="padding:10px 14px;">
            <div class="lesson-list">
              ${mod.lessons
                .map((l, i) => {
                  const isDone = state.data.completedLessons.includes(l.id);
                  return `
                    <button type="button" class="lesson-row ${isDone ? "done" : ""}" data-open-lesson="${esc(l.id)}">
                      <span class="lesson-num">${isDone ? ICONS.check : i + 1}</span>
                      <span class="lesson-info">
                        <span class="lesson-title">${esc(l.title)}</span>
                        <span class="lesson-sub">${esc(l.duration)}</span>
                      </span>
                      <span class="lesson-chevron">${ICONS.chevronRight}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Academia Seductor</h1>
          <p class="page-desc">Seis módulos prácticos con 24 lecciones directas y accionables.</p>
        </div>
      </div>
      <div class="module-grid module-grid-3">
        ${PROG.academyModules
          .map((m) => {
            const prog = getModuleProgress(m);
            return `
              <button type="button" class="module-card" data-open-module="${esc(m.id)}">
                <img src="${esc(m.image)}" alt="${esc(m.title)}">
                <div class="module-card-content">
                  <h3>${esc(m.title)}</h3>
                  <p>${esc(m.description)}</p>
                  <div class="module-prog-row">
                    <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
                    <span>${prog.pct}%</span>
                  </div>
                </div>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  // 4) SIMULADOR
  function startScenario(id) {
    state.activeScenarioId = id;
    state.view = "simulator";
    state.simTurn = 0;
    state.simHistory = [];
    state.simPendingFeedback = null;
    state.simScore = 0;
    state.simDone = false;
    render();
  }

  function formatPhrase(txt) {
    return txt.replace(/\{name\}/g, state.data.name || "Mario");
  }

  function renderSimulator() {
    if (state.activeScenarioId) {
      const sc = SIM.scenarios.find((s) => s.id === state.activeScenarioId);
      const turn = sc.turns[state.simTurn];
      const totalTurns = sc.turns.length;

      let footHtml = "";
      if (state.simDone) {
        const maxScore = totalTurns * 100;
        const pct = Math.round((state.simScore / maxScore) * 100);
        footHtml = `
          <div style="text-align:center;padding:8px 0;">
            <p class="page-eyebrow" style="margin-bottom:6px;">Escenario completado</p>
            <h3 style="margin:0 0 6px;font-size:22px;">Puntaje: ${pct}%</h3>
            <p class="helper-text" style="margin-bottom:16px;">Buen entrenamiento. Repetirlo te ayuda a internalizar el ritmo natural.</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btn-sim-restart">${ICONS.refresh} Repetir escenario</button>
              <button type="button" class="btn btn-secondary" id="btn-sim-back">Ver todos los escenarios</button>
            </div>
          </div>
        `;
      } else if (state.simPendingFeedback) {
        const fb = state.simPendingFeedback;
        footHtml = `
          <div class="feedback-card feedback-${esc(fb.quality)}" style="margin-bottom:12px;">
            <strong>${esc(fb.feedbackTitle)}</strong>
            <p>${esc(fb.feedback)}</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${fb.quality === "bad" ? `<button type="button" class="btn btn-secondary" id="btn-sim-retry">Probar otra respuesta</button>` : ""}
            <button type="button" class="btn btn-primary" id="btn-sim-continue">Continuar ${ICONS.arrowRight}</button>
          </div>
        `;
      } else {
        footHtml = `
          <p class="chat-prompt">${esc(turn.prompt)}</p>
          <div class="chat-options">
            ${turn.options
              .map(
                (o, i) => `
                <button type="button" class="chat-opt" data-sim-opt="${i}">
                  ${esc(formatPhrase(o.text))}
                </button>`
              )
              .join("")}
          </div>
        `;
      }

      const historyHtml = state.simHistory
        .map((item) => {
          if (item.type === "her") return `<div class="msg msg-her">${esc(item.text)}</div>`;
          if (item.type === "me") return `<div class="msg msg-me">${esc(item.text)}</div>`;
          if (item.type === "feedback") {
            return `<div class="feedback-card feedback-${esc(item.quality)}"><strong>${esc(item.title)}</strong><p>${esc(item.text)}</p></div>`;
          }
          return "";
        })
        .join("");

      const currentIncoming =
        !state.simDone && turn && turn.incoming && !state.simHistory.some((h) => h.turn === state.simTurn && h.type === "her-init")
          ? `<div class="msg msg-her">${esc(turn.incoming)}</div>`
          : "";

      return `
        <div>
          <button type="button" class="back-btn" id="btn-sim-back">${ICONS.arrowLeft} Escenarios</button>
          <div class="chat-shell">
            <div class="chat-head">
              <div class="chat-person">
                <img class="chat-avatar" src="${esc(sc.image)}" alt="${esc(sc.person)}">
                <div>
                  <strong>${esc(sc.person)}, ${sc.age}</strong>
                  <span>${esc(sc.title)} · ${Math.min(state.simTurn + 1, totalTurns)} de ${totalTurns}</span>
                </div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-sim-restart" title="Reiniciar">${ICONS.refresh}</button>
            </div>
            <div class="chat-body" id="chat-body">
              <div class="chat-context">${esc(sc.context)}</div>
              ${historyHtml}
              ${currentIncoming}
            </div>
            <div class="chat-foot">${footHtml}</div>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Simulador de conversaciones</h1>
          <p class="page-desc">Entrena tus respuestas en siete escenarios reales antes de vivirlos. Cada decisión te da feedback inmediato.</p>
        </div>
      </div>
      <div class="scenario-grid">
        ${SIM.scenarios
          .map((sc) => {
            const best = state.data.completedScenarios[sc.id];
            return `
              <button type="button" class="scenario-card" data-open-scenario="${esc(sc.id)}">
                <div class="scenario-card-img">
                  <img src="${esc(sc.image)}" alt="${esc(sc.title)}">
                  <span class="scenario-pill ${best != null ? "done" : ""}">${best != null ? `${best}% mejor` : esc(sc.level)}</span>
                </div>
                <div class="scenario-card-body">
                  <h3>${esc(sc.title)}</h3>
                  <p>${esc(sc.subtitle)} · ${esc(sc.person)}, ${sc.age}</p>
                  <div class="scenario-meta">
                    <span>${sc.turns.length} turnos</span>
                    <span>+${sc.xpReward} XP</span>
                  </div>
                </div>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  // 5) BANCO DE CONVERSACIONES
  function renderBank() {
    const categories = ["Todas", "Favoritas", ...Array.from(new Set(SIM.conversationBank.map((i) => i.category)))];
    const query = state.bankSearch.trim().toLowerCase();
    const list = SIM.conversationBank.filter((item) => {
      if (state.bankCategory === "Favoritas" && !state.data.favorites.includes(item.id)) return false;
      if (state.bankCategory !== "Todas" && state.bankCategory !== "Favoritas" && item.category !== state.bankCategory) return false;
      if (query) {
        const hay = `${item.phrase} ${item.context} ${item.why} ${item.category}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Banco de conversaciones</h1>
          <p class="page-desc">Frases para inspirarte. Cámbialas hasta que suenen a ti.</p>
        </div>
      </div>

      <div class="toolbar">
        <input type="search" class="input search-input" id="bank-search" placeholder="Buscar por palabra o contexto..." value="${esc(state.bankSearch)}">
        <span class="helper-text">${list.length} frases disponibles</span>
      </div>

      <div class="chips">
        ${categories
          .map(
            (c) => `<button type="button" class="chip ${state.bankCategory === c ? "active" : ""}" data-bank-cat="${esc(c)}">${esc(c)}${c === "Favoritas" ? ` (${state.data.favorites.length})` : ""}</button>`
          )
          .join("")}
      </div>

      <div class="phrase-grid">
        ${list.length
          ? list
              .map((item) => {
                const fav = state.data.favorites.includes(item.id);
                return `
                  <article class="phrase-card">
                    <div class="phrase-cat">
                      <span>${esc(item.category)}</span>
                      <span style="color:var(--text-dim);font-weight:500;text-transform:none;">${esc(item.context)}</span>
                    </div>
                    <p class="phrase-text">“${esc(item.phrase)}”</p>
                    <p class="phrase-why"><strong>Por qué funciona:</strong> ${esc(item.why)}</p>
                    <div class="phrase-actions">
                      <button type="button" class="btn btn-secondary btn-sm" data-copy-phrase="${esc(item.id)}">${ICONS.copy} Copiar</button>
                      <button type="button" class="btn ${fav ? "btn-primary" : "btn-ghost"} btn-sm" data-fav-phrase="${esc(item.id)}">${fav ? ICONS.heartFill : ICONS.heart} ${fav ? "Guardada" : "Guardar"}</button>
                    </div>
                  </article>
                `;
              })
              .join("")
          : `<div class="info-card"><p>No encontramos frases con ese filtro. Prueba otra categoría o búsqueda.</p></div>`}
      </div>
    `;
  }

  // 6) MANUAL DE CITAS
  function renderManual() {
    const tab = state.manualTab;
    const dm = PROG.datingManual;
    let content = "";

    if (tab === "antes") {
      content = `
        <h2 class="section-title" style="margin-bottom:6px;">${esc(dm.antes.title)}</h2>
        <p class="page-desc" style="margin-bottom:18px;">${esc(dm.antes.subtitle)}</p>
        <div class="checklist">
          ${dm.antes.checklist
            .map((c) => {
              const checked = state.data.checklist.includes(c.id);
              return `
                <label class="check-item ${checked ? "checked" : ""}">
                  <input type="checkbox" data-chk="${esc(c.id)}" ${checked ? "checked" : ""}>
                  <span>${esc(c.text)}</span>
                </label>
              `;
            })
            .join("")}
        </div>
        <div class="info-grid">
          ${dm.antes.tips.map((t) => `<div class="info-card"><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p></div>`).join("")}
        </div>
      `;
    } else if (tab === "durante" || tab === "despues") {
      const sec = dm[tab];
      content = `
        <h2 class="section-title" style="margin-bottom:6px;">${esc(sec.title)}</h2>
        <p class="page-desc" style="margin-bottom:18px;">${esc(sec.subtitle)}</p>
        <div class="info-grid">
          ${sec.sections.map((s) => `<div class="info-card"><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></div>`).join("")}
        </div>
      `;
    } else {
      content = `
        <h2 class="section-title" style="margin-bottom:6px;">${esc(dm.ideas.title)}</h2>
        <p class="page-desc" style="margin-bottom:18px;">${esc(dm.ideas.subtitle)}</p>
        <div class="info-grid">
          ${dm.ideas.cards
            .map(
              (c) => `
              <div class="info-card">
                <div class="idea-badges">
                  <span class="pill pill-crimson">Presupuesto: ${esc(c.budget)}</span>
                  <span class="pill">${esc(c.time)}</span>
                </div>
                <h3>${esc(c.name)}</h3>
                <p>${esc(c.desc)}</p>
              </div>`
            )
            .join("")}
        </div>
      `;
    }

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Manual de citas</h1>
          <p class="page-desc">Una guía práctica para preparar, disfrutar y dar seguimiento a tus encuentros.</p>
        </div>
      </div>
      <div class="tabs">
        <button type="button" class="tab-btn ${tab === "antes" ? "active" : ""}" data-manual-tab="antes">Antes</button>
        <button type="button" class="tab-btn ${tab === "durante" ? "active" : ""}" data-manual-tab="durante">Durante</button>
        <button type="button" class="tab-btn ${tab === "despues" ? "active" : ""}" data-manual-tab="despues">Después</button>
        <button type="button" class="tab-btn ${tab === "ideas" ? "active" : ""}" data-manual-tab="ideas">Ideas</button>
      </div>
      ${content}
    `;
  }

  // 7) MISIONES
  function renderMissions() {
    const levels = ["Todas", "Principiante", "Intermedio", "Avanzado"];
    const filtered = PROG.missions.filter((m) => state.missionFilter === "Todas" || m.level === state.missionFilter);

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Misiones reales</h1>
          <p class="page-desc">Retos graduales para llevar la teoría al mundo real y sumar evidencia propia.</p>
        </div>
      </div>
      <div class="chips">
        ${levels
          .map((lv) => `<button type="button" class="chip ${state.missionFilter === lv ? "active" : ""}" data-mission-filter="${esc(lv)}">${esc(lv)}</button>`)
          .join("")}
      </div>
      <div class="mission-grid">
        ${filtered
          .map((m) => {
            const done = state.data.completedMissions.includes(m.id);
            const note = state.data.missionNotes[m.id] || "";
            return `
              <article class="mission-card ${done ? "done" : ""}">
                <div class="mission-head">
                  <span class="pill ${done ? "pill-success" : "pill-crimson"}">${esc(m.level)} · +${m.xp} XP</span>
                  <button type="button" class="btn ${done ? "btn-secondary" : "btn-primary"} btn-sm" data-toggle-mission="${esc(m.id)}">
                    ${done ? `${ICONS.check} Lograda` : "Completar"}
                  </button>
                </div>
                <h3>${esc(m.title)}</h3>
                <p>${esc(m.desc)}</p>
                <div class="mission-tip"><strong>Clave:</strong> ${esc(m.tip)}</div>
                <textarea class="textarea" style="min-height:66px;font-size:13px;" data-mission-note="${esc(m.id)}" placeholder="Nota opcional: ¿cómo te fue?">${esc(note)}</textarea>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  // 8) MI PROGRESO
  function renderProgress() {
    const rank = getRank(state.data.xp);
    const nextRank = getNextRank(state.data.xp);
    const totalLessons = PROG.academyModules.reduce((acc, m) => acc + m.lessons.length, 0);
    const doneScenarios = Object.keys(state.data.completedScenarios).length;
    const rankPct = nextRank
      ? Math.min(100, Math.round(((state.data.xp - rank.minXp) / (nextRank.minXp - rank.minXp)) * 100))
      : 100;

    const diag = state.data.diagnostic ? state.data.diagnostic.scores : { soltura: 25, rechazo: 25, confianza: 25, experiencia: 25, conversacion: 25 };
    const bonus = Math.min(45, Math.round(state.data.xp / 20));

    const badges = [
      { title: "Primer paso", desc: "Completa el Día 1", unlocked: state.data.completedDays.includes(1) },
      { title: "En movimiento", desc: "Completa 5 días seguidos", unlocked: state.data.completedDays.length >= 5 },
      { title: "Mente clara", desc: "Completa 3 lecciones de Academia", unlocked: state.data.completedLessons.length >= 3 },
      { title: "Entrenado", desc: "Termina un escenario del Simulador", unlocked: doneScenarios >= 1 },
      { title: "Versátil", desc: "Completa 3 escenarios distintos", unlocked: doneScenarios >= 3 },
      { title: "En la cancha", desc: "Cumple 3 misiones reales", unlocked: state.data.completedMissions.length >= 3 },
      { title: "Coleccionista", desc: "Guarda 3 frases favoritas", unlocked: state.data.favorites.length >= 3 },
      { title: "Estándar propio", desc: "Alcanza 400 XP", unlocked: state.data.xp >= 400 }
    ];

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Mi progreso</h1>
          <p class="page-desc">Rango actual: <strong>${esc(rank.name)}</strong>${nextRank ? ` · Te faltan ${nextRank.minXp - state.data.xp} XP para ${esc(nextRank.name)}` : " · Alcanzaste el rango máximo"}.</p>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Experiencia total</div>
          <div class="kpi-value">${state.data.xp}</div>
          <div class="kpi-sub">XP acumulados</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Ruta 30 días</div>
          <div class="kpi-value">${state.data.completedDays.length}/30</div>
          <div class="kpi-sub">días completados</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Academia</div>
          <div class="kpi-value">${state.data.completedLessons.length}/${totalLessons}</div>
          <div class="kpi-sub">lecciones vistas</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Simulador</div>
          <div class="kpi-value">${doneScenarios}/${SIM.scenarios.length}</div>
          <div class="kpi-sub">escenarios superados</div>
        </div>
      </div>

      <div class="profile-card" style="margin-top:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong>Avance hacia ${nextRank ? esc(nextRank.name) : "maestría"}</strong>
          <span class="helper-text">${rankPct}%</span>
        </div>
        <div class="progress-track" style="height:8px;margin-bottom:22px;"><div class="progress-fill" style="width:${rankPct}%"></div></div>
        <h3 style="font-size:15.5px;margin:0 0 14px;">Evolución estimada por área</h3>
        ${CFG.dimensions
          .map((d) => {
            const base = diag[d.id] || 25;
            const current = Math.min(100, base + bonus);
            return `
              <div class="dim-row">
                <div class="dim-head">
                  <strong>${esc(d.label)}</strong>
                  <span>Inicio: ${base}% → Actual: ${current}%</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${current}%"></div></div>
              </div>
            `;
          })
          .join("")}
      </div>

      <h2 class="section-title" style="margin:26px 0 14px;">Insignias</h2>
      <div class="badge-grid">
        ${badges
          .map(
            (b) => `
            <div class="badge-card ${b.unlocked ? "unlocked" : ""}">
              <div class="badge-icon">${ICONS.award}</div>
              <strong>${esc(b.title)}</strong>
              <span>${esc(b.desc)}</span>
            </div>`
          )
          .join("")}
      </div>
    `;
  }

  // 9) PERFIL
  function renderProfile() {
    const isGoogle = state.session.provider === "google";
    const licenseLabel = state.session.isDemo ? "Modo demo" : `Licencia activa (${state.session.accessCode})`;
    const linkedBlock = isGoogle
      ? `
        ${renderGoogleUserCard({ name: state.data.name, email: state.session.email, picture: state.session.picture }, "Vinculada")}
        <p class="helper-text" style="margin:-6px 0 14px;">Cuenta vinculada con Google — puedes entrar en un clic.</p>
      `
      : "";
    return `
      <div class="reader-wrap">
        <div class="page-header">
          <div>
            <h1 class="page-title">Perfil y cuenta</h1>
            <p class="page-desc">Gestiona tus datos, tu diagnóstico inicial y tu sesión.</p>
          </div>
        </div>

        <div class="action-box">
          <div class="action-box-head">${ICONS.profile}<span>Información personal</span></div>
          ${linkedBlock}
          <form id="profile-name-form">
            <div class="field">
              <label for="prof-name">Nombre visible</label>
              <input class="input" id="prof-name" type="text" required value="${esc(state.data.name)}">
            </div>
            <div class="field">
              <label>Correo</label>
              <input class="input" type="text" value="${esc(state.session.email)}" disabled style="opacity:0.7;">
            </div>
            <div class="field">
              <label>Estado de acceso</label>
              <input class="input" type="text" value="${esc(licenseLabel)}" disabled style="opacity:0.7;">
            </div>
            <button type="submit" class="btn btn-primary btn-sm">Guardar nombre</button>
          </form>
        </div>

        <div class="action-box">
          <div class="action-box-head">${ICONS.refresh}<span>Configuración del plan</span></div>
          <p>Puedes repetir el diagnóstico de 7 preguntas en cualquier momento o reiniciar todo tu avance local.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-redo-diag">Repetir diagnóstico</button>
            <button type="button" class="btn btn-danger btn-sm" id="btn-reset-progress">Reiniciar progreso</button>
          </div>
        </div>

        <div class="action-box">
          <div class="action-box-head">${ICONS.lock}<span>Sesión</span></div>
          <p>Al cerrar sesión, el candado volverá a pedir tu correo y contraseña. Tu progreso seguirá guardado en este navegador.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-logout">Cerrar sesión</button>
        </div>
      </div>
    `;
  }

  // EVENTOS DE CADA VISTA
  function bindViewEvents() {
    root.querySelectorAll("[data-open-day]").forEach((el) => {
      el.addEventListener("click", () => {
        state.view = "transform";
        state.activeDay = Number(el.getAttribute("data-open-day"));
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    root.querySelectorAll("[data-open-module]").forEach((el) => {
      el.addEventListener("click", () => {
        state.view = "academy";
        state.activeModuleId = el.getAttribute("data-open-module");
        state.activeLessonId = null;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    root.querySelectorAll("[data-open-lesson]").forEach((el) => {
      el.addEventListener("click", () => {
        state.activeLessonId = el.getAttribute("data-open-lesson");
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    root.querySelectorAll("[data-open-scenario]").forEach((el) => {
      el.addEventListener("click", () => startScenario(el.getAttribute("data-open-scenario")));
    });

    const backTransform = document.getElementById("btn-back-transform");
    if (backTransform) backTransform.addEventListener("click", () => { state.activeDay = null; render(); });

    const noteInput = document.getElementById("day-note-input");
    if (noteInput) {
      noteInput.addEventListener("input", () => {
        state.data.dayNotes[state.activeDay] = noteInput.value;
        saveUserData();
        const st = document.getElementById("note-status");
        if (st) st.textContent = "Guardado localmente.";
      });
    }

    const toggleDay = document.getElementById("btn-toggle-day");
    if (toggleDay) {
      toggleDay.addEventListener("click", () => {
        const dayNum = Number(toggleDay.getAttribute("data-day"));
        const dObj = PROG.days.find((x) => x.day === dayNum);
        const idx = state.data.completedDays.indexOf(dayNum);
        if (idx === -1) {
          state.data.completedDays.push(dayNum);
          addXp(dObj.xp, `Día ${dayNum} completado`);
        } else {
          state.data.completedDays.splice(idx, 1);
          saveUserData();
        }
        render();
      });
    }

    const backAcademy = document.getElementById("btn-back-academy");
    if (backAcademy) backAcademy.addEventListener("click", () => { state.activeModuleId = null; render(); });
    const backModule = document.getElementById("btn-back-module");
    if (backModule) backModule.addEventListener("click", () => { state.activeLessonId = null; render(); });

    const completeLesson = document.getElementById("btn-complete-lesson");
    if (completeLesson) {
      completeLesson.addEventListener("click", () => {
        const lid = completeLesson.getAttribute("data-lesson-id");
        if (!state.data.completedLessons.includes(lid)) {
          state.data.completedLessons.push(lid);
          addXp(15, "Lección completada");
          render();
        }
      });
    }

    // Simulador
    const simBack = document.getElementById("btn-sim-back");
    if (simBack) simBack.addEventListener("click", () => { state.activeScenarioId = null; render(); });
    const simRestart = document.getElementById("btn-sim-restart");
    if (simRestart) simRestart.addEventListener("click", () => startScenario(state.activeScenarioId));

    root.querySelectorAll("[data-sim-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-sim-opt"));
        const sc = SIM.scenarios.find((s) => s.id === state.activeScenarioId);
        const turn = sc.turns[state.simTurn];
        const opt = turn.options[idx];
        if (turn.incoming && !state.simHistory.some((h) => h.turn === state.simTurn && h.type === "her-init")) {
          state.simHistory.push({ type: "her", text: turn.incoming, turn: state.simTurn, init: true });
        }
        // Marcador interno para evitar duplicado
        if (turn.incoming && !state.simHistory.some((h) => h.turn === state.simTurn && h.type === "her-init")) {
          state.simHistory.push({ type: "her-init", turn: state.simTurn });
        }
        state.simHistory.push({ type: "me", text: formatPhrase(opt.text), turn: state.simTurn });
        state.simHistory.push({ type: "her", text: opt.reply, turn: state.simTurn });
        state.simPendingFeedback = opt;
        render();
        const cb = document.getElementById("chat-body");
        if (cb) cb.scrollTop = cb.scrollHeight;
      });
    });

    const simRetry = document.getElementById("btn-sim-retry");
    if (simRetry) {
      simRetry.addEventListener("click", () => {
        // Quitar los últimos 2 mensajes (me + her) de este turno
        state.simHistory = state.simHistory.filter((h) => h.turn !== state.simTurn || h.type === "her-init" || h.init);
        state.simPendingFeedback = null;
        render();
      });
    }

    const simCont = document.getElementById("btn-sim-continue");
    if (simCont) {
      simCont.addEventListener("click", () => {
        const sc = SIM.scenarios.find((s) => s.id === state.activeScenarioId);
        const q = state.simPendingFeedback.quality;
        state.simScore += q === "best" ? 100 : q === "ok" ? 65 : 25;
        state.simPendingFeedback = null;
        if (state.simTurn < sc.turns.length - 1) {
          state.simTurn += 1;
        } else {
          state.simDone = true;
          const pct = Math.round((state.simScore / (sc.turns.length * 100)) * 100);
          const prev = state.data.completedScenarios[sc.id];
          if (prev == null) {
            state.data.completedScenarios[sc.id] = pct;
            addXp(sc.xpReward, `Escenario "${sc.title}" superado`);
          } else if (pct > prev) {
            state.data.completedScenarios[sc.id] = pct;
            saveUserData();
            showToast(`Nuevo récord en "${sc.title}": ${pct}%`);
          }
        }
        render();
        const cb = document.getElementById("chat-body");
        if (cb) cb.scrollTop = cb.scrollHeight;
      });
    }

    // Banco de conversaciones
    const bSearch = document.getElementById("bank-search");
    if (bSearch) {
      bSearch.addEventListener("input", () => {
        state.bankSearch = bSearch.value;
        const pos = bSearch.selectionStart;
        render();
        const nextInput = document.getElementById("bank-search");
        if (nextInput) {
          nextInput.focus();
          try { nextInput.setSelectionRange(pos, pos); } catch {}
        }
      });
    }

    root.querySelectorAll("[data-bank-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bankCategory = btn.getAttribute("data-bank-cat");
        render();
      });
    });

    root.querySelectorAll("[data-copy-phrase]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const item = SIM.conversationBank.find((i) => i.id === btn.getAttribute("data-copy-phrase"));
        if (!item) return;
        try {
          await navigator.clipboard.writeText(item.phrase);
          showToast("Frase copiada al portapapeles");
        } catch {
          showToast("Copia manualmente: " + item.phrase.slice(0, 28) + "...");
        }
      });
    });

    root.querySelectorAll("[data-fav-phrase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-fav-phrase");
        const idx = state.data.favorites.indexOf(id);
        if (idx === -1) {
          state.data.favorites.push(id);
          showToast("Guardada en favoritas");
        } else {
          state.data.favorites.splice(idx, 1);
        }
        saveUserData();
        render();
      });
    });

    // Manual de citas
    root.querySelectorAll("[data-manual-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.manualTab = btn.getAttribute("data-manual-tab");
        render();
      });
    });

    root.querySelectorAll("[data-chk]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-chk");
        if (cb.checked && !state.data.checklist.includes(id)) state.data.checklist.push(id);
        if (!cb.checked) state.data.checklist = state.data.checklist.filter((x) => x !== id);
        saveUserData();
        render();
      });
    });

    // Misiones
    root.querySelectorAll("[data-mission-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.missionFilter = btn.getAttribute("data-mission-filter");
        render();
      });
    });

    root.querySelectorAll("[data-toggle-mission]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-mission");
        const m = PROG.missions.find((x) => x.id === id);
        const idx = state.data.completedMissions.indexOf(id);
        if (idx === -1) {
          state.data.completedMissions.push(id);
          addXp(m.xp, `Misión "${m.title}" lograda`);
        } else {
          state.data.completedMissions.splice(idx, 1);
          saveUserData();
        }
        render();
      });
    });

    root.querySelectorAll("[data-mission-note]").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.data.missionNotes[ta.getAttribute("data-mission-note")] = ta.value;
        saveUserData();
      });
    });

    // Perfil
    const profForm = document.getElementById("profile-name-form");
    if (profForm) {
      profForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const newName = document.getElementById("prof-name").value.trim();
        if (!newName) return;
        state.data.name = newName;
        state.session.name = newName;
        saveUserData();
        saveJSON(STORAGE_SESSION, state.session);
        showToast("Nombre actualizado");
        render();
      });
    }

    const redoDiag = document.getElementById("btn-redo-diag");
    if (redoDiag) {
      redoDiag.addEventListener("click", () => {
        state.data.onboarded = false;
        state.onboardingStep = "quiz";
        state.quizIndex = 0;
        state.quizAnswers = {};
        saveUserData();
        render();
      });
    }

    const resetProg = document.getElementById("btn-reset-progress");
    if (resetProg) {
      resetProg.addEventListener("click", () => {
        if (!window.confirm("¿Seguro que quieres reiniciar todo tu progreso local?")) return;
        const keepName = state.data.name;
        const keepDiag = state.data.diagnostic;
        state.data = defaultUserData(keepName);
        state.data.onboarded = Boolean(keepDiag);
        state.data.diagnostic = keepDiag;
        saveUserData();
        showToast("Progreso reiniciado");
        render();
      });
    }

    const logoutBtn = document.getElementById("btn-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        if (window.google && window.google.accounts && window.google.accounts.id && typeof window.google.accounts.id.disableAutoSelect === "function") {
          try { window.google.accounts.id.disableAutoSelect(); } catch {}
        }
        if (CFG.logoutEndpoint) {
          fetch(CFG.logoutEndpoint, { method: "POST", credentials: "same-origin" }).catch(() => {});
        }
        localStorage.removeItem(STORAGE_SESSION);
        state.session = null;
        state.data = null;
        state.pendingGoogleUser = null;
        state.showGoogleModal = false;
        state.authMode = "login";
        state.authAlert = null;
        render();
      });
    }
  }

  function render() {
    if (!state.session) {
      renderAuthGate();
      return;
    }
    if (!state.data.onboarded) {
      renderOnboarding();
      return;
    }
    renderAppShell();
  }

  // Inicialización
  (async function init() {
    await loadRuntimeConfig();
    const saved = loadJSON(STORAGE_SESSION, null);

    // Verificar sesión contra el servidor si hay API (soporta cookie HttpOnly y revocación inmediata)
    if (CFG.meEndpoint && (!saved || !saved.isDemo)) {
      try {
        const headers = {};
        if (saved && saved.token) headers.Authorization = `Bearer ${saved.token}`;
        const res = await fetch(CFG.meEndpoint, { credentials: "same-origin", headers });
            if (res.ok) {
          const payload = await res.json();
          if (payload && payload.ok && payload.authenticated !== false && payload.user) {
            state.session = {
              email: payload.user.email,
              name: payload.user.name,
              accessCode: payload.user.accessCode || payload.user.licenseId || "",
              isDemo: false,
              provider: payload.user.provider || "email",
              picture: payload.user.picture || "",
              token: (saved && saved.token) || ""
            };
            saveJSON(STORAGE_SESSION, state.session);
            state.data = loadUserData(state.session.email);
            state.tempName = state.data.name || state.session.name || "";
            if (CFG.progressEndpoint) {
              const updated = await pullRemoteProgress();
              if (updated && state.data) state.tempName = state.data.name || state.session.name || "";
            }
            render();
            return;
          }
          if (payload && payload.ok && payload.authenticated === false) {
            localStorage.removeItem(STORAGE_SESSION);
            state.session = null;
            state.data = null;
            render();
            return;
          }
        } else if (res.status === 403 || res.status === 401) {
          const payload = await res.json().catch(() => ({}));
          localStorage.removeItem(STORAGE_SESSION);
          state.session = null;
          state.data = null;
          if (payload && payload.revoked) {
            state.authAlert = { type: "error", msg: payload.error || "Tu acceso fue revocado o reembolsado." };
          }
          render();
          return;
        }
      } catch {
        // Fallback temporal a sesión local si no hay red
      }
    }

    if (saved && saved.email) {
      if (saved.isDemo && !CFG.allowDemoAccess) {
        localStorage.removeItem(STORAGE_SESSION);
      } else {
        state.session = saved;
        state.data = loadUserData(saved.email);
        state.tempName = state.data.name || saved.name || "";
      }
    }
    render();
  })();
})();
