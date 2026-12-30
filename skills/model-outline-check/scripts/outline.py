#!/usr/bin/env python3
"""Measure how close a 3D model's render is to its drawn design.

  outline.py REF.png RENDER.png [RENDER.png ...] [--frames N] [--before OLD.png ...] [--min 0.85] [--out DIR]

REF and renders need a transparent background, or a flat one (its corner colour is removed).
Several renders, or a strip cut into --frames N, are different angles of one model; the closest angle is compared,
so a different camera is not mistaken for a wrong shape. Writes report.json and sheet.jpg. Needs opencv-python and numpy.
"""
import argparse, json, pathlib, sys
import cv2, numpy as np

S = 360  # side of one cell in the sheet


def read(path):
    im = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    if im is None: sys.exit(f'cannot read {path}')
    if im.dtype != np.uint8: im = (im / 257).astype(np.uint8)
    if im.ndim == 2: im = cv2.cvtColor(im, cv2.COLOR_GRAY2BGR)
    if im.shape[2] == 3 or im[..., 3].min() > 250:
        bgr = im[..., :3].astype(int)
        mask = (np.abs(bgr - bgr[0, 0]).max(2) > 24).astype(np.uint8) * 255
        im = np.dstack([im[..., :3], mask])
    return im


def fit(im):
    """Crop to the shape, scale its longer side to the cell and centre it."""
    solid = (im[..., 3] > 40).astype(np.uint8)
    if not solid.any(): return None
    x, y, w, h = cv2.boundingRect(solid)
    k = (S - 24) / max(w, h)
    c = im[y:y + h, x:x + w].astype(np.float32)
    c[..., :3] *= c[..., 3:] / 255  # premultiplied, so edges keep their colour
    c = cv2.resize(c, (max(1, round(w * k)), max(1, round(h * k))), interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_LINEAR)
    c[..., :3] = np.clip(c[..., :3] / np.maximum(c[..., 3:] / 255, 1e-3), 0, 255)
    o = np.zeros((S, S, 4), np.uint8)
    y, x = (S - c.shape[0]) // 2, (S - c.shape[1]) // 2
    o[y:y + c.shape[0], x:x + c.shape[1]] = c
    return o


def solid(im): return im[..., 3] > 40


def overlap(a, b): return float((solid(a) & solid(b)).sum() / max(1, (solid(a) | solid(b)).sum()))


def tone(im):
    """Mean brightness and saturation of the shape, 0-255."""
    hsv = cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2HSV)[solid(im)]
    return hsv[:, 2].mean(), hsv[:, 1].mean()


def best(ref, paths, frames):
    views = []
    for p in paths:
        im = read(p); w = im.shape[1] // frames
        views += [(f'{pathlib.Path(p).name}#{i}', fit(im[:, i * w:(i + 1) * w])) for i in range(frames)]
    views = [(n, v) for n, v in views if v is not None]
    if not views: sys.exit('the renders are empty')
    return max(((overlap(ref, v), n, v) for n, v in views), key=lambda t: t[0])


def flat(im, bg=(90, 79, 15)):
    a = im[..., 3:] / 255
    return (im[..., :3] * a + np.array(bg) * (1 - a)).astype(np.uint8)


def difference(ref, m):
    a, b = solid(ref), solid(m)
    d = np.full((S, S, 3), 40, np.uint8)
    d[a & b] = (150, 150, 150); d[a & ~b] = (60, 60, 240); d[b & ~a] = (240, 150, 40)  # red: missing, blue: extra
    return d


def worst(ref, m, side=130):
    """Square holding the most disagreement between the two shapes: x, y, side."""
    x = cv2.morphologyEx((solid(ref) ^ solid(m)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)).astype(np.float32)
    if not x.any(): return None
    total = cv2.integral(x); sums = total[side:, side:] - total[:-side, side:] - total[side:, :-side] + total[:-side, :-side]
    y0, x0 = np.unravel_index(int(np.argmax(sums)), sums.shape)
    return int(x0), int(y0), side


def measure(ref, paths, frames):
    q, name, m = best(ref, paths, frames)
    (v0, s0), (v1, s1) = tone(ref), tone(m)
    return {'overlap': round(q, 3), 'view': name, 'brightness': round(float(v1 - v0), 1), 'saturation': round(float(s1 - s0), 1), 'worst': worst(ref, m)}, m


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('ref'); p.add_argument('render', nargs='+'); p.add_argument('--before', nargs='+')
    p.add_argument('--frames', type=int, default=1); p.add_argument('--min', type=float); p.add_argument('--out', default='outline-check')
    o = p.parse_args(); ref = fit(read(o.ref))
    if ref is None: sys.exit('the design picture is empty')
    now, m = measure(ref, o.render, o.frames); report = {'now': now}
    rows = [[flat(ref), flat(m), difference(ref, m)]]
    if now['worst']:
        x, y, k = now['worst']; rows[0] += [cv2.resize(flat(i)[y:y + k, x:x + k], (S, S), interpolation=cv2.INTER_CUBIC) for i in (ref, m)]
    if o.before:
        report['before'], b = measure(ref, o.before, o.frames); row = [flat(ref), flat(b), difference(ref, b)]
        if now['worst']: row += [cv2.resize(flat(i)[y:y + k, x:x + k], (S, S), interpolation=cv2.INTER_CUBIC) for i in (ref, b)]
        rows.insert(0, row); report['gain'] = round(now['overlap'] - report['before']['overlap'], 3)
    out = pathlib.Path(o.out); out.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(out / 'sheet.jpg'), np.vstack([np.hstack(r) for r in rows]), [cv2.IMWRITE_JPEG_QUALITY, 88])
    (out / 'report.json').write_text(json.dumps(report, indent=1)); print(json.dumps(report))
    return 1 if o.min and now['overlap'] < o.min else 0


if __name__ == '__main__': sys.exit(main())
