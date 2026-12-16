# Genera los íconos de la edición LAB a partir de los originales: gira el color y añade una placa «LAB».
# Uso: python3 tools/assets-lab.py   → assets/lab-*.png
import os, glob
from PIL import Image, ImageDraw, ImageFont
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
def font(px):
    for f in [os.path.join(A, '..', 'src', 'fonts', 'titulos.woff')] + glob.glob('/usr/share/fonts/**/*Bold*.ttf', recursive=True):
        try: return ImageFont.truetype(f, px)
        except Exception: pass
    return ImageFont.load_default()
def hue(im, deg):
    rgba = im.convert('RGBA'); a = rgba.getchannel('A')
    h, s, v = rgba.convert('RGB').convert('HSV').split()
    h = h.point(lambda x: (x + int(deg * 255 / 360)) % 256)
    out = Image.merge('HSV', (h, s, v)).convert('RGB'); out.putalpha(a); return out
def badge(im, frac=.30, text='LAB', top=False):
    im = im.copy(); W, H = im.size; d = ImageDraw.Draw(im); bh = int(H * frac * .42); bw = int(W * frac * 1.05)
    x0, y0 = W - bw - int(W * .06), (int(H * .14) if top else H - bh - int(H * .06))
    d.rounded_rectangle([x0, y0, x0 + bw, y0 + bh], radius=bh // 3, fill=(255, 194, 58, 255), outline=(0, 0, 0, 255), width=max(2, W // 128))
    f = font(int(bh * .78)); tb = d.textbbox((0, 0), text, font=f)
    d.text((x0 + (bw - (tb[2] - tb[0])) / 2 - tb[0], y0 + (bh - (tb[3] - tb[1])) / 2 - tb[1]), text, font=f, fill=(10, 4, 24, 255)); return im
for n in ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon.png']:
    im = hue(Image.open(os.path.join(A, n)), 130)
    if n != 'favicon.png': im = badge(im, .34 if 'maskable' not in n else .26)
    im = im.convert('RGB') if n == 'apple-touch-icon.png' else im
    im.save(os.path.join(A, 'lab-' + n))
c = badge(Image.open(os.path.join(A, 'compartir.png')).convert('RGBA'), .22, 'EDICIÓN LAB', True); c.convert('RGB').save(os.path.join(A, 'lab-compartir.png'))
print('íconos LAB listos')
