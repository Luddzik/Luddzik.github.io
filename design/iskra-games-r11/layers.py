#!/usr/bin/env python3
"""Splits a key picture into the two layers the site needs: layers.py ginger-1.png suk-nak-tob
world.webp is the empty paper, crew.webp everything that stands on it, both in the same frame. Needs Pillow, numpy, scipy."""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
here = os.path.dirname(os.path.abspath(__file__)); src, slug = sys.argv[1:3]
im = Image.open(os.path.join(here, src)).convert("RGB").resize((2000, 1500), Image.LANCZOS); a = np.asarray(im).astype(float)
soft = np.asarray(im.filter(ImageFilter.GaussianBlur(2))).astype(float)
paper = np.median(a[15:120, 300:1700].reshape(-1, 3), axis=0)
near = np.abs(soft - paper).max(axis=2) < 26
label, n = nd.label(near); size = nd.sum(near, label, range(1, n + 1)); top = label[60, 1000]
ground = label == top   # only the wall itself: an ear of the same colour, closed in by its line, stays part of the cat
ground = nd.binary_dilation(ground, iterations=1)
alpha = Image.fromarray((~ground * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.8))
out = os.path.join(here, "../../pretty-awesome-games/public/media", slug); os.makedirs(out, exist_ok=True)
crew = im.convert("RGBA"); crew.putalpha(alpha); crew.save(os.path.join(out, "crew.webp"), quality=88, method=6)
full = np.random.default_rng(1).normal(0, 1.6, (1500, 2000, 1))   # a breath of paper grain
Image.fromarray(np.clip(paper + full, 0, 255).astype("uint8")).save(os.path.join(out, "world.webp"), quality=60, method=6)
print(slug, "paper #%02X%02X%02X" % tuple(int(v) for v in paper), "covered %.0f%%" % (100 * (~ground).mean()), [os.path.getsize(os.path.join(out, f)) // 1024 for f in ("world.webp", "crew.webp")], "KB")
Image.alpha_composite(Image.new("RGBA", im.size, (40, 90, 200, 255)), crew).convert("RGB").resize((800, 600)).save(os.path.join(sys.argv[3], slug + ".png")) if len(sys.argv) > 3 else None
