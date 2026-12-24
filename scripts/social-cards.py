"""Regenerate committed social cards with Pillow, approved venue photography,
and the supplied transparent ELEMENTA wordmark.
Requires Pillow and system DejaVu Sans / DejaVu Sans Mono.
No AI-generated or redrawn brand artwork.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = 1200, 630

FONT_SANS_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FONT_MONO_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'

ELEMENT_BAR = ['#00A7A7', '#8AB346', '#D2471F', '#C9B89F']
ELECTRIC = '#FF3619'
FG = '#F0EDE6'
MUTED = '#B8B3AA'
INK = '#060606'


def make_scrim(width: int, height: int) -> Image.Image:
    """Vertical Monolith Noir scrim: keeps WAO Jungle warm lights visible up top
    and guarantees high contrast across the lower lockup and metadata footer.
    """
    stops = [
        (0.00, 120),
        (0.24, 48),
        (0.42, 138),
        (0.56, 212),
        (0.76, 244),
        (1.00, 252),
    ]
    alpha_col = Image.new('L', (1, height))
    px = alpha_col.load()
    for y in range(height):
        t = y / (height - 1)
        a = stops[-1][1]
        for (t0, a0), (t1, a1) in zip(stops, stops[1:]):
            if t0 <= t <= t1:
                frac = (t - t0) / (t1 - t0)
                a = round(a0 + (a1 - a0) * frac)
                break
        px[0, y] = a
    alpha = alpha_col.resize((width, height), Image.Resampling.BILINEAR)
    scrim = Image.new('RGBA', (width, height), (6, 6, 6, 0))
    scrim.putalpha(alpha)
    return scrim


def build_background() -> Image.Image:
    photo = Image.open(ROOT / 'public/assets/party-jungle.webp').convert('RGB')
    # Crop slightly upper-centered so canopy lanterns, horn speakers & crowd read cleanly.
    bg = ImageOps.fit(photo, (WIDTH, HEIGHT), method=Image.Resampling.LANCZOS, centering=(0.5, 0.34))
    bg = ImageEnhance.Contrast(bg).enhance(1.08)
    bg = ImageEnhance.Color(bg).enhance(1.06)
    canvas = Image.alpha_composite(bg.convert('RGBA'), make_scrim(WIDTH, HEIGHT))
    return canvas


def draw_tracked(draw: ImageDraw.ImageDraw, pos: tuple[int, int], text: str, font: ImageFont.FreeTypeFont, fill: str, tracking: float = 0.0) -> None:
    x, y = pos
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + tracking


wordmark_src = Image.open(ROOT / 'public/assets/elementa-wordmark.png').convert('RGBA')
wordmark = wordmark_src.copy()
wordmark.thumbnail((760, 82), Image.Resampling.LANCZOS)

font_kicker = ImageFont.truetype(FONT_MONO_BOLD, 20)
font_label = ImageFont.truetype(FONT_MONO_BOLD, 14)
font_lineup = ImageFont.truetype(FONT_SANS_BOLD, 24)
font_cta = ImageFont.truetype(FONT_MONO_BOLD, 19)

base_canvas = build_background()

CARDS = [
    {
        'lang': 'es',
        'kicker': 'ORIGINS 2027 · 18–20 FEB · PLAYA VENAO, PANAMÁ',
        'lineup_label': 'LINEUP · 3 SEDES · 4 ELEMENTOS',
        'lineup_value': 'Luis Radio · Topper · TripTease Live + Panamá',
        'cta': 'PASES 3 DÍAS · $93',
    },
    {
        'lang': 'en',
        'kicker': 'ORIGINS 2027 · FEB 18–20 · PLAYA VENAO, PANAMA',
        'lineup_label': 'LINEUP · 3 VENUES · 4 ELEMENTS',
        'lineup_value': 'Luis Radio · Topper · TripTease Live + Panama',
        'cta': '3-DAY PASSES · $93',
    },
]

for card in CARDS:
    canvas = base_canvas.copy()
    draw = ImageDraw.Draw(canvas)

    # Official Brand Book 4-element top hairline
    seg_w = WIDTH // 4
    for idx, color in enumerate(ELEMENT_BAR):
        x0 = idx * seg_w
        x1 = WIDTH if idx == 3 else (idx + 1) * seg_w
        draw.rectangle((x0, 0, x1, 8), fill=color)

    margin_x = 64

    # Electric Monolith kicker with subtle dark drop-shadow for crisp contrast
    draw_tracked(draw, (margin_x, 316), card['kicker'], font_kicker, '#060606', tracking=1.6)
    draw_tracked(draw, (margin_x, 314), card['kicker'], font_kicker, ELECTRIC, tracking=1.6)

    # Official untouched ELEMENTA wordmark
    canvas.paste(wordmark, (margin_x, 358), wordmark)

    # Subtle architectural hairline rule (matches --line-strong on dark ink)
    draw.line((margin_x, 466, WIDTH - margin_x, 466), fill='#3c3a36', width=1)

    # Bottom-left lineup metadata
    draw_tracked(draw, (margin_x, 492), card['lineup_label'], font_label, MUTED, tracking=1.8)
    draw.text((margin_x, 518), card['lineup_value'], font=font_lineup, fill=FG)

    # Bottom-right electric price badge
    cta_text = card['cta']
    cta_w = int(draw.textlength(cta_text, font=font_cta))
    pad_x = 24
    box_w = cta_w + pad_x * 2
    box_h = 56
    box_x1 = WIDTH - margin_x
    box_x0 = box_x1 - box_w
    box_y0 = 496
    box_y1 = box_y0 + box_h
    draw.rectangle((box_x0, box_y0, box_x1, box_y1), fill=ELECTRIC)
    draw.text((box_x0 + box_w / 2, box_y0 + box_h / 2), cta_text, font=font_cta, fill=INK, anchor='mm')

    target = ROOT / f"public/assets/elementa-social-{card['lang']}-v2.jpg"
    canvas.convert('RGB').save(target, format='JPEG', quality=88, subsampling=0, optimize=True)
    print(target.name, target.stat().st_size)
