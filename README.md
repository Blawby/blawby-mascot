# Blawby paper mascot

An open experiment in making an AI-generated mascot into a reusable 3D
character. The starting point is an ivory-and-coral folded-paper clerk with
two low navy eyes. The goal is to keep its likeness through a full turn and a
simple wave, with headwear that can be swapped on the same rig.

**[Play with the mascot and compare model runs](https://blawby.github.io/blawby-mascot/)**

![Original papercraft art beside the current Three.js model in three views](threejs/renders/rebuilt-art-comparison.jpg)

## Start here

| Resource | What it contains |
| --- | --- |
| [Source art](references/original-turnaround.png) and [reference pack](references/README.md) | Exact generated turnaround, individual full-body crops, close-ups, traced cap and jaw landmarks, and the original shield. |
| [Before and after comparison](https://blawby.github.io/blawby-mascot/) | The same artwork beside two local geometry revisions. Choose an angle and load your own before and after captures directly in the browser. |
| [Canonical head and coral cap](experiments/canonical-head/README.md) | Approved bare head, detachable coral cap and matched artwork comparison. |
| [Playable Three.js rig](https://blawby.github.io/blawby-mascot/threejs/) | Rotate the head and cap in 3D, play the wave, inspect the bones, and swap headwear. [Run it locally](threejs/README.md). |
| [Meshy study](meshy/README.md) | A free-plan single-image run, its exported GLB, and the reproducible multi-view CLI workflow. |
| [Contribute a run](CONTRIBUTING.md) | Common prompt, inputs, capture instructions, and what to include in a PR. |

## What we have learned

- **OpenAI Codex, GPT-6.2 Sol, medium** drove the existing Three.js iterations.
  The approved head, detachable coral cap and wave run on the same reusable rig.
- **Meshy 6 Lite** gave us a quick volume study from one original image. Its
  exported geometry fuses the cap, head and outfit. It is useful as a shape
  comparison. The free account did not allow the multi-view CLI run.
- **Claude and other models** are welcome. There is no Claude result in the
  comparison yet. The same source art, task brief and capture angles let us see
  what each approach actually improves.

The source turnaround has three views: tilted three-quarter, illustrated side,
and rear. Straight-on, the far side, the uncovered crown, and the underside
require a 3D interpretation. Judge those angles on whether the character holds
together as a believable volume. Judge the three illustrated angles against the
art itself.

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open [the comparison](http://localhost:8000/) or
[the interactive rig](http://localhost:8000/threejs/). The comparison runs
without dependencies. The rig loads pinned Three.js modules from jsDelivr.

## Licenses

The repository code uses [AGPL-3.0](LICENSE). The [asset notice](ASSETS.md)
covers the generated reference art, Meshy export, and Blawby shield.
