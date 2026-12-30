"""python3 test_outline.py: shapes with a known answer."""
import json, pathlib, subprocess, sys, tempfile
import cv2, numpy as np
HERE = pathlib.Path(__file__).parent


def shape(path, w, h, at=(40, 60), extra=False, colour=(40, 120, 240), size=400, background=None):
    im = np.zeros((size, size, 4), np.uint8); x, y = at
    im[y:y + h, x:x + w] = (*colour, 255)
    if extra: im[y:y + h // 4, x + w:x + w + w // 2] = (*colour, 255)
    if background is not None:
        im[im[..., 3] == 0] = (*background, 255); im = im[..., :3]
    cv2.imwrite(str(path), im); return str(path)


def run(*args, code=0):
    r = subprocess.run([sys.executable, HERE / 'outline.py', *args], capture_output=True, text=True)
    assert r.returncode == code, r.stderr or r.stdout; return json.loads(r.stdout)


with tempfile.TemporaryDirectory() as t:
    t = pathlib.Path(t); out = ['--out', str(t / 'o')]
    ref = shape(t / 'ref.png', 100, 200)
    same = shape(t / 'same.png', 50, 100, at=(200, 10))
    wide = shape(t / 'wide.png', 200, 200)
    dull = shape(t / 'dull.png', 100, 200, colour=(60, 90, 140))
    lump = shape(t / 'lump.png', 100, 200, extra=True)
    plain = shape(t / 'plain.png', 100, 200, background=(200, 200, 200))
    assert run(ref, same, *out)['now']['overlap'] > .98            # size and place in the picture do not matter
    assert abs(run(ref, wide, *out)['now']['overlap'] - .5) < .02  # half of a square is the tall design
    assert run(ref, plain, *out)['now']['overlap'] > .98           # flat background is removed
    x, y, k = run(ref, lump, *out)['now']['worst']; assert k < 200 and y < 120                      # close-up lands on the extra lump at the top
    r = run(ref, dull, *out)['now']; assert r['overlap'] > .98 and r['brightness'] < -80 and r['saturation'] < -50
    r = run(ref, wide, same, *out)['now']; assert r['view'] == 'same.png#0' and r['overlap'] > .98  # closest angle is chosen
    r = run(ref, same, '--before', lump, *out); assert r['gain'] > .05
    cv2.imwrite(str(t / 'strip.png'), np.hstack([cv2.imread(str(t / n), -1) for n in ('wide.png', 'ref.png')]))
    assert run(ref, str(t / 'strip.png'), '--frames', '2', *out)['now']['view'] == 'strip.png#1'
    run(ref, wide, '--min', '.85', *out, code=1)
    assert cv2.imread(str(t / 'o' / 'sheet.jpg')) is not None
print('9 checks passed')
