# "Most már a listán" Instagram-képek (1080x1350) minden klubnak, az outreach/badges mappába.
# Futtatás: python3 scripts/make-club-badges.py
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "og-fonts"
OUT = ROOT / "outreach" / "badges"
W, H = 1080, 1350
BG, INK, GREEN, CTA, MUTED = "#f4f1ea", "#1f1b16", "#2f5d50", "#d9532f", "#6b6359"

TEXT = {
    "hu": {"kicker": "Most már a listán", "footer": "Budapesti Közösségek"},
    "en": {"kicker": "Now listed on", "footer": "Budapesti Közösségek"},
}


def font(name, size):
    return ImageFont.truetype(str(FONTS / f"{name}.ttf"), size)


def wrap(draw, text, fnt, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=fnt) <= width or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    return lines + [line]


def photo(path, w, h):
    img = Image.open(path).convert("RGB")
    ratio = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * ratio), round(img.height * ratio)), Image.LANCZOS)
    left, top = (img.width - w) // 2, (img.height - h) // 2
    img = img.crop((left, top, left + w, top + h))
    if ratio > 1:
        img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    border = 14
    card = Image.new("RGBA", (w + 2 * border, h + 2 * border), (0, 0, 0, 0))
    mask = Image.new("L", card.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *card.size), radius=30, fill=255)
    card.paste(Image.new("RGBA", card.size, "#fffdf9"), (0, 0), mask)
    inner = Image.new("L", (w, h), 0)
    ImageDraw.Draw(inner).rounded_rectangle((0, 0, w, h), radius=20, fill=255)
    card.paste(img, (border, border), inner)
    card = card.rotate(-2, resample=Image.BICUBIC, expand=True)
    out = Image.new("RGBA", (card.width + 80, card.height + 80), (0, 0, 0, 0))
    out.paste((31, 27, 22, 255), (40, 56), card.split()[3].point(lambda a: a * 0.2))
    out = out.filter(ImageFilter.GaussianBlur(18))
    out.alpha_composite(card, (40, 40))
    return out


def centered(draw, y, text, fnt, fill):
    draw.text(((W - draw.textlength(text, font=fnt)) / 2, y), text, font=fnt, fill=fill)


def badge(club, lang):
    t = TEXT[lang]
    canvas = Image.new("RGBA", (W, H), BG)
    d = ImageDraw.Draw(canvas)
    centered(d, 92, "SOCIALLYBUDAPEST.HU", font("dm-med", 30), GREEN)
    centered(d, 140, t["kicker"], font("pf-it", 76), CTA)

    card = photo(ROOT / "public" / club["image_url"].lstrip("/"), 820, 615)
    canvas.alpha_composite(card, ((W - card.width) // 2, 250))

    name_font = font("pf-reg", 76)
    lines = wrap(d, club["name"], name_font, 940)
    if len(lines) > 2:
        name_font = font("pf-reg", 60)
        lines = wrap(d, club["name"], name_font, 960)
    y = 1010 if len(lines) == 1 else 980
    for line in lines[:3]:
        centered(d, y, line, name_font, INK)
        y += name_font.size + 12

    pill_font = font("dm-med", 30)
    label = f"{t['footer']}  ·  sociallybudapest.hu"
    pw = d.textlength(label, font=pill_font) + 80
    x0, y0 = (W - pw) / 2, 1210
    d.rounded_rectangle((x0, y0, x0 + pw, y0 + 70), radius=35, fill=GREEN)
    centered(d, y0 + 16, label, pill_font, "#fffdf9")
    return canvas.convert("RGB")


clubs = json.loads((ROOT / "src/data/clubs.json").read_text())
OUT.mkdir(parents=True, exist_ok=True)
for club in clubs:
    badge(club, "hu").save(OUT / f"{club['id']}.jpg", quality=90)
    if "english" in (club.get("tags") or []):
        badge(club, "en").save(OUT / f"{club['id']}-en.jpg", quality=90)
print(f"{len(list(OUT.glob('*.jpg')))} kép: {OUT}")
