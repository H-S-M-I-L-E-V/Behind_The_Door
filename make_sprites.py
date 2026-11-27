#!/usr/bin/env python3
"""
make_sprites.py - herosner.zip-i nkarnery (fonov) darnum e artaqin PNG-ner (ardyunq fayler)
Use: python3 make_sprites.py  <herosner_papka>  <ardyunqi_papka>
Fonn heracvum e flood-fill-ov, ev trpi ստվերը (shadow) darnum e kisatiranc (translucent).
"""
import sys, os, glob
import numpy as np
from PIL import Image
from collections import deque
from scipy import ndimage as ndi

def border_palette(a, tol_q=16):
    h, w, _ = a.shape
    pts = np.concatenate([a[0, :, :3], a[-1, :, :3], a[:, 0, :3], a[:, -1, :3]])
    q = (pts // tol_q) * tol_q
    vals, counts = np.unique(q, axis=0, return_counts=True)
    order = np.argsort(-counts)
    pal = []
    total = counts.sum()
    for i in order:
        if counts[i] / total < 0.015: break
        pal.append(vals[i] + tol_q // 2)
    return np.array(pal, dtype=np.int32)

def near_palette(rgb, pal, tol):
    d = np.full(rgb.shape[:2], 9999, dtype=np.int32)
    for p in pal:
        dd = np.abs(rgb.astype(np.int32) - p).max(axis=2)
        d = np.minimum(d, dd)
    return d <= tol

def ai_cutout(path):
    """Բարդ ֆոների (վանդակավոր պատ և այլն) համար՝ rembg (pip install rembg onnxruntime)"""
    from rembg import remove, new_session
    global _SESSION
    try: _SESSION
    except NameError: _SESSION = new_session('u2net')
    im = Image.open(path).convert('RGB')
    # մեծացնում ենք, որ մոդելը լավ աշխատի, հետո նորից փոքրացնում ենք nearest-ով
    k = 3 if max(im.size) < 400 else 1
    big = im.resize((im.width*k, im.height*k), Image.NEAREST)
    res = np.array(remove(big, session=_SESSION).convert('RGBA'))
    al = res[..., 3] > 120
    lab, n = ndi.label(al)
    if n > 1:
        sizes = ndi.sum(al, lab, range(1, n+1))
        al = np.isin(lab, np.where(sizes >= sizes.max()*0.05)[0] + 1)
    al = ndi.binary_fill_holes(al)
    res[..., 3] = np.where(al, 255, 0)
    out = Image.fromarray(res, 'RGBA').resize(im.size, Image.NEAREST)
    # եզրերը մի փոքր մաքրել
    arr = np.array(out)
    arr[..., :3] = np.array(im)
    out = Image.fromarray(arr, 'RGBA')
    bbox = out.getchannel('A').getbbox()
    return out.crop(bbox) if bbox else out

def cutout(path, tol=20, shadow=True):
    im = Image.open(path).convert('RGBA')
    a = np.array(im)
    if (a[..., 3] < 10).mean() > 0.05:
        out = a.copy()  # alpha-ն արդեն կա
        # թույլ կիսաթափանցիկ մոխրագույն «շերտերը» (ֆոնի մնացորդներ) մաքրել
        out[..., 3] = np.where(out[..., 3] < 80, 0, out[..., 3])
    else:
        rgb = a[..., :3]
        pal = border_palette(a)
        cand = near_palette(rgb, pal, tol)
        lab, n = ndi.label(cand)
        border_labels = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
        bg = np.isin(lab, list(border_labels))
        h, w = bg.shape
        fg = ~bg
        # ստվեր: ներքևի մասում չեզոք մուգ-մոխրագույն
        if shadow:
            lum = rgb.astype(np.int32).mean(axis=2)
            sat = rgb.astype(np.int32).max(axis=2) - rgb.astype(np.int32).min(axis=2)
            bgl = np.median(lum[bg]) if bg.any() else 150
            low = np.zeros_like(fg); low[int(h*0.78):] = True
            sc = fg & low & (sat < 14) & (lum < bgl - 18) & (lum > bgl - 95)
            # ընտրել ամենահաճախ մուգ գույնը
            if sc.sum() > 30:
                vals = (rgb[sc] // 8)
                u, c = np.unique(vals, axis=0, return_counts=True)
                sh = u[np.argmax(c)] * 8 + 4
                near = np.abs(rgb.astype(np.int32) - sh).max(axis=2) <= 16
                near &= low & fg
                lab2, n2 = ndi.label(near)
                # միայն խոշոր բաղադրիչներ, որ դիպչում են bg-ին
                dil = ndi.binary_dilation(bg, iterations=2)
                keep = np.zeros_like(near)
                for k in range(1, n2 + 1):
                    comp = lab2 == k
                    if comp.sum() > 60 and (comp & dil).any():
                        keep |= comp
                shadow_mask = keep
            else:
                shadow_mask = np.zeros_like(fg)
        else:
            shadow_mask = np.zeros_like(fg)
        # փոքր կղզիներ (թափված pixels) մաքրել
        main = fg & ~shadow_mask
        lab3, n3 = ndi.label(main)
        if n3 > 1:
            sizes = ndi.sum(main, lab3, range(1, n3 + 1))
            big = np.where(sizes >= max(40, sizes.max() * 0.02))[0] + 1
            main = np.isin(lab3, big)
        # ներսի անցքեր լցնել
        main = ndi.binary_fill_holes(main) | main
        out = a.copy()
        out[..., 3] = 0
        out[main, 3] = 255
        # եզրագծի անհարթություն՝ փոքր erode 1px ճերմակ halo-ի դեմ (միայն JPG-ներ)
        er = ndi.binary_erosion(main, iterations=1)
        edge = main & ~er
        out[edge, 3] = 200
        sm = shadow_mask & ~main
        out[sm] = [0, 0, 0, 85]
    img = Image.fromarray(out.astype(np.uint8), 'RGBA')
    bbox = img.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    if bbox: img = img.crop(bbox)
    return limit(img)

def limit(img, maxh=520):
    if img.height > maxh:
        r = maxh / img.height
        img = img.resize((max(1, int(img.width * r)), maxh), Image.BOX)
    return img

NAMES = {
    'Ashot .jpeg': 'ashot.png', 'Harut1.png': 'harut_chair.png', 'Harut2.jpeg': 'harut.png',
    'Heno.jpeg': 'heno.png', 'Mari1.jpeg': 'mari.png', 'Mari2.jpeg': 'mari_crown.png',
    'Mariana .jpeg': 'mariana.png', 'Narek1.png': 'narek_broom.png', 'Narek2.png': 'narek_kid.png',
    'Nune .jpeg': 'nune_violin.png', 'Nune.png': 'nune.png', 'Syuzi.jpeg': 'syuzi.png',
    'Vahagn.png': 'vahagn.png', 'shamshyan.png': 'shamshyan.png',
    'srtikavorner.jpg': 'trio.png', '2Hiqler.JPG': 'duo.png',
    'Tigran.JPG': 'tigran.png', 'Narek_B.jpeg': 'narek_b.png', 'Heno2.JPG': 'heno2.png',
}
AI_ONLY = {'Heno.jpeg', 'Syuzi.jpeg', 'Mariana .jpeg', 'Harut2.jpeg', '2Hiqler.JPG', 'Tigran.JPG', 'Narek_B.jpeg', 'Heno2.JPG'}
if __name__ == '__main__':
    src = sys.argv[1] if len(sys.argv) > 1 else 'herosner'
    dst = sys.argv[2] if len(sys.argv) > 2 else '.'
    os.makedirs(dst, exist_ok=True)
    for f in sorted(os.listdir(src)):
        if f not in NAMES: continue
        tol = 26 if f in ('Heno.jpeg','Mariana .jpeg','Syuzi.jpeg','srtikavorner.jpg') else 20
        if f in AI_ONLY:
            img = limit(ai_cutout(os.path.join(src, f))); img.save(os.path.join(dst, NAMES[f])); print(f, '(ai) ->', NAMES[f], img.size); continue
        img = cutout(os.path.join(src, f), tol=tol, shadow=f not in ('2Hiqler.JPG','Narek2.png','Vahagn.png','srtikavorner.jpg'))
        img.save(os.path.join(dst, NAMES[f]))
        print(f, '->', NAMES[f], img.size)
