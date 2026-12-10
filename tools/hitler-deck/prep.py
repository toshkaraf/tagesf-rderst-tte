# Crops img/raw_* (Wikimedia Commons thumbnails) into 3:4 arch frames (img/p<N>_c.jpg, title_t.jpg) and writes credits into slides.json.
# Portraits keep the top (faces); focus per slide can be set in FOCUS as (fx, fy) in 0..1.
import json, glob, os
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)) + '/'
IMG = D + 'img/'
AR = 0.75
CREDIT = {
 "p2": "Jo Oh (Foto, CC BY-SA 3.0) / Wikimedia Commons",
 "p3": "Thomas Ledl (Foto, CC BY-SA 3.0 at) / Wikimedia Commons",
 "p5": "Unbekannt (Foto, 1906, gemeinfrei) / Wikimedia Commons",
 "p6": "Unbekannt (Postkarte, um 1910) / Library of Congress",
 "p7": "Felix Schwormstädt (Zeichnung, 1917) / Library of Congress",
 "p9": "Foto, um 1915 / Library of Congress",
 "p10": "Kolchak1923 (Foto, gemeinfrei) / Wikimedia Commons",
 "p12": "thomas springer (Foto, gemeinfrei) / Wikimedia Commons",
 "p13": "Porträt von Paul von Hindenburg, 1917 / Library of Congress",
 "p14": "NSDAP-Wahlplakat, 1932 / Library of Congress",
 "p16": "Unbekannt (Foto, gemeinfrei) / Wikimedia Commons",
 "p17": "Berlin-George (Foto einer Banknote, gemeinfrei) / Wikimedia Commons",
 "p18": "Aarne Pietinen Oy (Foto, 1932, CC BY 4.0) / Wikimedia Commons",
 "p19": "Unbekannt (Stereofoto, um 1920) / Library of Congress",
 "p20": "Foto, gemeinfrei / Wikimedia Commons",
 "p22": "Foto, 1920 / Library of Congress",
 "p23": "KaterBegemot (Foto, CC BY 3.0) / Wikimedia Commons",
 "p24": "Walt Disney / Ub Iwerks (1928, gemeinfrei) / Wikimedia Commons",
 "p25": "Foto der Nobelpreis-Medaille, 1913 / Library of Congress",
 "p26": "Werbeplakat, 1917 / Library of Congress",
 "p27": "No 5 Army Film & Photographic Unit (Foto, 1945, gemeinfrei) / Wikimedia Commons",
 "p29": "Dietmar Rabich (Foto, CC BY-SA 4.0) / Wikimedia Commons",
 "p30": "Andreas Praefcke (Foto, gemeinfrei) / Wikimedia Commons"
}
TITLE_CREDIT = 'Thomas Wolf (Foto, CC BY-SA 3.0) / Wikimedia Commons'
FOCUS = {}
LEFT_HALF = {'p19'}  # stereograph: use only the left frame  # e.g. {'p6': (0.3, 0.5)}
def crop(src, dst, fx=0.5, fy=None, lo=AR, hi=AR):
    # clamps the aspect ratio into [lo, hi]; the deck shows tall images in an arch, wide ones in a landscape frame
    im = Image.open(src).convert('RGB'); w, h = im.size; ar = w / h
    t = min(max(ar, lo), hi)
    if ar > t:
        nw = round(h * t); x = round((w - nw) * fx); im = im.crop((x, 0, x + nw, h))
    elif ar < t:
        nh = round(w / t); fy = 0.12 if fy is None else fy; y = round((h - nh) * fy); im = im.crop((0, y, w, y + nh))
    im.thumbnail((900, 1200)); im.save(dst, quality=88); return round(im.size[0] / im.size[1], 3)
J = json.load(open(D + 'slides.json'))
for s in J['slides']:
    k = 'p%d' % s['n']
    f = glob.glob(IMG + 'raw_' + k + '.*')
    if s.get('vid') or not f: continue
    fx, fy = FOCUS.get(k, (0.5, None))
    if k in LEFT_HALF:
        _im = Image.open(f[0]); _im.crop((round(_im.size[0] * 0.07), round(_im.size[1] * 0.07), round(_im.size[0] * 0.49), round(_im.size[1] * 0.95))).save(IMG + '_half.jpg'); f = [IMG + '_half.jpg']
    s['ar'] = crop(f[0], IMG + k + '_c.jpg', fx, fy, 0.75, 1.6); s['credit'] = CREDIT[k]
J['titleCredit'] = TITLE_CREDIT
f = glob.glob(IMG + 'raw_title.*')
if f and 'title' in LEFT_HALF:
    _im = Image.open(f[0]); _im.crop((round(_im.size[0] * 0.07), round(_im.size[1] * 0.07), round(_im.size[0] * 0.49), round(_im.size[1] * 0.95))).save(IMG + '_half.jpg'); f = [IMG + '_half.jpg']
if f: crop(f[0], IMG + 'title_t.jpg', *FOCUS.get('title', (0.5, None)))
json.dump(J, open(D + 'slides.json', 'w'), ensure_ascii=False, indent=1)
print('done', len(glob.glob(IMG + 'p*_c.jpg')))
