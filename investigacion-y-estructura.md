# Investigación y Estructura de la Mini App: **Seductor**

> Documento generado siguiendo el paso a paso del video de **María del Mar | Apps con IA** (*"Revelé EN VIVO cómo crear una MINI APP GANADORA desde cero con CLAUDE"*, [youtu.be/Gzqd3_KrieM](https://youtu.be/Gzqd3_KrieM)).

---

## Paso 1: Investigación de Nicho y Referente en Amazon

- **Plataforma investigada:** Amazon Kindle / eBooks más vendidos en español.
- **Libro base encontrado:** *De tímido a seductor* — Giovanni Amato (~227 páginas, colección de 4 títulos enfocados en seducción, habilidades sociales y desarrollo personal masculino).
- **Otros nichos evaluados en el video:**
  - *El hombre más rico de Babilonia* (finanzas personales)
  - *Nunca mientas* / *Psicología oscura* (comportamiento humano)
  - *El arte de la seducción* (atracción y habilidades sociales)
- **Por qué se eligió este nicho:**
  1. Dolor agudo y claro: hombres tímidos o inseguros que desean seguridad, presencia y soltura social real.
  2. Validación de mercado: múltiples libros del mismo autor vendiéndose activamente con reseñas positivas (*"No necesitas frases perfectas, necesitas seguridad, presencia, acción"*).
  3. Identidad visual validada en las portadas ganadoras: contraste fuerte en **negro, rojo carmesí y blanco**.

### Índice / Capítulos extraídos del libro referente
1. Introducción: antes de empezar
2. Comprende el motivo de tu timidez
3. Vamos a cambiar la mentalidad
4. ¿Quieres ser un lobo o un cordero?
5. El poder de ser tú mismo (lleva una vida única)
6. Arquetipos sociales: alfa, beta y sigma (energía auténtica)
7. La apariencia del seductor
8. La energía masculina
9. La clave para ser seductor
10. El arte de iniciar una conversación (y sostenerla hasta la cita)

---

## Paso 2: Conversión del Libro en App de Entrenamiento Social

En lugar de crear un PDF/eBook estático dividido en capítulos, la investigación transforma el conocimiento en una **aplicación interactiva de entrenamiento diario**:

- **Nombre de la app:** **Seductor**
- **Propuesta de valor:** *"La confianza también se entrena."*
- **Dominio sugerido (económico para validar MVP):** `seductor.pro` (también `seductor.online`, `seductor.app`, `seductor.cloud`).
- **Paleta de marca (derivada del branding ganador):**
  - Fondo principal: `#09090B` (Negro carbón profundo)
  - Superficies: `#121217` / `#1B1B22`
  - Acento primario: `#E11D48` / `#DC2626` (Rojo carmesí)
  - Texto principal: `#FAFAFA` (Blanco nítido)
  - Feedback pedagógico del simulador: verde (`#10B981` excelente), ámbar (`#F59E0B` correcta pero mejorable), rojo (`#EF4444` mejor evitarla).

### Arquitectura de Módulos (MVP Funcional)
1. **Candado de Acceso Privado (`app.html`)**
   - Inicio de sesión
   - Registro de compradores (validación de código Whop/Hotmart — demo: `SEDUCTOR2026`)
   - Recuperación de contraseña
2. **Onboarding Diagnóstico (7 preguntas)**
   - Evalúa 5 dimensiones: *Soltura social*, *Manejo del rechazo*, *Confianza personal*, *Experiencia social*, *Conversaciones*.
   - Asigna un perfil inicial (*Reservado con potencial*, *Observador estratégico*, *Conector en ascenso* o *Presencia magnética*) y una recomendación para el Día 1.
3. **Mi Transformación (Ruta de 30 Días)**
   - 4 fases semanales (Mentalidad → Presencia y Apertura → Conversación y Coqueteo → Acción y Citas).
   - Cada día incluye: enfoque, ejercicio práctico interactivo (con guardado en `localStorage`), misión real diaria y XP.
4. **Academia del Seductor**
   - 6 módulos alineados con los capítulos del libro y 12 lecciones accionables (incluyendo *"Tu crítico interno no es un juez"*).
5. **Simulador de Seducción**
   - 7 escenarios exactos de conversación tipo chat interactivo:
     1. Una fiesta (Daniela, fila del hielo, humor ligero, baile e invitación a café)
     2. Una cafetería
     3. El gimnasio
     4. Aplicación de citas
     5. Instagram
     6. Primera cita
     7. Una mujer con sus amigas
   - 3 niveles de respuesta (`bad`, `ok`, `best`) con retroalimentación inmediata y opción de reintentar respuestas erróneas.
6. **Banco de Conversaciones**
   - 24+ frases reales por categoría con nota de adaptación y sistema de favoritos.
7. **Manual de Citas**
   - Guías *Antes*, *Durante* y *Después* de la cita + checklist interactivo pre-cita.
8. **Mi Progreso**
   - Estadísticas en vivo: nivel, XP, racha diaria, % de la ruta de 30 días, lecciones completadas, puntajes del simulador y opción de reiniciar progreso o repetir el test diagnóstico.

---

## Paso 3: Embudo de Venta y Despliegue

- **Landing Page de Ventas (`index.html`):** Estructura de alta conversión con hero + mockup visual, contraste antes/después, vista de módulos, testimonios, oferta/precio con botón configurable de checkout (Whop / Hotmart) y FAQ.
- **Alojamiento recomendado:**
  - **Gratis:** Cloudflare Pages (subida directa de la carpeta `Seductor`).
  - **Alternativa rápida:** Netlify Drop (arrastrar la carpeta `Seductor`).
- **Siguientes iteraciones post-validación:**
  - Conectar autenticación real y webhook de compra (Whop / Hotmart → Supabase Auth).
  - Conectar un modelo LLM en el simulador para modo libre de práctica.
  - Producir creativos para Meta Ads basados en los dolores del diagnóstico y el simulador.
