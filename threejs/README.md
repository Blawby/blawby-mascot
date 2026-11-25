# Three.js paper mascot

Run from the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/threejs/` for the playable cap-23 iteration, or
`http://localhost:8000/threejs/comparison.html` for the original-versus-render
comparison. Three.js 0.170.0 and its SVG loader load from jsDelivr, so the viewer
requires internet access for those modules.

`index.html` is the editable viewer. It retains the reviewed head and shared
rig, rigid clothing pieces, wave timeline, orbit controls and bones toggle.
The hat is rigid geometry attached to the head pivot. Its shield is read from
`../references/blawby-shield.svg`; the original turnaround is the silhouette
reference. Viewer controls persist locally in the browser.

`cap-22-unapproved.html` is the unchanged rejected snapshot. Cap-23 is a new
iteration for review, separate from the Meshy experiment.

`renders/` contains crops from the original reference, the rejected cap-22
comparison, and captures from the running cap-23 viewer. The illustrated side
angle is approximate; true profiles remain available in the viewer.
