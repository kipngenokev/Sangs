#!/usr/bin/env python3
"""Reblend supplied toilet/seat photography into one brand-graded set.

Uses a flexible framed crop (scale + normalised centre) so each piece is
composed for a 4:5 plate and so watermarks/stickers can be pushed out of
frame. The same warm editorial grade as the shower set keeps the whole site
cohesive; vignette strength is tuned per image so white-on-white product
shots don't pick up muddy corners.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps, ImageDraw, ImageFilter

SRC = Path("/home/kipngeno-kevin/Downloads")
OUT = Path("/home/kipngeno-kevin/Desktop/hardware/public/products")
OUT.mkdir(parents=True, exist_ok=True)

W, H = 960, 1200  # 4:5
R = W / H
BRASS = (176, 132, 35)

# filename -> dict(slug, scale, cx, cy, vig)
JOBS = [
    dict(f="Muted shapes and soft curves help to ensure that….jpeg",
         slug="seat-sovereign", scale=1.0, cx=0.50, cy=0.52, vig=0.20),
    dict(f="Interior Design Solutions for Micro Bathrooms….jpeg",
         slug="seat-onyx", scale=1.0, cx=0.58, cy=0.50, vig=0.20),
    dict(f="Rimless Tornado Floor Mount Toilet Pan - Yara58….jpeg",
         slug="seat-yara", scale=0.98, cx=0.52, cy=0.56, vig=0.12),
    dict(f="909023506016707728.jpeg",
         slug="seat-noir", scale=1.0, cx=0.50, cy=0.55, vig=0.16),
    dict(f="toilet seat_toilet seat design_toilet seat design….jpeg",
         slug="seat-eclisse", scale=0.90, cx=0.60, cy=0.60, vig=0.18),
    dict(f="B Backline One Piece Ceramic Western….jpeg",
         slug="seat-albatre", scale=1.0, cx=0.50, cy=0.50, vig=0.12),
    dict(f="4597049452136324352.jpeg",
         slug="seat-lumen", scale=0.88, cx=0.40, cy=0.55, vig=0.10),
]


def framed_crop(img, scale, cx, cy):
    w, h = img.size
    # largest 4:5 window that fits, then zoom by `scale`
    if w / h > R:
        ch = h
        cw = int(h * R)
    else:
        cw = w
        ch = int(w / R)
    cw, ch = int(cw * scale), int(ch * scale)
    left = int(cx * w - cw / 2)
    top = int(cy * h - ch / 2)
    left = max(0, min(left, w - cw))
    top = max(0, min(top, h - ch))
    img = img.crop((left, top, left + cw, top + ch))
    return img.resize((W, H), Image.LANCZOS)


def vignette(img, strength):
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).ellipse(
        (-W * 0.18, -H * 0.18, W * 1.18, H * 1.18), fill=255
    )
    mask = mask.filter(ImageFilter.GaussianBlur(W * 0.14))
    dark = Image.new("RGB", (W, H), (10, 9, 8))
    return Image.composite(img, Image.blend(img, dark, strength), mask)


def grade(img, scale, cx, cy, vig):
    img = ImageOps.exif_transpose(img).convert("RGB")
    img = framed_crop(img, scale, cx, cy)
    img = ImageEnhance.Color(img).enhance(0.80)
    img = ImageEnhance.Contrast(img).enhance(1.07)
    img = ImageEnhance.Brightness(img).enhance(1.01)
    img = Image.blend(img, Image.new("RGB", (W, H), BRASS), 0.07)
    img = vignette(img, vig)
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
    grade(im, job["scale"], job["cx"], job["cy"], job["vig"]).save(
        out, "JPEG", quality=82, optimize=True, progressive=True
    )
    kb = out.stat().st_size / 1024
    print(f"{job['slug']:16s} <- {job['f'][:30]:30s} src {w}x{h}  {kb:5.0f} KB")

print(f"\nDone -> {OUT}")
