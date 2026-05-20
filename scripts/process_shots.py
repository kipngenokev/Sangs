#!/usr/bin/env python3
"""Reblend supplied shower photography into one cohesive, brand-graded set.

Each image is cropped to a 4:5 portrait, lightly desaturated, given a faint
brass-warm cast, a soft contrast lift and a subtle vignette so the whole shower
family reads as a single editorial collection rather than mixed sources.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps, ImageDraw, ImageFilter

SRC = Path("/home/kipngeno-kevin/Downloads")
OUT = Path("/home/kipngeno-kevin/Desktop/hardware/public/products")
OUT.mkdir(parents=True, exist_ok=True)

# source filename -> (output slug, vertical crop bias: 0 keeps top, 1 keeps base)
JOBS = {
    "26 Idées de Niche de Salle de Bain pour un Espace….jpeg": ("celeste", 0.05),
    "1128151775420293618.jpeg": ("mistral", 0.30),
    "942237553307569116.jpeg": ("lume", 0.35),
    "Recessed shelving offers a sleek, built-in design….jpeg": ("eclipse", 0.18),
    "Our shower columns are made with high quality….jpeg": ("atelier-column", 0.30),
}

W, H = 960, 1200  # 4:5
BRASS = (176, 132, 35)


def crop_to_ratio(img, bias, target=W / H):
    w, h = img.size
    if w / h > target:           # too wide -> trim sides
        nw = int(h * target)
        left = (w - nw) // 2
        img = img.crop((left, 0, left + nw, h))
    else:                        # too tall -> trim top/bottom by bias
        nh = int(w / target)
        top = int((h - nh) * bias)
        img = img.crop((0, top, w, top + nh))
    return img.resize((W, H), Image.LANCZOS)


def vignette(img, strength=0.22):
    mask = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(mask)
    d.ellipse((-W * 0.18, -H * 0.18, W * 1.18, H * 1.18), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(W * 0.14))
    dark = Image.new("RGB", (W, H), (10, 9, 8))
    faded = Image.composite(img, Image.blend(img, dark, strength), mask)
    return faded


def grade(img, bias):
    img = ImageOps.exif_transpose(img).convert("RGB")
    img = crop_to_ratio(img, bias)
    img = ImageEnhance.Color(img).enhance(0.80)       # desaturate
    img = ImageEnhance.Contrast(img).enhance(1.07)    # gentle contrast
    img = ImageEnhance.Brightness(img).enhance(1.01)
    warm = Image.new("RGB", (W, H), BRASS)
    img = Image.blend(img, warm, 0.07)                # unifying brass cast
    img = vignette(img)
    img = ImageEnhance.Sharpness(img).enhance(1.08)
    return img


for src_name, (slug, bias) in JOBS.items():
    src = SRC / src_name
    if not src.exists():
        print(f"!! missing: {src_name}")
        continue
    out = OUT / f"{slug}.jpg"
    grade(Image.open(src), bias).save(out, "JPEG", quality=82, optimize=True, progressive=True)
    kb = out.stat().st_size / 1024
    print(f"{slug:16s} <- {src_name[:34]:34s}  {kb:6.0f} KB")

print(f"\nDone -> {OUT}")
