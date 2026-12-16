"""Draw the Nostacam logo and write every icon size the app needs.

The logo is a cream ribbon letter A with a camera inside it, on a dark warm
rounded square with an orange glow.
"""
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import math
import os

GRID = 1024          # design grid
SS = 2               # over-sampling for smooth edges
N = GRID * SS

BG_TOP = (21, 16, 13)
BG_BOT = (11, 8, 7)
CREAM_TOP = (255, 236, 206)
CREAM_BOT = (236, 189, 136)
CAM_TOP = (255, 242, 221)
CAM_BOT = (239, 198, 149)
FOLD = (223, 163, 106)
DARK = (21, 15, 12)
ORANGE = (255, 138, 60)
ORANGE_DOT = (255, 132, 48)
HILITE = (255, 240, 216)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES = os.path.join(ROOT, "android/app/src/main/res")
WWW = os.path.join(ROOT, "www")


# ---------- curve helpers ----------

def catmull_open(pts, steps=14):
    p = [pts[0]] + list(pts) + [pts[-1]]
    out = []
    for i in range(1, len(p) - 2):
        p0, p1, p2, p3 = p[i - 1], p[i], p[i + 1], p[i + 2]
        for j in range(steps):
            t = j / steps
            t2, t3 = t * t, t * t * t
            out.append((
                0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
                0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
            ))
    out.append(pts[-1])
    return out


def catmull_closed(pts, steps=14):
    n = len(pts)
    out = []
    for i in range(n):
        p0, p1, p2, p3 = pts[(i - 1) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        for j in range(steps):
            t = j / steps
            t2, t3 = t * t, t * t * t
            out.append((
                0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
                0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
            ))
    return out


def arc(cx, cy, r, a0, a1, steps=18):
    return [
        (cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / steps)),
         cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / steps)))
        for i in range(steps + 1)
    ]


def gradient(size, c0, c1, angle=90.0):
    """A smooth two-colour gradient. Angle 90 runs from the top to the bottom."""
    w = h = 96
    small = Image.new("RGB", (w, h))
    px = small.load()
    a = math.radians(angle)
    dx, dy = math.cos(a), math.sin(a)
    for y in range(h):
        for x in range(w):
            u = ((x + 0.5) / w - 0.5) * dx + ((y + 0.5) / h - 0.5) * dy
            t = min(1.0, max(0.0, u + 0.5))
            px[x, y] = tuple(int(round(c0[i] + (c1[i] - c0[i]) * t)) for i in range(3))
    return small.resize(size, Image.BICUBIC)


# ---------- the ribbon A and the camera (design grid 1024) ----------

def ribbon_paths():
    # Left leg, round apex, right leg, then the top of the wave to its point.
    top = catmull_open([
        (222, 702), (256, 664), (306, 596), (360, 500), (410, 396), (458, 300),
        (512, 230), (582, 236), (628, 286), (668, 380), (714, 468), (752, 548),
        (806, 586), (852, 648), (884, 722),
    ])
    point = (906, 786)
    # Underside of the wave, from the point back to the left tip.
    under = catmull_open([
        (906, 786), (858, 756), (790, 692), (700, 648), (600, 630),
        (500, 632), (410, 652), (330, 688), (272, 718), (238, 742),
    ])
    cap = arc(250, 728, 31, 130, 223)
    outer = top + [point] + under[1:] + cap

    # The dark opening inside the A.
    hole = catmull_closed([
        (520, 336), (570, 378), (628, 450), (684, 508), (732, 548),
        (676, 541), (610, 541), (540, 552), (470, 573), (410, 599), (364, 624),
        (392, 522), (450, 410),
    ])
    # The shaded inner fold of the right leg.
    fold = catmull_closed([
        (520, 336), (570, 378), (628, 450), (684, 508), (732, 548),
        (748, 548), (702, 492), (652, 412), (602, 330),
    ])
    return outer, hole, fold


BODY = (401, 418, 628, 575)
HUMP = (458, 400, 574, 448)
LENS = (514, 506, 46)
DOT = (600, 464, 12)


def camera_mask():
    m = Image.new("L", (N, N), 0)
    d = ImageDraw.Draw(m)
    k = SS
    hx0, hy0, hx1, hy1 = HUMP
    d.rounded_rectangle([hx0 * k, hy0 * k, hx1 * k, hy1 * k], radius=22 * k, fill=255)
    x0, y0, x1, y1 = BODY
    d.rounded_rectangle([x0 * k, y0 * k, x1 * k, y1 * k], radius=36 * k, fill=255)
    return m


_GLYPH = None


def glyph_layer():
    """Glow, ribbon A and camera on a transparent 1024 square (over-sampled)."""
    global _GLYPH
    if _GLYPH is not None:
        return _GLYPH
    k = SS
    outer, hole, fold = ribbon_paths()
    P = lambda pts: [(x * k, y * k) for x, y in pts]

    mo = Image.new("L", (N, N), 0)
    ImageDraw.Draw(mo).polygon(P(outer), fill=255)
    mh = Image.new("L", (N, N), 0)
    ImageDraw.Draw(mh).polygon(P(hole), fill=255)
    ma = ImageChops.subtract(mo, mh)

    layer = Image.new("RGBA", (N, N), (0, 0, 0, 0))

    # Warm light around the mark.
    for radius, strength in ((36, 0.56), (10, 0.6)):
        a = ma.filter(ImageFilter.GaussianBlur(radius * k)).point(lambda v, s=strength: int(v * s))
        glow = Image.merge("RGBA", (
            Image.new("L", (N, N), ORANGE[0]),
            Image.new("L", (N, N), ORANGE[1]),
            Image.new("L", (N, N), ORANGE[2]),
            a,
        ))
        layer = Image.alpha_composite(layer, glow)

    # The ribbon: a cream gradient from the top to the bottom.
    fill = gradient((N, N), CREAM_TOP, CREAM_BOT, 76).convert("RGBA")
    fill.putalpha(ma)
    layer = Image.alpha_composite(layer, fill)

    # The shaded fold on the right leg.
    mf = Image.new("L", (N, N), 0)
    ImageDraw.Draw(mf).polygon(P(fold), fill=255)
    mf = ImageChops.multiply(mf.filter(ImageFilter.GaussianBlur(3 * k)), ma).point(lambda v: int(v * 0.52))
    fold_layer = Image.new("RGBA", (N, N), FOLD + (0,))
    fold_layer.putalpha(mf)
    layer = Image.alpha_composite(layer, fold_layer)

    # Camera: a soft dark shadow first, then the cream body.
    cm = camera_mask()
    shadow = ImageChops.offset(cm.filter(ImageFilter.GaussianBlur(7 * k)), 0, int(6 * k)).point(lambda v: int(v * 0.55))
    sh_layer = Image.new("RGBA", (N, N), (8, 6, 4, 0))
    sh_layer.putalpha(shadow)
    layer = Image.alpha_composite(layer, sh_layer)

    cam = gradient((N, N), CAM_TOP, CAM_BOT, 68).convert("RGBA")
    cam.putalpha(cm)
    layer = Image.alpha_composite(layer, cam)

    # Dark lens.
    d = ImageDraw.Draw(layer)
    cx, cy, r = LENS
    d.ellipse([(cx - r) * k, (cy - r) * k, (cx + r) * k, (cy + r) * k], fill=DARK + (255,))

    # Small glass highlight on the upper left of the lens.
    hl = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    hd = ImageDraw.Draw(hl)
    rr = 4.4 * k
    for ang in range(184, 254, 2):
        hx = (cx + 25 * math.cos(math.radians(ang))) * k
        hy = (cy + 25 * math.sin(math.radians(ang))) * k
        hd.ellipse([hx - rr, hy - rr, hx + rr, hy + rr], fill=HILITE + (255,))
    layer = Image.alpha_composite(layer, hl)

    # Orange shutter light.
    d = ImageDraw.Draw(layer)
    dx, dy, dr = DOT
    d.ellipse([(dx - dr) * k, (dy - dr) * k, (dx + dr) * k, (dy + dr) * k], fill=ORANGE_DOT + (255,))

    _GLYPH = layer
    return layer


# ---------- backgrounds and final icons ----------

def square_bg(size, circle=False):
    n = size * 2
    k = n / float(GRID)
    base = gradient((n, n), BG_TOP, BG_BOT, 90).convert("RGBA")

    # Faint warm light behind the mark.
    warm = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    ImageDraw.Draw(warm).ellipse([190 * k, 230 * k, 880 * k, 920 * k], fill=(255, 126, 50, 42))
    base = Image.alpha_composite(base, warm.filter(ImageFilter.GaussianBlur(120 * k)))

    # Warm rim light along the bottom edge.
    rim = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    ImageDraw.Draw(rim).ellipse([210 * k, 990 * k, 810 * k, 1130 * k], fill=(255, 132, 52, 185))
    base = Image.alpha_composite(base, rim.filter(ImageFilter.GaussianBlur(24 * k)))

    mask = Image.new("L", (n, n), 0)
    md = ImageDraw.Draw(mask)
    if circle:
        md.ellipse([0, 0, n - 1, n - 1], fill=255)
    else:
        md.rounded_rectangle([0, 0, n - 1, n - 1], radius=int(n * 0.235), fill=255)
    out = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    out.paste(base, (0, 0), mask)
    return out.resize((size, size), Image.LANCZOS)


def square(size, circle=False):
    img = square_bg(size, circle=circle)
    img.alpha_composite(glyph_layer().resize((size, size), Image.LANCZOS))
    return img


def foreground(px, scale=0.68):
    """Adaptive foreground: the mark centred inside the 66% safe zone."""
    g = glyph_layer()
    # Move the artwork centre (561, 507) to the middle of the grid.
    centred = ImageChops.offset(g, -int(49 * SS), int(5 * SS))
    inner = max(8, int(round(px * scale)))
    fg = Image.new("RGBA", (px, px), (0, 0, 0, 0))
    fg.alpha_composite(centred.resize((inner, inner), Image.LANCZOS), ((px - inner) // 2, (px - inner) // 2))
    return fg


def save(img, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, "PNG", optimize=True)


# Launcher icons (legacy + round)
densities = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
for name, px in densities.items():
    base = os.path.join(RES, f"mipmap-{name}")
    save(square(px), os.path.join(base, "ic_launcher.png"))
    save(square(px, circle=True), os.path.join(base, "ic_launcher_round.png"))
    save(foreground(px), os.path.join(base, "ic_launcher_foreground.png"))

# Web icons
for px in (180, 192, 512):
    save(square(px), os.path.join(WWW, f"icon-{px}.png"))

print("icons written")
