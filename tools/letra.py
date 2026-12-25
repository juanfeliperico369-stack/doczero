#!/usr/bin/env python3
"""DOC ELEMENT · la letra del juego. Hace «Doc Linóleo» (títulos) y «Doc Texto» (lectura) desde fuentes con licencia OFL,
y «Doc Signos» (los íconos) desde tools/signos.py.
Doc Linóleo: cada letra se talla como en un grabado de linóleo. Las curvas quedan en cortes rectos de gubia, las esquinas se
muerden y cada letra tiene dos tallas que se turnan (en ELEMENT no hay dos E iguales).
Uso: python3 tools/letra.py <carpeta con @fontsource de npm> <carpeta de salida>      Necesita: pip install fonttools brotli shapely"""
import sys, math, random, io, os
from fontTools.ttLib import TTFont, newTable
from fontTools.merge import Merger
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools import subset

def base(src, name, w):
    """une latín, latín extendido y cirílico de una fuente"""
    fs = []
    for s in ('latin', 'latin-ext', 'cyrillic'):
        p = f'{src}/{name}/files/{name}-{s}-{w}-normal.woff2'
        if os.path.exists(p):
            f = TTFont(p); f.flavor = None; q = os.path.join(sys.argv[2], f'_{name}_{s}_{w}.ttf'); f.save(q); fs.append(q)
    m = Merger().merge(fs); [os.remove(q) for q in fs]; return m

def rename(f, fam, lic):
    n = f['name']; n.names = []
    for i, t in ((1, fam), (2, 'Regular'), (4, fam), (6, fam.replace(' ', '').replace('ó', 'o')), (0, lic), (13, 'SIL Open Font License 1.1 · https://openfontlicense.org')): n.setName(t, i, 3, 1, 0x409)

def scripts(f, g, k=.62):
    """números arriba y abajo (¹⁹⁷Au, H₂O): cifras de la fuente más gruesa, a escala, todas iguales"""
    cg = g.getBestCmap(); gs = g.getGlyphSet(); em = f['head'].unitsPerEm; L = {}
    if 'GSUB' in g:
        for fr in g['GSUB'].table.FeatureList.FeatureRecord:
            if fr.FeatureTag == 'lnum':
                for li in fr.Feature.LookupListIndex:
                    for st in g['GSUB'].table.LookupList.Lookup[li].SubTable: L.update(getattr(getattr(st, 'ExtSubTable', st), 'mapping', {}))
    order = list(f.getGlyphOrder()); M = {}
    for up, chars in ((1, '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'), (0, '₀₁₂₃₄₅₆₇₈₉₊₋')):
        for c, d in zip(chars, '0123456789+−'):
            n = cg.get(ord(d)) or cg[ord('-')]; n = L.get(n, n); r = DecomposingRecordingPen(gs); gs[n].draw(r); pen = TTGlyphPen(None); t = TransformPen(pen, (k, 0, 0, k, 0, em * (.29 if up else -.12))); r.replay(t); nm = f'num{up}{ord(d):x}'
            f['glyf'].glyphs[nm] = q = pen.glyph(); q.recalcBounds(f['glyf']); f['hmtx'].metrics[nm] = (round(g['hmtx'][n][0] * k), getattr(q, 'xMin', 0)); order.append(nm); M[ord(c)] = nm
    f.setGlyphOrder(order); f['glyf'].glyphOrder = order; f['maxp'].numGlyphs = len(order)
    for t in f['cmap'].tables:
        if t.isUnicode(): t.cmap.update({u: n for u, n in M.items() if u < 65536})

def flat(rec, step):
    """contornos → polígonos: cada curva se corta en pocos tajos rectos"""
    out, cur, p0 = [], [], (0, 0)
    for op, a in rec:
        if op == 'moveTo': cur = [a[0]]; p0 = a[0]
        elif op == 'lineTo': cur.append(a[0]); p0 = a[0]
        elif op == 'qCurveTo':
            pts = list(a)
            if pts[-1] is None:                       # contorno sin puntos sobre la curva
                pts = pts[:-1]; s = ((pts[-1][0] + pts[0][0]) / 2, (pts[-1][1] + pts[0][1]) / 2); cur = [s]; p0 = s; pts = pts + [s]
            off, end = pts[:-1], pts[-1]; seg = []
            for i, c in enumerate(off):
                e = end if i == len(off) - 1 else ((c[0] + off[i + 1][0]) / 2, (c[1] + off[i + 1][1]) / 2); seg.append((c, e))
            if not seg: cur.append(end)
            line = [p0]; q = p0
            for c, e in seg:
                for k in range(1, 9): t = k / 8; line.append(((1 - t) ** 2 * q[0] + 2 * t * (1 - t) * c[0] + t * t * e[0], (1 - t) ** 2 * q[1] + 2 * t * (1 - t) * c[1] + t * t * e[1]))
                q = e
            L = sum(math.dist(line[i], line[i + 1]) for i in range(len(line) - 1)); n = max(1, round(L / step)); d = 0; k = 1
            for i in range(len(line) - 1):
                d += math.dist(line[i], line[i + 1])
                if d >= L * k / n - 1e-6 and k < n: cur.append(line[i + 1]); k += 1
            if seg: cur.append(end)
            p0 = end
        elif op in ('closePath', 'endPath'):
            if len(cur) > 1 and math.dist(cur[0], cur[-1]) < 2: cur.pop()
            if len(cur) > 2: out.append(cur)
            cur = []
    return out

def carve(cs, r, em, cut, jit):
    """muerde esquinas y mueve los cortes; r = azar propio de cada letra y talla"""
    res = []
    for c in cs:
        n = len(c); q = []; A = sum(c[i][0] * c[(i + 1) % n][1] - c[(i + 1) % n][0] * c[i][1] for i in range(n)); small = abs(A) / 2 < (em * .16) ** 2
        for i in range(n):
            a, p, b = c[i - 1], c[i], c[(i + 1) % n]; u = math.dist(a, p); v = math.dist(p, b)
            if u < 1 or v < 1: continue
            ang = abs(math.atan2((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]), (p[0] - a[0]) * (b[0] - p[0]) + (p[1] - a[1]) * (b[1] - p[1])))
            j = lambda k=1: (r.random() - .5) * 2 * em * jit * k * (.45 if small else 1)
            if ang > 1.0 and min(u, v) > em * .05 and r.random() < .62:   # esquina: un tajo
                m = em * cut * (.5 + r.random()); m1 = min(m, u * .35); m2 = min(m * (.5 + r.random()), v * .35)
                q.append((p[0] + (a[0] - p[0]) / u * m1 + j(.4), p[1] + (a[1] - p[1]) / u * m1 + j(.4))); q.append((p[0] + (b[0] - p[0]) / v * m2 + j(.4), p[1] + (b[1] - p[1]) / v * m2 + j(.4)))
            else: q.append((p[0] + j(), p[1] + j()))
            if v > em * .34 and ang > .8 and not small:                 # lado largo: la gubia no va derecha
                t = .35 + r.random() * .3; q.append((p[0] + (b[0] - p[0]) * t + j(.8), p[1] + (b[1] - p[1]) * t + j(.8)))
        if len(q) > 2: res.append(q)
    return res

def lino(src, out, name, w, chars):
    f = base(src, name, w); scripts(f, f); o = subset.Options(); o.layout_features = ['kern']; o.notdef_outline = True; o.hinting = False; s = subset.Subsetter(o); s.populate(unicodes=chars); s.subset(f)
    em = f['head'].unitsPerEm; gs = f.getGlyphSet(); glyf = f['glyf']; hm = f['hmtx']; cm = f.getBestCmap(); order = list(f.getGlyphOrder()); new = {}; letters = {g for u, g in cm.items() if chr(u).isalnum()}
    for g in order:
        p = DecomposingRecordingPen(gs); gs[g].draw(p); cs = flat(p.value, em * .115)
        for v in (0, 1) if g in letters else (0,):
            r = random.Random(f'{g}/{v}'); pen = TTGlyphPen(None); k = carve(cs, r, em, .034, .0075)
            if v: k = [[(x + (y - em * .3) * (-.018), y * 1.012 - em * .004) for x, y in c] for c in k]
            for c in k: pen.moveTo((round(c[0][0]), round(c[0][1]))); [pen.lineTo((round(x), round(y))) for x, y in c[1:]]; pen.closePath()
            new[g + ('.b' if v else '')] = (pen.glyph(), hm[g][0])
    f.setGlyphOrder(order + [g for g in new if g.endswith('.b')])
    for g, (gl, adv) in new.items(): glyf.glyphs[g] = gl; gl.recalcBounds(glyf); hm.metrics[g] = (adv, getattr(gl, 'xMin', 0))
    glyf.glyphOrder = f.getGlyphOrder(); f['maxp'].numGlyphs = len(f.getGlyphOrder())
    for t in ('GSUB', 'GDEF', 'GPOS', 'fpgm', 'prep', 'cvt ', 'gasp', 'STAT', 'DSIG'):
        if t in f and t != 'GPOS': del f[t]
    A = [g for g in order if g in letters]; kern = f['GPOS'] if 'GPOS' in f else None
    # turno de tallas: si la letra anterior ya es de la primera talla, esta va de la segunda
    addOpenTypeFeaturesFromString(f, f"@A=[{' '.join(A)}];@B=[{' '.join(g + '.b' for g in A)}];feature calt {{ sub @A @A' by @B; }} calt;", tables=['GSUB'])
    rename(f, 'Doc Linóleo', 'Talla propia de One Zero (Infinite Tree) sobre una fuente con licencia OFL: ver NOTICE.md'); f.flavor = 'woff2'; f.save(out); return len(new), os.path.getsize(out)

def text(src, out, name, w, chars):
    f = base(src, name, w); cm = f['cmap']
    # cifras de una misma altura y ancho para fórmulas y contadores
    g = f['GSUB'].table; mp = {}
    for tag in ('lnum', 'tnum'):
        for fr in g.FeatureList.FeatureRecord:
            if fr.FeatureTag == tag:
                for li in fr.Feature.LookupListIndex:
                    for st in g.LookupList.Lookup[li].SubTable:
                        st = getattr(st, 'ExtSubTable', st); mp.setdefault(tag, {}).update(getattr(st, 'mapping', {}))
    for t in cm.tables:
        for u, n in list(t.cmap.items()):
            if 48 <= u <= 57: n = mp.get('lnum', {}).get(n, n); t.cmap[u] = mp.get('tnum', {}).get(n, n)
    scripts(f, base(src, name, {500: 700, 800: 900}[w]))
    o = subset.Options(); o.layout_features = ['kern', 'mark', 'ccmp', 'locl']; o.hinting = False; s = subset.Subsetter(o); s.populate(unicodes=chars); s.subset(f); rename(f, 'Doc Texto', 'Subconjunto de una fuente con licencia OFL: ver NOTICE.md'); f.flavor = 'woff2'; f.save(out); return os.path.getsize(out)

def signs(out):
    import signos; from fontTools.fontBuilder import FontBuilder
    fb = FontBuilder(1000, isTTF=True); gl, cm, hm = {'.notdef': TTGlyphPen(None).glyph()}, {}, {'.notdef': (500, 0)}
    for ch, g in signos.G.items():
        r = random.Random(ch); n = f's{ord(ch):x}'; pen = TTGlyphPen(None); cs = [[(x * 8.2 + 50, y * 8.2 - 90) for x, y in c] for c in signos.polys(g)]
        for c in carve(cs, r, 1000, .018, .0045): pen.moveTo((round(c[0][0]), round(c[0][1]))); [pen.lineTo((round(x), round(y))) for x, y in c[1:]]; pen.closePath()
        gl[n] = pen.glyph(); cm[ord(ch)] = n; hm[n] = (920, 0)
    fb.setupGlyphOrder(list(gl)); fb.setupCharacterMap(cm); fb.setupGlyf(gl); fb.setupHorizontalMetrics({n: (a, fb.font['glyf'][n].xMin if gl[n].numberOfContours else 0) for n, (a, _) in hm.items()}); fb.setupHorizontalHeader(ascent=850, descent=-200); fb.setupOS2(sTypoAscender=850, sTypoDescender=-200, usWinAscent=900, usWinDescent=250); fb.setupNameTable({}); fb.setupPost(); f = fb.font
    rename(f, 'Doc Signos', 'Dibujos originales de One Zero (Infinite Tree)'); f['name'].names = [n for n in f['name'].names if n.nameID != 13]; f.flavor = 'woff2'; f.save(out); return len(gl) - 1, os.path.getsize(out)

CH = set(range(32, 127)) | set(range(160, 256)) | {ord(c) for c in 'ŒœŸŠšŽžŁłĐđıİĞğ'} | set(range(0x400, 0x460)) | {ord(c) for c in '–—‘’“”„…•‹›€™−×÷≈≠≤≥→←↑↓·°¿¡№⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉₊₋'}
if __name__ == '__main__':
    src, out = sys.argv[1:3]; tit = sys.argv[3] if len(sys.argv) > 3 else 'yanone-kaffeesatz:700'; n, w = tit.split(':')
    print('títulos', lino(src, f'{out}/titulos.woff2', n, w, CH))
    print('signos', signs(f'{out}/signos.woff2'))
    for w in (500, 800): print('texto', w, text(src, f'{out}/texto{w}.woff2', 'alegreya-sans', w, CH))
