# Statikus megosztási kép (public/og.png) generálása. Futtatás: python3 scripts/make-og-image.py
# A betűk az oldal saját Playfair Display és DM Sans fontjai (statikus, latin + latin-ext példányok).
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "og-fonts"
W, H = 1200, 630
BG, INK, GREEN, CTA = "#f4f1ea", "#1f1b16", "#2f5d50", "#d9532f"

clubs = json.loads((ROOT / "src/data/clubs.json").read_text())


def font(name, size):
    return ImageFont.truetype(str(FONTS / f"{name}.ttf"), size)


def photo_card(path, size, angle):
    """Lekerekített, fehér keretes, enyhén elforgatott fotó árnyékkal."""
    img = Image.open(path).convert("RGB")
    s = min(img.size)
    img = img.crop(((img.width - s) // 2, (img.height - s) // 2, (img.width + s) // 2, (img.height + s) // 2))
    img = img.resize((size, size), Image.LANCZOS)
    border = 10
    card = Image.new("RGBA", (size + 2 * border, size + 2 * border), (0, 0, 0, 0))
    mask = Image.new("L", card.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *card.size), radius=22, fill=255)
    card.paste(Image.new("RGBA", card.size, "#fffdf9"), (0, 0), mask)
    inner = Image.new("L", (size, size), 0)
    ImageDraw.Draw(inner).rounded_rectangle((0, 0, size, size), radius=14, fill=255)
    card.paste(img, (border, border), inner)
    card = card.rotate(angle, resample=Image.BICUBIC, expand=True)
    shadow = Image.new("RGBA", (card.width + 60, card.height + 60), (0, 0, 0, 0))
    alpha = card.split()[3].point(lambda a: a * 0.22)
    shadow.paste((31, 27, 22, 255), (30, 42), alpha)
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))
    shadow.alpha_composite(card, (30, 30))
    return shadow


canvas = Image.new("RGBA", (W, H), BG)
hero = ROOT / "public/images/hero"
for path, size, angle, xy in [
    (hero / "turazo-kozosseg-budapest-kornyeki-hegyekben.jpg", 236, 5, (880, 200)),
    (hero / "kozos-futas-budapesten-napkeltekor.jpg", 230, -6, (760, 30)),
    (hero / "konyvklub-tagok-kozos-beszelgetese.jpg", 210, -3, (730, 340)),
]:
    canvas.alpha_composite(photo_card(path, size, angle), xy)

d = ImageDraw.Draw(canvas)
d.text((72, 70), "SOCIALLYBUDAPEST.HU", font=font("dm-med", 22), fill=GREEN, spacing=0)
d.text((68, 150), "Budapesti", font=font("pf-reg", 92), fill=INK)
d.text((68, 250), "Közösségek", font=font("pf-reg", 92), fill=INK)
d.text((72, 372), "Találd meg a sajátod", font=font("pf-it", 52), fill=CTA)
d.text((72, 470), f"{len(clubs)} kézzel válogatott budapesti klub:", font=font("dm-reg", 27), fill=INK)
d.text((72, 508), "futás, könyvklub, táncház, nyelvcsere, túra", font=font("dm-reg", 27), fill="#6b6359")

canvas.convert("RGB").save(ROOT / "public/og.png", optimize=True)
print("public/og.png kész")
