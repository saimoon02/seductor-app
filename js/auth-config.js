/* Configuración global del candado de acceso y branding de Seductor.
 * Script clásico (sin ES modules) para funcionar también con doble clic (file://).
 */
window.SEDUCTOR_CONFIG = {
  brandName: "SEDUCTOR",
  tagline: "La confianza también se entrena.",
  // URL de checkout para ventas (Whop, Hotmart, Stripe Payment Link, etc.)
  checkoutUrl: "https://whop.com/",
  supportEmail: "soporte@seductor.pro",
  priceLabel: "USD $19",
  pricePeriod: "pago único · acceso de por vida",
  guaranteeLabel: "7 días de garantía total",

  // Cuando actives la función en Cloudflare Pages (functions/api/auth.js), cambia a "/api/auth"
  apiEndpoint: "",

  // Cambia a false antes de publicar en producción para cerrar completamente el modo demo
  allowDemoAccess: true,

  // Login con Google (Google Identity Services)
  // Pega aquí tu OAuth 2.0 Web Client ID de Google Cloud Console (ej. "123456-abc.apps.googleusercontent.com")
  googleClientId: "",
  // Si es true, la primera vez que alguien entra con Google debe ingresar un código de compra válido
  requireCodeForGoogle: true,

  // Códigos válidos en modo local (sin backend). Al usar /api/auth se validan en el servidor.
  validAccessCodes: [
    "SEDUCTOR-VIP",
    "SEDUCTOR-2026",
    "WHOP-ACCESS"
  ],

  // Clave maestra opcional para mostrar en pantalla de ayuda al desarrollador
  demoHintCode: "SEDUCTOR-VIP",

  // Rangos progresivos por XP
  ranks: [
    { name: "Principiante", minXp: 0, badge: "Inicio del camino" },
    { name: "Observador", minXp: 150, badge: "Lee el entorno" },
    { name: "Constante", minXp: 400, badge: "Actúa con ritmo" },
    { name: "Seguro", minXp: 800, badge: "Presencia firme" },
    { name: "Magnético", minXp: 1400, badge: "Atracción natural" },
    { name: "Seductor", minXp: 2200, badge: "Estándar propio" }
  ],

  // Etiquetas humanas para las 5 dimensiones del diagnóstico
  dimensions: [
    { id: "soltura", label: "Soltura social" },
    { id: "rechazo", label: "Manejo del rechazo" },
    { id: "confianza", label: "Confianza personal" },
    { id: "experiencia", label: "Experiencia social" },
    { id: "conversacion", label: "Conversación" }
  ]
};
