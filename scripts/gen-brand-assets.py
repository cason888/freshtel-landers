"""
Generate favicon set + OG share image with proper Maxis branding.
Output: public/favicon-32.png, favicon-192.png, apple-touch-icon.png, favicon.ico, og-share.png
"""
import os, sys, struct
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
PUB = os.path.join(ROOT, 'public')

GREEN = (64, 199, 6)
GREEN_DARK = (46, 160, 0)
NAVY = (0, 35, 145)
NAVY_DARK = (0, 19, 88)
WHITE = (255, 255, 255)


def load_font(size, bold=True):
    candidates = [
        r"C:\Windows\Fonts\seguiblk.ttf",  # Segoe UI Black
        r"C:\Windows\Fonts\seguibl.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\arial.ttf",
    ] if bold else [r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"]
    for f in candidates:
        if os.path.exists(f):
            try:
                return ImageFont.truetype(f, size)
            except Exception:
                continue
    return ImageFont.load_default()


def make_favicon(size: int, out_path: str):
    """Clean squircle on Maxis green with bold white 'm'. Subtle top sheen only."""
    s = size
    sup = max(s * 4, 256)  # supersample for smoothness
    d = ImageDraw.Draw  # type alias

    radius = int(sup * 0.22)
    # base squircle
    bg = Image.new('RGBA', (sup, sup), (0, 0, 0, 0))
    bgd = d(bg)
    bgd.rounded_rectangle((0, 0, sup, sup), radius=radius, fill=GREEN)

    # subtle top sheen (lighter band on the upper 35%)
    sheen = Image.new('RGBA', (sup, sup), (0, 0, 0, 0))
    sd = d(sheen)
    sd.rounded_rectangle((0, 0, sup, int(sup * 0.55)), radius=radius, fill=(120, 230, 80, 90))
    sheen = sheen.filter(ImageFilter.GaussianBlur(int(sup * 0.05)))
    # clip sheen to squircle
    mask = Image.new('L', (sup, sup), 0)
    md = d(mask)
    md.rounded_rectangle((0, 0, sup, sup), radius=radius, fill=255)
    sheen.putalpha(mask)
    bg = Image.alpha_composite(bg, sheen)

    # bold white 'm' (Maxis-style wordmark)
    font = load_font(int(sup * 0.74), bold=True)
    text = 'm'
    txt_layer = Image.new('RGBA', (sup, sup), (0, 0, 0, 0))
    td = d(txt_layer)
    bbox = td.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = (sup - tw) // 2 - bbox[0]
    ty = (sup - th) // 2 - bbox[1] - int(sup * 0.05)
    # soft shadow first
    shadow = Image.new('RGBA', (sup, sup), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).text((tx, ty + int(sup * 0.02)), text, font=font, fill=(0, 30, 0, 110))
    shadow = shadow.filter(ImageFilter.GaussianBlur(int(sup * 0.012)))
    bg = Image.alpha_composite(bg, shadow)
    td.text((tx, ty), text, font=font, fill=WHITE + (255,))
    out = Image.alpha_composite(bg, txt_layer)
    out = out.resize((s, s), Image.LANCZOS)
    out.save(out_path, 'PNG')
    print(f"  wrote {out_path}  ({s}x{s})")


def make_ico(out_path: str):
    """Multi-resolution .ico (16, 32, 48)."""
    sizes = [16, 32, 48]
    imgs = []
    for s in sizes:
        tmp = os.path.join(PUB, f'__tmp_fv_{s}.png')
        make_favicon(s, tmp)
        imgs.append(Image.open(tmp))
    imgs[0].save(out_path, format='ICO', sizes=[(s, s) for s in sizes], append_images=imgs[1:])
    for s in sizes:
        try:
            os.remove(os.path.join(PUB, f'__tmp_fv_{s}.png'))
        except OSError:
            pass
    print(f"  wrote {out_path}")


def make_og(out_path: str):
    """1200x630 social share — Maxis fibre 3 months free promo, dark navy → green gradient."""
    W, H = 1200, 630
    img = Image.new('RGB', (W, H), NAVY_DARK)
    d = ImageDraw.Draw(img)

    # vertical gradient: deep navy → mid navy
    for y in range(H):
        t = y / H
        r = int(NAVY_DARK[0] * (1 - t) + 6 * t)
        g = int(NAVY_DARK[1] * (1 - t) + 16 * t)
        b = int(NAVY_DARK[2] * (1 - t) + 56 * t)
        d.line([(0, y), (W, y)], fill=(r, g, b))

    # radial green glow bottom-right
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    for r in range(700, 0, -20):
        a = int(40 * (1 - r / 700))
        gd.ellipse((W - r - 80, H - r - 60, W + r - 80, H + r - 60), fill=GREEN + (a,))
    glow = glow.filter(ImageFilter.GaussianBlur(40))
    img.paste(glow, (0, 0), glow)

    # diagonal accent stripes top-left
    accent = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ad = ImageDraw.Draw(accent)
    ad.polygon([(0, 0), (340, 0), (200, 200), (0, 140)], fill=GREEN + (90,))
    accent = accent.filter(ImageFilter.GaussianBlur(2))
    img.paste(accent, (0, 0), accent)

    # logo block (top-left) — small leaf + maxis wordmark
    logo_y = 64
    f_logo = load_font(54, bold=True)
    # leaf swoosh accent (small)
    d.ellipse((58, logo_y - 4, 96, logo_y + 34), fill=GREEN)
    d.text((76, logo_y), 'maxis', font=f_logo, fill=WHITE)

    # eyebrow
    f_eyebrow = load_font(18, bold=True)
    d.text((70, 150), 'AUTHORISED MAXIS FIBRE RESELLER  ·  CHECK COVERAGE NOW', font=f_eyebrow, fill=GREEN)

    # main headline — sized to fit before the right badge
    f_h1 = load_font(78, bold=True)
    d.text((70, 200), 'Get Maxis Fibre', font=f_h1, fill=WHITE)
    f_h2 = load_font(96, bold=True)
    d.text((68, 290), '3 Months', font=f_h2, fill=GREEN)
    d.text((68, 395), 'FREE.', font=f_h2, fill=GREEN)

    # sub
    f_sub = load_font(24, bold=False)
    d.text((70, 510), 'Free WiFi 6 router  ·  Free installation  ·  Same-day setup', font=f_sub, fill=(220, 220, 240))

    # price chip bottom-left
    chip_x, chip_y = 70, 555
    chip_w, chip_h = 290, 56
    d.rounded_rectangle((chip_x, chip_y, chip_x + chip_w, chip_y + chip_h), radius=16, fill=GREEN)
    f_chip = load_font(26, bold=True)
    d.text((chip_x + 22, chip_y + 14), 'From RM89/mth', font=f_chip, fill=WHITE)

    # right side: '3 MONTHS FREE' badge ring — smaller, further right
    cx, cy = 1020, 315
    R = 180
    d.ellipse((cx - R, cy - R, cx + R, cy + R), fill=GREEN)
    d.ellipse((cx - R + 14, cy - R + 14, cx + R - 14, cy + R - 14), outline=WHITE, width=5)
    f_big = load_font(190, bold=True)
    d.text((cx - 80, cy - 138), '3', font=f_big, fill=WHITE)
    f_mid = load_font(30, bold=True)
    d.text((cx - 64, cy + 60), 'MONTHS', font=f_mid, fill=WHITE)
    d.text((cx - 40, cy + 100), 'FREE', font=f_mid, fill=WHITE)

    # tiny tag rotated diagonally
    img.save(out_path, 'PNG', optimize=True)
    print(f"  wrote {out_path}")


if __name__ == '__main__':
    print("→ favicons")
    make_favicon(32, os.path.join(PUB, 'favicon-32.png'))
    make_favicon(192, os.path.join(PUB, 'favicon-192.png'))
    make_favicon(180, os.path.join(PUB, 'apple-touch-icon.png'))
    make_favicon(512, os.path.join(PUB, 'maskable-icon-512.png'))
    print("→ favicon.ico")
    make_ico(os.path.join(PUB, 'favicon.ico'))
    print("→ og share image")
    make_og(os.path.join(PUB, 'og-share.png'))
    print("done.")
