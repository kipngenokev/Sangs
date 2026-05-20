#!/usr/bin/env python3
"""Reblend supplied tap / mixer photography into one brand-graded set.

Same warm editorial grade and 4:5 framed crop as the rest of the catalogue.
The IBO chrome tap is excluded (repeating watermark across the whole frame);
the Geberit shot is cropped onto the spout to drop the demo hand, and the
gunmetal workstation tap is tightened to drop windowsill clutter.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps, ImageDraw, ImageFilter

SRC = Path("/home/kipngeno-kevin/Downloads")
OUT = Path("/home/kipngeno-kevin/Desktop/hardware/public/products")
OUT.mkdir(parents=True, exist_ok=True)

W, H = 960, 1200  # 4:5
R = W / H
BRASS = (176, 132, 35)

JOBS = [
    dict(f="831406781205862698.jpeg",
         slug="tap-onyx-tall", scale=1.0, cx=0.46, cy=0.44, vig=0.20, bri=1.06),
    dict(f="If you need to source faucets or showers from….jpeg",
         slug="tap-aria", scale=1.0, cx=0.55, cy=0.50, vig=0.16, bri=1.00),
    dict(f="Sleek Designer Flow with Bold Matte Black Finish….jpeg",
         slug="tap-cascade", scale=1.0, cx=0.42, cy=0.50, vig=0.14, bri=1.01),
    dict(f="Our Amio range combines smooth clean lines with….jpeg",
         slug="tap-amio", scale=1.0, cx=0.50, cy=0.46, vig=0.16, bri=1.00),
    dict(f="Deva Vitality Round Deck Mounted Pair of Basin….jpeg",
         slug="tap-vitality", scale=1.0, cx=0.50, cy=0.50, vig=0.16, bri=1.02),
    dict(f="25 Black Kitchen Faucets for a Sophisticated….jpeg",
         slug="tap-noir-culinary", scale=0.92, cx=0.50, cy=0.50, vig=0.10, bri=1.01),
    dict(f="Ready to transform your space_ ✨ Discover easy….jpeg",
         slug="tap-brook", scale=1.0, cx=0.55, cy=0.46, vig=0.14, bri=1.00),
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
    img = Image.blend(img, Image.new("RGB", (W, H), BRASS), 0.06)
    img = vignette(img, j["vig"])
    img = ImageEnhance.Sharpness(img).enhance(1.12)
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
    print(f"{job['slug']:18s} <- {job['f'][:30]:30s} {w}x{h}  {kb:5.0f} KB")

print(f"\nDone -> {OUT}")
