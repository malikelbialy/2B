# Puts the company's real logo over the misspelled ones in the stand picture, and clears three lines of unreadable print.
import cv2, numpy as np
from PIL import Image
src = cv2.imread('/mnt/user-data/uploads/b052337b-image.jpg').astype(np.float32)
def clear(img, box, ring, pad=3):
    x0, y0, x1, y1 = box; X0, Y0, X1, Y1 = ring
    yy, xx = np.mgrid[Y0:Y1, X0:X1]; inside = (xx >= x0) & (xx < x1) & (yy >= y0) & (yy < y1)
    u, v = (xx - X0) / (X1 - X0), (yy - Y0) / (Y1 - Y0); A = np.stack([np.ones_like(u), u, v, u * v, u * u, v * v], -1)
    m = np.zeros(inside.shape, np.float32); m[inside] = 1; m = cv2.GaussianBlur(cv2.dilate(m, np.ones((pad, pad))), (0, 0), 1.2)[..., None]
    patch = img[Y0:Y1, X0:X1]; bg = np.empty_like(patch)
    ok = ~inside
    for _ in range(4):  # keep only the plain panel: print, pipes and shadows fall out of the fit
        g = patch.mean(-1); k, *_ = np.linalg.lstsq(A[ok], g[ok], rcond=None); ok = ~inside & (np.abs(g - A @ k) < 2.5)
    for c in range(3): k, *_ = np.linalg.lstsq(A[ok], patch[..., c][ok], rcond=None); bg[..., c] = A @ k
    bg += np.random.default_rng(2).normal(0, .8, bg.shape[:2])[..., None]
    img[Y0:Y1, X0:X1] = patch * (1 - m) + bg * m
SMALL = [(396, 1), (764.5, 2), (1132.5, 3)]
for x, _ in SMALL: clear(src, (int(x) - 1, 268, int(x) + 57, 340), (int(x) - 5, 262, int(x) + 62, 343 if x < 1100 else 341))
clear(src, (931, 100, 1003, 190), (926, 95, 1012, 197))
# the three unreadable lines: every letter on the panel is masked while the panel is rebuilt, then only the rows below y=304 are replaced
X0, Y0, X1, Y1, FROM = 268, 264, 393, 345, 304
part = np.clip(src[Y0:Y1, X0:X1], 0, 255).astype(np.uint8); g = part.astype(np.float32).min(-1)
m = (cv2.morphologyEx(g, cv2.MORPH_CLOSE, np.ones((13, 13))) - g > 5).astype(np.uint8); m = cv2.dilate(m, np.ones((5, 5)))
m[:, :6] = 0  # the pipe on the left stays
fill = cv2.GaussianBlur(cv2.inpaint(part, m, 6, cv2.INPAINT_TELEA).astype(np.float32), (0, 0), 2.5)
a = m.astype(np.float32); a[:FROM - Y0] = 0; a[-3:] = 0; a = cv2.GaussianBlur(a, (0, 0), .7)[..., None]
src[Y0:Y1, X0:X1] = src[Y0:Y1, X0:X1] * (1 - a) + fill * a
K = 1920 / 1344
big = Image.fromarray(cv2.cvtColor(np.clip(src, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB)).resize((1920, 1080), Image.LANCZOS)
logo = Image.open('/home/claude/2b/contact-form/logo-hero.webp').convert('RGBA')
def put(cx, top, h):
    H = round(h * K); W = round(H * logo.width / logo.height); l = logo.resize((W, H), Image.LANCZOS); big.paste(l, (round(cx * K - W / 2), round(top * K)), l)
for x, _ in SMALL: put(x + 27.5, 270, 69)
put(966.5, 102, 87)
big.save('stand.png'); big.save('/home/claude/2b/contact-form/stand-hero.webp', quality=82, method=6)
z = [big.crop([round(v * K) for v in b]) for b in ((200, 215, 470, 355), (580, 215, 850, 355), (890, 215, 1200, 355), (340, 90, 1010, 200))]
W = max(z[0].width + z[1].width + 10, z[2].width, z[3].width); s = Image.new('RGB', (W, z[0].height + z[2].height + z[3].height + 20), 'white')
s.paste(z[0], (0, 0)); s.paste(z[1], (z[0].width + 10, 0)); s.paste(z[2], (0, z[0].height + 10)); s.paste(z[3], (0, z[0].height + z[2].height + 20)); s.resize((s.width * 3 // 2, s.height * 3 // 2), Image.LANCZOS).save('after.png')
