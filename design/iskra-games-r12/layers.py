"""Splits the two chosen pictures: world.webp is the whole picture, crew.webp the part that stands
in front of the moving background. Both lie exactly on each other. Needs Pillow, numpy, scipy."""
import sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
ROOM = 205   # pixels added above the armchair
HERE = Path(__file__).parent; OUT = HERE / '../../pretty-awesome-games/public/media'

def save(rgb, front, slug, check):
    alpha = np.asarray(Image.fromarray((front * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1)))
    Image.fromarray(rgb).save(OUT / slug / 'world.webp', quality=84, method=6)
    crew = Image.fromarray(np.dstack([rgb, alpha])); crew.save(OUT / slug / 'crew.webp', quality=88, method=6)
    if check: b = Image.new('RGBA', crew.size, (0, 255, 0, 255)); b.alpha_composite(crew); b.convert('RGB').resize((1200, rgb.shape[0] // 2)).save(Path(check) / f'{slug}.png')
    print(slug, rgb.shape, *[(OUT / slug / f).stat().st_size // 1024 for f in ('world.webp', 'crew.webp')], 'KB')

def tob(check):
    a = np.asarray(Image.open(HERE / 'ginger-3.png').convert('RGB')); i = a.astype(int); r, g, b = i[..., 0], i[..., 1], i[..., 2]
    like = (r - g > 26) & (r > 52) & (r < 112) & (b > 40) & (b >= r - 34) & (b <= r + 8)
    like = nd.binary_opening(like, iterations=1); label, n = nd.label(like); size = nd.sum(like, label, range(1, n + 1))
    sky = np.zeros(like.shape, bool)
    for k in range(1, n + 1):
        if size[k - 1] < 400: continue
        y, x = np.nonzero(label == k)
        if k == label[60, 1200] or (x.max() < 960 and x.min() > 330 and y.min() > 330 and y.max() < 780 and size[k - 1] > 1500): sky |= label == k
    save(a, ~nd.binary_dilation(sky, iterations=2), 'suk-nak-tob', check)

def mua(check):
    a = Image.open(HERE / 'siamese-2.png').convert('RGB'); w, h = a.size
    # room for the lettering: between the valance and the chair there are only upright pleats and strings, so that strip is drawn out
    top, band, foot = a.crop((0, 0, w, 86)), a.crop((0, 86, w, 112)).resize((w, 26 + ROOM), Image.LANCZOS), a.crop((0, 112, w, h))
    full = Image.new('RGB', (w, h + ROOM)); full.paste(top, (0, 0)); full.paste(band, (0, 86)); full.paste(foot, (0, 112 + ROOM)); a = np.asarray(full); i = a.astype(int)
    r = nd.gaussian_filter(i[..., 0].astype(float), 1.2); y, x = np.mgrid[:a.shape[0], :w]
    chair = (r > 88) & (x > 1070) & (x < 2275) & (y > 250) & (y < 1430)
    chair &= ~((y > 1010) & (x < 1140)) & ~((y > 1030) & (x > 2070)) & ~((y > 1270) & ((x < 1262) | (x > 1705)) )
    chair = nd.binary_closing(nd.binary_opening(chair, iterations=2), iterations=11)   # across the dark outlines
    label, n = nd.label(chair); chair = label == np.argmax(np.bincount(label.ravel())[1:]) + 1
    chair = nd.binary_dilation(nd.binary_opening(nd.binary_fill_holes(chair), iterations=8), iterations=9)
    # its foot stands on boards of the same colour: drawn by hand
    foot = Image.new('L', (w, a.shape[0]), 0); pen = ImageDraw.Draw(foot)
    for p in ([(1200, 915), (1172, 965), (1148, 1100), (1165, 1140), (1170, 1190), (1245, 1190), (1255, 1140), (1870, 1140), (1865, 1188), (1945, 1185), (1950, 1136), (2055, 1108), (2055, 925), (1990, 915)],
              [(1268, 1040), (1692, 1040), (1700, 1090), (1695, 1235), (1665, 1272), (1280, 1272)]): pen.polygon([(px, py + ROOM) for px, py in p], fill=255)
    chair = np.where(y < 915 + ROOM, chair, np.asarray(foot) > 0)
    paper = (r > 92) & (y > 250) & (y < 680) & (((x > 890) & (x < 1225)) | (x > 2150)); paper = nd.binary_dilation(nd.binary_fill_holes(nd.binary_closing(nd.binary_opening(paper, iterations=2), iterations=6)), iterations=5)
    strings = np.zeros_like(chair)
    for cx, end in ((1007, 550), (1135, 320), (2252, 430)): strings[70:end, cx - 4:cx + 4] = True
    valance = (y < 95) & (r > 58); valance = nd.binary_fill_holes(nd.binary_closing(valance, iterations=9)) | (y < 30); valance &= x > 700
    save(a, chair | paper | strings | valance, 'suk-nak-mua', check)

for f in (tob, mua): f(sys.argv[1] if len(sys.argv) > 1 else None)
