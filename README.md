# Seductor — Mini App de Entrenamiento Social

Aplicación web completa creada paso a paso siguiendo la estructura de entrenamiento social, diseño editorial oscuro (negro, carmesí y blanco), candado de acceso para compradores, simulador de conversaciones y landing page de ventas.

## Qué incluye esta carpeta

```text
Seductor/
├── server.js                # Servidor Node.js sin dependencias (auth, Google OAuth, progreso, estáticos)
├── package.json             # Manifiesto mínimo (Node >= 20, 0 dependencias)
├── Dockerfile               # Build ligero (node:22-alpine) listo para Coolify
├── docker-compose.yml       # Alternativa Compose con volumen persistente seductor_data
├── .env.example             # Plantilla de variables de entorno para Coolify
├── index.html               # App principal (Candado + Google → Diagnóstico → 9 secciones)
├── landing.html             # Landing page comercial lista para campañas / Meta Ads
├── css/                     # Estilos oscuros/carmesí responsive
├── js/                      # Configuración, 30 días, academia, simulador y motor JS
├── assets/                  # Logo oficial + isotipo SVG + fotografías editoriales propias
├── functions/api/auth.js    # Opcional: Cloudflare Pages Function
└── wrangler.jsonc           # Opcional: configuración Cloudflare Pages
```

## Cómo probarla en tu computador

1. **Con backend real (igual que en Coolify):**
   ```powershell
   cd "d:\AIGenioTech Global\Seductor"
   node server.js
   ```
   Luego abre:
   - App: `http://localhost:3000/` (o `/index.html`)
   - Landing: `http://localhost:3000/landing`
   - Healthcheck: `http://localhost:3000/health`
2. **Solo estática / doble clic:** También puedes abrir `index.html` o `landing.html` directamente (`file://`). Todos los scripts son clásicos (`window.*`).

### Códigos de acceso para probar el registro
- `SEDUCTOR-VIP`
- `SEDUCTOR-2026`
- `WHOP-ACCESS`

También tienes el botón **“Explorar en modo demo”** y el selector de vista previa de Google mientras `ALLOW_DEMO_ACCESS` esté activo y `GOOGLE_CLIENT_ID` vacío.

## Cómo desplegar en Coolify (recomendado)

1. **Sube la carpeta `Seductor`** a un repositorio en GitHub/GitLab (el `.gitignore` ya excluye `data/` y `.env`).
2. En **Coolify**, crea un nuevo recurso:
   - **New Resource → Application → tu repositorio Git**
   - **Build Pack:** `Dockerfile` (o `Docker Compose` usando `docker-compose.yml`)
   - **Ports Exposes:** `3000`
   - **Healthcheck Path:** `/health` (ya incluido en el `Dockerfile` y `docker-compose.yml`)
3. **Almacenamiento persistente (muy importante):**
   - En **Storages / Persistent Storage**, agrega un volumen montado en `/app/data`.
   - Aquí se guardan los usuarios (`users.json`), el secreto de sesión y el progreso sincronizado de cada cliente entre dispositivos.
4. **Variables de entorno en Coolify** (copia las de [.env.example](.env.example)):
   - `GOOGLE_CLIENT_ID`: tu OAuth 2.0 Web Client ID (`.apps.googleusercontent.com`).
   - `REQUIRE_CODE_FOR_GOOGLE`: `true` (pide código de compra solo la primera vez que alguien entra con Google) o `false` (entrada libre con Google).
   - `ACCESS_CODES`: tus códigos de compra separados por coma.
   - `ALLOW_DEMO_ACCESS`: `false` cuando ya salgas a vender.
   - `SESSION_SECRET`: cadena larga aleatoria.
   - `CHECKOUT_URL`, `PRICE_LABEL`, `PRICE_PERIOD`, `GUARANTEE_LABEL`, `SUPPORT_EMAIL`.
   - `HOME_PAGE`: `app` (muestra la app en `/`) o `landing` (muestra la landing en `/` y la app en `/app`).
5. **Dominio HTTPS y Google OAuth:**
   - Asigna tu dominio en Coolify (ej. `https://app.tudominio.com`) para que emita SSL automático.
   - En [Google Cloud Console](https://console.cloud.google.com/apis/credentials), crea un **ID de cliente de OAuth → Aplicación web** y agrega tu dominio exacto (`https://app.tudominio.com`) y `http://localhost:3000` en **Orígenes autorizados de JavaScript**.
   - Pega ese **Client ID** en la variable `GOOGLE_CLIENT_ID` de Coolify y haz **Redeploy**.

## Alternativa: Cloudflare Pages o Netlify

Si en algún momento prefieres hosting estático sin Docker, también incluye [wrangler.jsonc](wrangler.jsonc) y [functions/api/auth.js](functions/api/auth.js) para Cloudflare Pages (o arrastrar la carpeta a Netlify).
