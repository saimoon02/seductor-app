"""Generador reproducible de los 10 creativos finales maquetados para Meta Ads (Seductor).
Salida:
  marketing/creativos/finales/
    - 01-feed-simulador-4x5.png (1080x1350)
    - 02-feed-conversacion-4x5.png (1080x1350)
    - 03-reel-portada-metodo-9x16.png (1080x1920)
    - 04-reel-portada-pdfs-9x16.png (1080x1920)
    - carrusel-primera-cita/slide-01.png .. slide-06.png (1080x1350)
"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter

BASE_DIR = r"d:\AIGenioTech Global\Seductor"
RAW_DIR = os.path.join(BASE_DIR, "marketing", "creativos")
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
OUT_DIR = os.path.join(RAW_DIR, "finales")
CAR_DIR = os.path.join(OUT_DIR, "carrusel-primera-cita")
FONTS_DIR = r"d:\AIGenioTech Global\Branding\v2\fonts"

os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(CAR_DIR, exist_ok=True)

# Paleta Seductor
BG = (8, 8, 10)
CRIMSON = (225, 29, 72)
CRIMSON_SOFT = (251, 113, 133)
WHITE = (248, 248, 250)
SOFT = (212, 212, 216)
MUTED = (161, 161, 170)
CARD = (17, 17, 22, 232)
CARD_BORDER = (52, 52, 64, 255)
GREEN = (34, 197, 94)
GREEN_BG = (20, 46, 30, 238)
GREEN_BORDER = (34, 197, 94, 190)


def font_bold(size):
    return ImageFont.truetype(os.path.join(FONTS_DIR, "Poppins-Bold.ttf"), size)


def font_semi(size):
    return ImageFont.truetype(os.path.join(FONTS_DIR, "Poppins-SemiBold.ttf"), size)


def font_med(size):
    return ImageFont.truetype(os.path.join(FONTS_DIR, "Poppins-Medium.ttf"), size)


def cover_resize(img, target_w, target_h, focus_y=0.35):
    src_w, src_h = img.size
    target_ratio = target_w / target_h
    src_ratio = src_w / src_h
    if src_ratio > target_ratio:
        new_h = target_h
        new_w = int(new_h * src_ratio)
    else:
        new_w = target_w
        new_h = int(new_w / src_ratio)
    img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
    left = (new_w - target_w) // 2
    max_top = max(0, new_h - target_h)
    top = int(max_top * focus_y)
    return img.crop((left, top, left + target_w, top + target_h))


def apply_vertical_gradient(base_rgba, top_alpha=215, top_end=0.38, bot_start=0.58, bot_alpha=235):
    w, h = base_rgba.size
    grad = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = grad.load()
    for y in range(h):
        yf = y / h
        a = 0
        if yf < top_end:
            t = 1 - (yf / top_end)
            a = max(a, int(top_alpha * (t ** 1.4)))
        if yf > bot_start:
            t = (yf - bot_start) / (1 - bot_start)
            a = max(a, int(bot_alpha * (t ** 1.25)))
        for x in range(w):
            px[x, y] = (8, 8, 10, a)
    return Image.alpha_composite(base_rgba, grad)


def wrap_text(draw, text, fnt, max_w):
    words = text.split()
    lines, cur = [], ""
    for word in words:
        trial = (cur + " " + word).strip()
        bbox = draw.textbbox((0, 0), trial, font=fnt)
        if bbox[2] - bbox[0] <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def draw_wrapped(draw, x, y, text, fnt, fill, max_w, line_gap=1.16, align="left"):
    lines = wrap_text(draw, text, fnt, max_w)
    cur_y = y
    for line in lines:
        bbox = draw.textbbox((0, 0), line, font=fnt)
        lw = bbox[2] - bbox[0]
        lh = bbox[3] - bbox[1]
        tx = x
        if align == "center":
            tx = x + (max_w - lw) // 2
        draw.text((tx, cur_y), line, font=fnt, fill=fill)
        cur_y += int(fnt.size * line_gap)
    return cur_y


def draw_vector_arrow(draw, x, y, size=18, color=WHITE, width=4):
    cy = y
    draw.line([x, cy, x + size, cy], fill=color, width=width)
    half = int(size * 0.44)
    draw.line([x + size - half, cy - half, x + size, cy], fill=color, width=width)
    draw.line([x + size - half, cy + half, x + size, cy], fill=color, width=width)


def draw_vector_check(draw, x, y, size=24, bg=CRIMSON, fg=WHITE):
    draw.ellipse([x, y, x + size, y + size], fill=bg)
    draw.line([x + size * 0.25, y + size * 0.52, x + size * 0.44, y + size * 0.72], fill=fg, width=3)
    draw.line([x + size * 0.44, y + size * 0.72, x + size * 0.76, y + size * 0.30], fill=fg, width=3)


def draw_pill(draw, x, y, text, fnt, bg=CRIMSON, fg=WHITE, pad_x=22, pad_y=10, border=None, arrow=False):
    bbox = draw.textbbox((0, 0), text, font=fnt)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    arrow_w = 34 if arrow else 0
    w = tw + pad_x * 2 + arrow_w
    h = th + pad_y * 2 + 4
    draw.rounded_rectangle([x, y, x + w, y + h], radius=h // 2, fill=bg, outline=border, width=2 if border else 0)
    draw.text((x + pad_x, y + pad_y - bbox[1] // 2), text, font=fnt, fill=fg)
    if arrow:
        draw_vector_arrow(draw, x + pad_x + tw + 12, y + h // 2, size=20, color=fg, width=4)
    return w, h


def draw_wordmark(draw, x, y, size=34):
    fnt = font_bold(size)
    # Mini flame bar accent
    draw.rounded_rectangle([x, y + 6, x + 8, y + size + 4], radius=4, fill=CRIMSON)
    draw.text((x + 18, y), "SEDUCTOR", font=fnt, fill=CRIMSON)


def draw_glow_circle(canvas, cx, cy, radius, color_rgb, alpha=60):
    overlay = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse([cx - radius, cy - radius, cx + radius, cy + radius], fill=(*color_rgb, alpha))
    overlay = overlay.filter(ImageFilter.GaussianBlur(radius // 2))
    return Image.alpha_composite(canvas, overlay)


# ------------------------------------------------------------
# 1) 01-feed-simulador-4x5.png (1080x1350)
# ------------------------------------------------------------
def build_01_feed_simulador():
    W, H = 1080, 1350
    bg = Image.open(os.path.join(RAW_DIR, "ad-01-simulador-4x5.jpg")).convert("RGB")
    bg = ImageEnhance.Contrast(bg).enhance(1.08)
    bg = cover_resize(bg, W, H, focus_y=0.30).convert("RGBA")
    bg = apply_vertical_gradient(bg, top_alpha=225, top_end=0.36, bot_start=0.56, bot_alpha=242)
    draw = ImageDraw.Draw(bg)

    draw_pill(draw, 72, 68, "MINI APP EN ESPAÑOL", font_semi(24), bg=(*CRIMSON, 235), fg=WHITE, pad_x=24, pad_y=11)
    y = draw_wrapped(draw, 72, 146, "La confianza también se entrena.", font_bold(70), WHITE, W - 144, line_gap=1.08)

    # Tarjeta mockup de feedback verde flotante
    cx1, cy1, cx2, cy2 = 72, 858, W - 72, 1068
    draw.rounded_rectangle([cx1, cy1, cx2, cy2], radius=24, fill=CARD, outline=CARD_BORDER, width=2)
    draw.text((cx1 + 32, cy1 + 26), "SIMULADOR · UNA FIESTA (TURNO 1/4)", font=font_semi(20), fill=MUTED)
    draw.rounded_rectangle([cx1 + 28, cy1 + 72, cx2 - 28, cy2 - 24], radius=16, fill=GREEN_BG, outline=GREEN_BORDER, width=2)
    draw.text((cx1 + 54, cy1 + 90), "Excelente respuesta", font=font_bold(28), fill=(134, 239, 172))
    draw.text((cx1 + 54, cy1 + 132), "Humor ligero + puente en común = conversación real.", font=font_med(24), fill=WHITE)

    # Footer de oferta
    draw.line([72, 1136, W - 72, 1136], fill=(60, 60, 72, 255), width=2)
    draw.text((72, 1166), "7 escenarios  ·  Ruta 30 días  ·  USD $19 pago único", font=font_semi(28), fill=SOFT)
    draw_wordmark(draw, 72, 1232, size=34)
    draw.text((W - 72 - 335, 1240), "seductor.neemias.site", font=font_med(26), fill=MUTED)

    bg.convert("RGB").save(os.path.join(OUT_DIR, "01-feed-simulador-4x5.png"), quality=95)


# ------------------------------------------------------------
# 2) 02-feed-conversacion-4x5.png (1080x1350)
# ------------------------------------------------------------
def build_02_feed_conversacion():
    W, H = 1080, 1350
    bg = Image.open(os.path.join(RAW_DIR, "ad-02-fiesta-contraste-4x5.jpg")).convert("RGB")
    bg = ImageEnhance.Contrast(bg).enhance(1.06)
    bg = cover_resize(bg, W, H, focus_y=0.22).convert("RGBA")
    bg = apply_vertical_gradient(bg, top_alpha=232, top_end=0.40, bot_start=0.58, bot_alpha=246)
    draw = ImageDraw.Draw(bg)

    draw_pill(draw, 72, 68, "CONVERSACIÓN REAL", font_semi(23), bg=(24, 24, 30, 220), fg=CRIMSON_SOFT, border=(*CRIMSON, 200))
    y = draw_wrapped(draw, 72, 144, "Menos frases memorizadas.", font_bold(64), WHITE, W - 144, line_gap=1.06)
    draw_wrapped(draw, 72, y + 6, "Más conversación real.", font_bold(64), CRIMSON_SOFT, W - 144, line_gap=1.06)

    # CTA inferior con contraste reforzado
    draw.text((72, 1028), "Practica fiestas, café, gym y primera cita antes de vivirlo.", font=font_semi(29), fill=WHITE)
    draw.text((72, 1082), "Sin suscripciones · Acceso inmediato en iPhone, Android o PC", font=font_med(24), fill=SOFT)
    draw_pill(draw, 72, 1152, "Simulador interactivo en español", font_bold(28), bg=CRIMSON, fg=WHITE, pad_x=32, pad_y=16, arrow=True)
    draw_wordmark(draw, W - 295, 1168, size=32)

    bg.convert("RGB").save(os.path.join(OUT_DIR, "02-feed-conversacion-4x5.png"), quality=95)


# ------------------------------------------------------------
# 3) 03-reel-portada-metodo-9x16.png (1080x1920)
# ------------------------------------------------------------
def build_03_reel_metodo():
    W, H = 1080, 1920
    bg = Image.open(os.path.join(RAW_DIR, "ad-03-reel-portada-9x16.jpg")).convert("RGB")
    bg = ImageEnhance.Contrast(bg).enhance(1.08)
    bg = cover_resize(bg, W, H, focus_y=0.28).convert("RGBA")
    bg = apply_vertical_gradient(bg, top_alpha=225, top_end=0.40, bot_start=0.68, bot_alpha=235)
    draw = ImageDraw.Draw(bg)

    # Safe zone Reels: top >= 240, bottom <= 1560
    draw_pill(draw, 84, 260, "SEDUCTOR · 5 MIN / DÍA", font_semi(26), bg=(*CRIMSON, 235), fg=WHITE, pad_x=26, pad_y=12)
    y = draw_wrapped(draw, 84, 354, "Para todo tienes método.", font_bold(76), WHITE, W - 168, line_gap=1.08)
    draw_wrapped(draw, 84, y + 8, "¿Y para conversar?", font_bold(76), CRIMSON_SOFT, W - 168, line_gap=1.08)

    draw.rounded_rectangle([84, 1380, W - 84, 1516], radius=22, fill=CARD, outline=CARD_BORDER, width=2)
    draw.text((120, 1408), "7 escenarios reales  ·  Ruta 30 días", font=font_bold(30), fill=WHITE)
    draw.text((120, 1456), "Sin PDFs aburridos  ·  Sin suscripción semanal", font=font_med(25), fill=SOFT)

    bg.convert("RGB").save(os.path.join(OUT_DIR, "03-reel-portada-metodo-9x16.png"), quality=95)


# ------------------------------------------------------------
# 4) 04-reel-portada-pdfs-9x16.png (1080x1920)
# ------------------------------------------------------------
def build_04_reel_pdfs():
    W, H = 1080, 1920
    bg = Image.open(os.path.join(RAW_DIR, "ad-03-reel-portada-9x16.jpg")).convert("RGB")
    bg = ImageEnhance.Brightness(bg).enhance(0.86)
    bg = ImageEnhance.Contrast(bg).enhance(1.16)
    bg = cover_resize(bg, W, H, focus_y=0.52).convert("RGBA")
    bg = apply_vertical_gradient(bg, top_alpha=235, top_end=0.42, bot_start=0.68, bot_alpha=240)
    bg = draw_glow_circle(bg, 220, 440, 260, CRIMSON, alpha=48)
    draw = ImageDraw.Draw(bg)

    draw_pill(draw, 84, 260, "ACCIÓN > TEORÍA", font_semi(26), bg=(24, 24, 30, 225), fg=CRIMSON_SOFT, border=(*CRIMSON, 210))
    y = draw_wrapped(draw, 84, 358, "Nadie aprende a nadar leyendo un PDF.", font_bold(74), WHITE, W - 168, line_gap=1.10)
    draw.text((84, y + 26), "Entrena conversaciones reales con feedback al instante.", font=font_semi(32), fill=SOFT)

    draw_pill(draw, 84, 1412, "PROBAR EL SIMULADOR", font_bold(30), bg=CRIMSON, fg=WHITE, pad_x=34, pad_y=18, arrow=True)

    bg.convert("RGB").save(os.path.join(OUT_DIR, "04-reel-portada-pdfs-9x16.png"), quality=95)


# ------------------------------------------------------------
# 5) CARRUSEL 6 LÁMINAS (1080x1350 c/u)
# ------------------------------------------------------------
def base_carousel_canvas(use_photo=None, focus_y=0.25):
    W, H = 1080, 1350
    if use_photo:
        img = Image.open(use_photo).convert("RGB")
        img = ImageEnhance.Brightness(img).enhance(0.55)
        img = cover_resize(img, W, H, focus_y=focus_y).convert("RGBA")
        img = apply_vertical_gradient(img, top_alpha=215, top_end=0.45, bot_start=0.50, bot_alpha=245)
    else:
        img = Image.new("RGBA", (W, H), (*BG, 255))
        img = draw_glow_circle(img, W - 160, 180, 320, CRIMSON, alpha=42)
        img = draw_glow_circle(img, 140, H - 160, 260, (120, 16, 42), alpha=38)
    return img


def draw_carousel_footer(draw, W, H, idx, total=6):
    # Barras de progreso del carrusel
    bar_w = 52
    gap = 10
    sx = 84
    sy = H - 96
    for i in range(1, total + 1):
        col = CRIMSON if i == idx else (58, 58, 70, 255)
        draw.rounded_rectangle([sx, sy, sx + bar_w, sy + 8], radius=4, fill=col)
        sx += bar_w + gap
    if idx < total:
        label = "Desliza"
        fnt = font_semi(26)
        bb = draw.textbbox((0, 0), label, font=fnt)
        lw = bb[2] - bb[0]
        tx = W - 84 - lw - 32
        draw.text((tx, H - 110), label, font=fnt, fill=SOFT)
        draw_vector_arrow(draw, tx + lw + 12, H - 90, size=18, color=SOFT, width=3)
    else:
        label = "seductor.neemias.site"
        fnt = font_semi(26)
        bb = draw.textbbox((0, 0), label, font=fnt)
        draw.text((W - 84 - (bb[2] - bb[0]), H - 110), label, font=fnt, fill=CRIMSON_SOFT)


def build_carousel():
    W, H = 1080, 1350

    # Slide 1: Portada
    c = base_carousel_canvas(os.path.join(RAW_DIR, "ad-02-fiesta-contraste-4x5.jpg"), focus_y=0.22)
    d = ImageDraw.Draw(c)
    draw_wordmark(d, 84, 78, size=32)
    draw_pill(d, 84, 610, "GUÍA PRÁCTICA · 5 MIN", font_semi(24), bg=CRIMSON, fg=WHITE)
    draw_wrapped(d, 84, 700, "La guía de 5 minutos para una primera cita fluida.", font_bold(66), WHITE, W - 168, line_gap=1.10)
    d.text((84, 1080), "Cuatro ajustes simples para conversar con calma y naturalidad.", font=font_med(28), fill=SOFT)
    draw_carousel_footer(d, W, H, 1)
    c.convert("RGB").save(os.path.join(CAR_DIR, "slide-01.png"), quality=95)

    tips = [
        (2, "01", "Confirma el mismo día", "Un mensaje corto basta: «¿Seguimos a las 7 en [Lugar]?».", "Quita incertidumbre, demuestra orden y evita cancelaciones de último minuto.", "mod-imagen.jpg"),
        (3, "02", "Abandona el modo entrevista", "Cambia «¿a qué te dedicas?» por opiniones, anécdotas y humor ligero.", "Por cada pregunta que hagas, comparte primero un comentario breve o una experiencia tuya.", "mod-conversacion.jpg"),
        (4, "03", "Sostén las pausas con calma", "Un silencio de 3 segundos no es incómodo si tú respiras y sonríes tranquilo.", "No corras a llenar cada vacío por nervios. La calma comunica seguridad real.", "mod-mentalidad.jpg"),
        (5, "04", "Practica antes de salir", "En el simulador de Seductor ensayas 7 escenarios reales con feedback inmediato.", "Fiesta, cafetería, gym, app de citas, Instagram, primera cita y grupo con amigas.", "sim-fiesta.jpg"),
    ]
    for idx, num, title, lead, detail, img_name in tips:
        c = base_carousel_canvas(None)
        d = ImageDraw.Draw(c)
        draw_wordmark(d, 84, 74, size=28)

        # Mini foto editorial arriba
        photo = Image.open(os.path.join(ASSETS_DIR, img_name)).convert("RGB")
        photo = cover_resize(photo, W - 168, 390, focus_y=0.25)
        mask = Image.new("L", (W - 168, 390), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, W - 168, 390], radius=24, fill=255)
        c.paste(photo, (84, 152), mask)
        d = ImageDraw.Draw(c)
        d.rounded_rectangle([84, 152, W - 84, 542], radius=24, outline=CARD_BORDER, width=2)

        d.text((84, 586), num, font=font_bold(82), fill=CRIMSON)
        y = draw_wrapped(d, 84, 694, title, font_bold(56), WHITE, W - 168, line_gap=1.10)
        y = draw_wrapped(d, 84, y + 26, lead, font_semi(32), SOFT, W - 168, line_gap=1.28)
        d.rounded_rectangle([84, y + 36, W - 84, y + 178], radius=20, fill=CARD, outline=CARD_BORDER, width=2)
        draw_wrapped(d, 118, y + 62, detail, fnt=font_med(26), fill=MUTED, max_w=W - 236, line_gap=1.30)

        draw_carousel_footer(d, W, H, idx)
        c.convert("RGB").save(os.path.join(CAR_DIR, f"slide-0{idx}.png"), quality=95)

    # Slide 6: Cierre / Oferta
    c = base_carousel_canvas(None)
    d = ImageDraw.Draw(c)
    draw_wordmark(d, 84, 90, size=34)
    draw_pill(d, 84, 210, "ACCESO INMEDIATO · PAGO ÚNICO", font_semi(24), bg=(*CRIMSON, 45), fg=CRIMSON_SOFT, border=(*CRIMSON, 210))
    y = draw_wrapped(d, 84, 300, "Deja de improvisar.\nEmpieza hoy tu ruta.", font_bold(64), WHITE, W - 168, line_gap=1.12)

    bullets = [
        "Diagnóstico personalizado de 7 preguntas",
        "Simulador interactivo de 7 escenarios reales",
        "Ruta guiada de 30 días + diario personal",
        "24 lecciones + 38 frases + Manual de citas",
        "Sin suscripciones ni cargos semanales",
    ]
    by = y + 48
    for b in bullets:
        draw_vector_check(d, 84, by + 6, size=28, bg=CRIMSON, fg=WHITE)
        d.text((130, by), b, font=font_semi(30), fill=SOFT)
        by += 60

    d.rounded_rectangle([84, 920, W - 84, 1138], radius=26, fill=CARD, outline=(*CRIMSON, 180), width=2)
    d.text((126, 956), "USD $19", font=font_bold(76), fill=WHITE)
    d.text((442, 992), "pago único · acceso de por vida", font=font_semi(27), fill=SOFT)
    d.text((126, 1066), "7 días de garantía total  ·  iPhone, Android y PC", font=font_med(25), fill=MUTED)

    draw_carousel_footer(d, W, H, 6)
    c.convert("RGB").save(os.path.join(CAR_DIR, "slide-06.png"), quality=95)


if __name__ == "__main__":
    build_01_feed_simulador()
    build_02_feed_conversacion()
    build_03_reel_metodo()
    build_04_reel_pdfs()
    build_carousel()
    print("OK: 10 creativos generados en", OUT_DIR)
