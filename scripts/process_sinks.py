#!/usr/bin/env python3
"""Reblend supplied sink / basin photography into one brand-graded set.

Same warm editorial grade and 4:5 framed crop as the other categories. Framing
is tuned to push real-world clutter (a showroom card, a bowl label sticker,
shelf cosmetics, a laundry basket) toward or out of the frame edges.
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
    dict(f="143622675613140791.jpeg",
         slug="sink-ardoise", scale=1.0, cx=0.44, cy=0.52, vig=0.20, bri=1.02),
    dict(f="Ceramic Wash Basin_Rectangular Table Top Washbasin….jpeg",
         slug="sink-carrara", scale=1.0, cx=0.50, cy=0.56, vig=0.16, bri=1.01),
    dict(f="#designerwashbasin #handmade _#sink #homeinterior….jpeg",
         slug="sink-opaline", scale=0.92, cx=0.50, cy=0.50, vig=0.20, bri=1.03),
    dict(f="Lusso Stone resin floating basin shelf _ eBay.jpeg",
         slug="sink-lavaro", scale=0.82, cx=0.42, cy=0.42, vig=0.16, bri=1.04),
    dict(f="Cheap Bathroom Sinks, Buy Quality Home Improvement….jpeg",
         slug="sink-angle", scale=0.92, cx=0.62, cy=0.58, vig=0.16, bri=1.02),
    dict(f="4081455907235525.jpeg",
         slug="sink-steel", scale=0.80, cx=0.50, cy=0.70, vig=0.18, bri=1.03),
    dict(f="225954106297249328.jpeg",
         slug="sink-noir", scale=1.0, cx=0.50, cy=0.50, vig=0.18, bri=1.05),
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
    img = ImageEnhance.Sharpness(img).enhance(1.10)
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
    print(f"{job['slug']:14s} <- {job['f'][:30]:30s} {w}x{h}  {kb:5.0f} KB")

print(f"\nDone -> {OUT}")
