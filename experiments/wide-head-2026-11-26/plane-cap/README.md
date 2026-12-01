# Paper tea hat

The face is flat cardstock, as the artwork folds it: two flat halves meeting at a shallow centre
fold (so the far eye turns away in profile), broad cheek planes from the temples to the chin,
and a crown that narrows like a cone under the cap. The head is widest just under the hat's band
all the way round, so the hat's lower edge is flush with the head below it.

The coral cap is a folded paper tea hat, as the [cap-only references](../../../references/proposed-wide-head-2026-11-26/cap-construction-2026-11-27.png) draw it:

- **Headband.** A ring of nine flat panels, one facing straight back, each tangent to everything of the head above it with a
  paper's clearance, so the hat slides on from above. The band tilts as in the artwork: over the
  brow in front, down at eye height behind.
- **Wall and roof.** Broad roof panels run down from a low peak. Where the band sits high, over
  the face and on the point's side, the roof runs straight down to the band in one plane. Where
  it sits low, from the far temple round the back, a wall stands on the band. Its upper edge
  rises by up to 0.06 units on the shoulder opposite the visor. The lift tapers toward the brow
  and rear. Straight behind, the roof comes down to where the wall stands straight, so the
  back is one broad face with its crease running down from the near back corner, as drawn.
  Each wall panel rises straight past the band and then leans in, as a crown tapers: the sides
  lean, the back stands straight, as the artwork draws them. The viewer refuses to load if any
  of the head shows through.
- **Point.** On the brim side the roof carries past the head to a point, 30° round from the
  brow, where the front and profile drawings both put its tip. There is no separate brim.
- **Tab.** One temple tab folds down from the band. Its hinge follows the band corner in two paper faces so its top edge stays outside the skull.

## Shoulder measurement

The camera is locked to the previous viewer at commit `7bb1ca7`. At 560 pixels per panel,
the mean absolute error on the far roof edge in the illustrated three-quarter dropped from
20.4 to 9.6 pixels. The left profile edge changed by at most 2 pixels at the same rows.
Positive values place the cap edge inside the artwork.

| Image row | 76 | 95 | 114 | 133 | 152 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Previous three-quarter offset | 17 | 19 | 21 | 24 | 21 |
| Raised shoulder offset | 16 | 13 | 10 | 8 | -1 |

The peak remains 11 pixels low in the three-quarter and 13 pixels high in profile. The roof
clears all 315 tested head-position entries above the band. In 201 wave samples, the closest
hat and mitten bounding boxes were about 0.180 units apart. The [fit report](measurement/fit.json)
also records the closest vertex pair and the wall widening used by the viewer. The
tab’s two faces clear the convex head by at least 0.00295 units on the face-plane measure.
The earlier hinge crossed the band corner as a chord and entered the head by about 0.005 units.

The cap uses its own coral paper tint. In the locked three-quarter and profile images, the
median cap pixel shifts from RGB (252, 108, 76) and (250, 105, 75) to (249, 110, 88)
and (247, 108, 87). The original art samples are (249, 109, 86) and (249, 107, 85).
The rear still renders darker under the viewer lighting.

## Renders

- [Eyes aligned](eyes-aligned.png): the artwork cameras look down a little, the same for every
  view of the turnaround; each artwork is scaled and moved so its eyes sit on the model's
  (artwork, model, artwork at half opacity over the model). The rear drawing, which has no eyes,
  keeps the front drawing's scale and sits on the bottom of the head. It draws the hat and the
  head under it about a sixth narrower than the head the front and profile drawings fit, so
  the model is wider there on the far-temple side, and its point stays hidden behind the hat.
- [Comparison](comparison.png): the viewer's art-matched cameras, then the opposite quarter,
  front, profile and underside
- [Full character mid-wave](wave.png)
- [Interactive viewer](index.html)


## Reproduce locally

Start `python3 -m http.server 8031 --bind 127.0.0.1` from the repository root. Run these
commands from the directory containing this README. The scripts use Chrome and Playwright.
Set `PLAYWRIGHT_MODULE` to an existing Playwright installation path if Playwright is installed
in a neighboring workspace.

```sh
EDGES=1 CAMERA_FILE=measurement/locked-camera.json node measurement/face.cjs \
  experiments/wide-head-2026-11-26/plane-cap/ eyes-aligned.png
node measurement/sheet.cjs experiments/wide-head-2026-11-26/plane-cap/ comparison.png
node measurement/wave.cjs wave.png
node measurement/clear.cjs
```

The camera file records the baseline camera pose and field of view for each art view.
To capture a new baseline camera, point `CAMERA_FILE` at a new file before running the
face script.
