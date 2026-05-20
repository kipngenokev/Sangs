#!/usr/bin/env python3
"""Reblend supplied chandelier / lighting photography into one graded set.

Same warm editorial grade and 4:5 framed crop as the shower and seat sets, so
the whole site reads as one house. Framing pushes a marketing remote-control
overlay out of the flower-LED shot and tightens a busy stairwell cluster; a
per-image brightness lift keeps the darker room scenes from going muddy.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps, ImageDraw, ImageFilter

SRC = Path("/home/kipngeno-kevin/Downloads")
OUT = Path("/home/kipngeno-kevin/Desktop/hardware/public/products")
OUT.mkdir(parents=True, exist_ok=True)

W, H = 960, 1200  # 4:5
R = W / H
BRASS = (176, 132, 35)

# filename -> dict(slug, scale, cx, cy, vig, bri)
JOBS = [
    dict(f="655133077088489228.jpeg",
         slug="chan-versailles", scale=1.0, cx=0.50, cy=0.55, vig=0.20, bri=1.04),
    dict(f="140806230006151.jpeg",
         slug="chan-cascade", scale=0.90, cx=0.55, cy=0.50, vig=0.18, bri=1.08),
    dict(f="Elevate your space with timeless elegance_ Explore….jpeg",
         slug="chan-aurelia", scale=0.95, cx=0.50, cy=0.45, vig=0.20, bri=1.02),
    dict(f="Gold Long Crystal Chandelier for High Ceiling….jpeg",
         slug="chan-spiral", scale=1.0, cx=0.48, cy=0.50, vig=0.20, bri=1.03),
    dict(f="Lustre de teto nórdico luxuoso de alto brilho para….jpeg",
         slug="chan-halo", scale=1.0, cx=0.42, cy=0.42, vig=0.20, bri=1.06),
    dict(f="The Kent Wall Lamp is a sleek yet functional….jpeg",
         slug="chan-kent", scale=1.0, cx=0.50, cy=0.44, vig=0.16, bri=1.04),
    dict(f="Description _ _ _ _ Voltage _ 110V-120V, 220V-240V….jpeg",
         slug="chan-volute", scale=0.90, cx=0.45, cy=0.34, vig=0.16, bri=1.02),
    dict(f="825355069242339406.jpeg",
         slug="chan-brut", scale=0.95, cx=0.50, cy=0.42, vig=0.18, bri=1.08),
    dict(f="Kai Chandelier, US - Soho Home.jpeg",
         slug="chan-kai", scale=1.0, cx=0.50, cy=0.50, vig=0.20, bri=1.04),
    dict(f="Lyra Design LED Ceiling Light _ Luxarmonie –….jpeg",
         slug="chan-lyra", scale=0.80, cx=0.45, cy=0.30, vig=0.18, bri=1.04),
    dict(f="Modern Ceiling Light,23_6” Dimmable LED Chandelier….jpeg",
         slug="chan-bloom", scale=0.60, cx=0.42, cy=0.22, vig=0.16, bri=1.04),
]


def framed_crop(img, scale, cx, cy):
    w, h = img.size
    if w / h > R:
        ch, cw = h, int(h * R)
    else:
        cw, ch = w, int(w / R)
    cw, ch = int(cw * scale), int(ch * scale)
    left = max(0, min(int(cx * w - cw / 2), w - cw))
    top = max(0, min(int(cy * h - ch / 2), h - ch))
    return img.crop((left, top, left + cw, top + ch)).resize((W, H), Image.LANCZOS)


def vignette(img, strength):
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).ellipse(
        (-W * 0.18, -H * 0.18, W * 1.18, H * 1.18), fill=255
    )
    mask = mask.filter(ImageFilter.GaussianBlur(W * 0.14))
    dark = Image.new("RGB", (W, H), (10, 9, 8))
    return Image.composite(img, Image.blend(img, dark, strength), mask)


def grade(img, j):
    img = ImageOps.exif_transpose(img).convert("RGB")
    img = framed_crop(img, j["scale"], j["cx"], j["cy"])
    img = ImageEnhance.Color(img).enhance(0.82)
    img = ImageEnhance.Contrast(img).enhance(1.06)
    img = ImageEnhance.Brightness(img).enhance(j["bri"])
    img = Image.blend(img, Image.new("RGB", (W, H), BRASS), 0.07)
    img = vignette(img, j["vig"])
    img = ImageEnhance.Sharpness(img).enhance(1.08)
    return img


for job in JOBS:
    src = SRC / job["f"]
    if not src.exists():
        print(f"!! missing: {job['f']}")
        continue
    out = OUT / f"{job['slug']}.jpg"
    im = Image.open(src)
    w, h = im.size
    grade(im, job).save(out, "JPEG", quality=82, optimize=True, progressive=True)
    kb = out.stat().st_size / 1024
    print(f"{job['slug']:16s} <- {job['f'][:30]:30s} {w}x{h}  {kb:5.0f} KB")

print(f"\nDone -> {OUT}")
