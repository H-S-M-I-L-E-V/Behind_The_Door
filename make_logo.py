#!/usr/bin/env python3
"""make_logo.py — ստեղծում է logo.png, logo.svg, logo-banner.png, favicon.png (pixel-art դռան լոգո)"""
import random, math
from PIL import Image, ImageDraw, ImageFont
N = 64
img = Image.new('RGBA', (N, N), (0, 0, 0, 0))
d = ImageDraw.Draw(img)
def px(x, y, c): 
    if 0 <= x < N and 0 <= y < N: img.putpixel((x, y), c)
def rect(x0, y0, x1, y1, c): d.rectangle([x0, y0, x1, y1], fill=c)
# ֆոն՝ գիշերային երկինք (կլորացված քառակուսի)
bg = Image.new('RGBA', (N, N), (0, 0, 0, 0)); bd = ImageDraw.Draw(bg)
for y in range(N):
    t = y / N
    c = (int(8 + 30 * t), int(12 + 38 * t), int(34 + 62 * t), 255)
    bd.line([(0, y), (N, y)], fill=c)
mask = Image.new('L', (N, N), 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, N - 1, N - 1], radius=10, fill=255)
img.paste(bg, (0, 0), mask)
d = ImageDraw.Draw(img)
random.seed(7)
for _ in range(26):
    x, y = random.randint(3, 60), random.randint(3, 34)
    if mask.getpixel((x, y)): px(x, y, (200, 215, 255, 255))
# լուսին
for x in range(-5, 6):
    for y in range(-5, 6):
        if x * x + y * y <= 20: px(50 + x, 11 + y, (232, 238, 252, 255))
for x in range(-4, 5):
    for y in range(-4, 5):
        if (x - 2) ** 2 + (y + 1) ** 2 <= 14: px(50 + x, 11 + y, (14, 22, 52, 255))
# ձյունածածկ գետին
rect(0, 52, 63, 63, (188, 203, 230, 255)); rect(0, 52, 63, 53, (231, 239, 255, 255)); rect(0, 58, 63, 59, (169, 185, 216, 255))
img.paste(bg, (0, 0), Image.eval(mask, lambda v: 0))  # no-op
# դռան շրջանակ ու դուռ
rect(16, 12, 47, 56, (74, 47, 28, 255)); rect(18, 14, 45, 56, (122, 82, 50, 255)); rect(20, 16, 43, 56, (84, 54, 32, 255))
for y in (20, 38): rect(23, y, 40, y + 12, (62, 40, 24, 255)); rect(23, y, 40, y, (110, 76, 46, 255))
rect(23, 34, 40, 36, (62, 40, 24, 255))
# լապտեր + լույս
rect(30, 6, 33, 7, (30, 30, 30, 255)); rect(30, 8, 33, 11, (246, 210, 122, 255)); rect(29, 12, 34, 12, (30, 30, 30, 255))
for x in range(-14, 15):
    for y in range(0, 12):
        r = math.hypot(x, y * 1.4)
        if r < 14 and img.getpixel((32 + x, 12 + y))[:3] in [(84, 54, 32), (122, 82, 50)]:
            c = img.getpixel((32 + x, 12 + y)); k = 1 - r / 14
            px(32 + x, 12 + y, (min(255, int(c[0] + 60 * k)), min(255, int(c[1] + 45 * k)), min(255, int(c[2] + 20 * k)), 255))
# դռան բռնակ
rect(40, 36, 42, 38, (214, 178, 96, 255))
# դիտանցք + աչք
for x in range(-5, 6):
    for y in range(-5, 6):
        if x * x + y * y <= 25: px(32 + x, 27 + y, (20, 14, 10, 255))
for x in range(-4, 5):
    for y in range(-3, 4):
        if (x / 4.2) ** 2 + (y / 2.6) ** 2 <= 1: px(32 + x, 27 + y, (255, 244, 200, 255))
for x in range(-1, 2):
    for y in range(-2, 3):
        if x * x + y * y <= 3: px(32 + x, 27 + y, (190, 30, 30, 255))
px(32, 27, (10, 10, 10, 255))
# ձյան փաթիլներ
for (x, y) in [(8, 20), (12, 36), (54, 24), (58, 40), (6, 46), (52, 48), (10, 8)]:
    px(x, y, (240, 246, 255, 255)); px(x - 1, y, (200, 214, 245, 255)); px(x + 1, y, (200, 214, 245, 255)); px(x, y - 1, (200, 214, 245, 255)); px(x, y + 1, (200, 214, 245, 255))
# ստվերներ (գետնին)
rect(14, 56, 49, 57, (120, 135, 170, 255))
img.save('logo_64.png')
img.resize((1024, 1024), Image.NEAREST).save('logo.png')
img.resize((256, 256), Image.NEAREST).save('logo_256.png')
img.resize((64, 64), Image.NEAREST).save('favicon.png')
# SVG (pixel-perfect rects)
px_data = img.load(); out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" shape-rendering="crispEdges">']
for y in range(N):
    x = 0
    while x < N:
        c = px_data[x, y]
        if c[3] == 0: x += 1; continue
        x2 = x
        while x2 + 1 < N and px_data[x2 + 1, y] == c: x2 += 1
        out.append('<rect x="%d" y="%d" width="%d" height="1" fill="#%02x%02x%02x"/>' % (x, y, x2 - x + 1, c[0], c[1], c[2]))
        x = x2 + 1
out.append('</svg>'); open('logo.svg', 'w').write('\n'.join(out))
# բաններ՝ տեքստով (DejaVu-ն աջակցում է հայերեն, կիրիլիցա, լատիներեն)
try:
    fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 96)
    fs = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 40)
    B = Image.new('RGBA', (1600, 600), (7, 11, 28, 255)); bdr = ImageDraw.Draw(B)
    for y in range(600): bdr.line([(0, y), (1600, y)], fill=(8 + y // 30, 12 + y // 22, 34 + y // 8, 255))
    B.paste(img.resize((480, 480), Image.NEAREST), (60, 60), img.resize((480, 480), Image.NEAREST))
    bdr.text((620, 150), 'Դռան Հետևում', font=fb, fill=(255, 255, 255, 255))
    bdr.text((624, 330), 'Ո՞վ է թակում գիշերով', font=fs, fill=(255, 207, 107, 255))
    bdr.text((624, 400), 'Who knocks at night?', font=fs, fill=(150, 165, 210, 255))
    B.convert('RGB').save('logo-banner.png')
except Exception as e:
    print('banner skipped:', e)
import os; os.remove('logo_64.png')
print('ok')
