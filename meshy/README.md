# Blawby paper mascot · Meshy experiment

On November 25, 2026, Meshy CLI 0.8.8 authenticated successfully and read a balance of 100 credits. The multi-image submission returned HTTP 402 because the account is on the Free plan. The same command can be run after the account has a plan with API generation access.

## Meshy 6 Lite result

The Free web workspace also gated multi-view behind a subscription. One single-image Image to 3D run used **Meshy 6 Lite**, [the original three-quarter crop](inputs/three-quarter.png), the source pose and the workspace's CC BY 4.0 option. The web workspace exported the [original GLB](out/mascot-meshy-6-lite.glb), a single untextured mesh with 65,402 faces. Model created with Meshy under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The generation and download took place on November 25, 2026.

[Compare the four captures against the original artwork](out/likeness-review.jpg). The pointed diagonal brim and low dot eyes carry through. The front head is skewed, the rear cap reads as a solid faceted mass without the original snug wrap, and the side loses separation between the short temple return and the head. This mesh did not meet the likeness target for the wave. The raised hand is part of the static source pose.

Run the orbit viewer by serving this repository from its root and opening [the local viewer](http://127.0.0.1:8000/meshy/viewer.html). The viewer uses neutral clay lighting and leaves the exported GLB intact.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Source art

[Review the crops side by side](review.png). Each submission image is a lossless 500 × 805 crop of [the original turnaround](../references/original-turnaround.png), copied from the mascot concept chat's `exec-78f3ad44-9af9-4222-abfc-5032298836db.png`. The crops preserve the original paper texture, warm background, and ground shadow. The coordinates below use a top-left origin.

| Input | Crop origin | Original pose |
| --- | --- | --- |
| [Three-quarter](inputs/three-quarter.png) | (149, 45) | Raised hand, both eyes visible |
| [Side](inputs/side.png) | (657, 45) | Arm lowered, one eye visible |
| [Back](inputs/back.png) | (1125, 45) | Arms lowered |

The turnaround has no straight-on front view. Meshy 7.1 treats the first input as front, so the experiment uses the original three-quarter view as its closest front-facing input. Check the resulting orientation manually. The raised arm in that view differs from the other two poses and may affect arm reconstruction. The cap and head are the subject of this pass. [Meshy multi-image input behavior](https://docs.meshy.ai/en/api/multi-image-to-3d).

## Reproduce one generation

Run from this directory with Node.js 22.12 or later. Sign in with the Meshy account that has API access, or supply `MESHY_API_KEY` through the environment.

```sh
npx --yes --package meshy-cli@0.8.8 meshy auth login
```

Check inputs and access, then submit one standard-resolution model with GLB output. Image enhancement is disabled to preserve the supplied style. Meshy N1 uses the same views for the base color.

```sh
shasum -a 256 -c SHA256SUMS
npx --yes --package meshy-cli@0.8.8 meshy --no-update-check balance

npx --yes --package meshy-cli@0.8.8 meshy --no-update-check \
  multi-image-to-3d create \
  --image-urls inputs/three-quarter.png,inputs/side.png,inputs/back.png \
  --data '{"ai_model":"meshy-7.1","image_enhancement":false,"should_remesh":false}' \
  --geometry-resolution standard --texture-model meshy-n1 \
  --should-texture true --enable-pbr false --remove-lighting false \
  --target-formats glb --async --format json
```

Record `.result.submission.task_id` and use it in the download command. If polling times out, resume the same task. If submission exits 10, check `multi-image-to-3d list` for the submitted task before considering another create. [Meshy CLI reference](https://docs.meshy.ai/en/api/cli).

```sh
mkdir -p out
npx --yes --package meshy-cli@0.8.8 meshy --no-update-check \
  multi-image-to-3d wait YOUR_TASK_ID --timeout 1800 -o out/model.glb
```

## Compare the GLB before rigging

Load the exported GLB in a local orbit viewer at rest. Orient the model to its actual face using both dot eyes, then capture front, three-quarter, side, and back with consistent scale and framing. The front capture is for evaluating the symmetry of the short head and the two small low navy eyes. The three matching source angles are for evaluating the cap. Look for a low asymmetric coral cap, one sharp sweeping diagonal brim, a short temple return and a snug wrap at the back.

If the base likeness works, evaluate the rig separately with a light, friendly wave. Check that the cap moves as one rigid piece with the head and that the elbow and wrist articulate while the folded silhouette stays crisp. Use [the exact repository shield](../references/blawby-shield.svg) at that stage. The shield is byte-for-byte from `public/platform/blawby.svg` and is separate from the submission inputs. [Meshy rigging reference](https://docs.meshy.ai/en/api/rigging).

## Provenance and release

`SHA256SUMS` records the source artwork, shield and input files. The artwork is the original AI-generated Blawby concept art identified above. `review.png` is a reduced contact sheet of the three crops. See [asset provenance and licenses](../ASSETS.md) for the public reference art and Blawby brand terms. Record the generation task ID, CLI version, account plan and applicable output terms alongside any future result. Confirm source-art and brand permissions before distributing assets in a public mascot repository. [Meshy output ownership and attribution](https://help.meshy.ai/en/articles/10137554-what-is-the-ownership-of-the-generated-models).
