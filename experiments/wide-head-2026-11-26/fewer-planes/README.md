# Fewer visible planes

[Playable preview](preview.html) · [Original and public baseline comparison](comparison.png) · [Other angles and detached shell](inspection.png) · [Bare head comparison](bare-comparison.png)

The preceding pass fragmented the front of the cheek. This pass uses fewer skull control points and two broad lower face planes. The shallow center fold still occludes the far eye at the illustrated side preset. The [browser plane count](plane-counts.json) groups coplanar skull triangles by plane normal and offset, with a tolerance of 0.0001. The count fell from 62 distinct planes to 50. The cap's rear overlap lies on one plane. The fitted rim's front edge sits under the brim. A thin sliver of the underside can still be seen at the corners.

The middle comparison column uses the public viewer from commit `9176c7a9c58f956d0680cb30eb283f7d6a5b6f36`. The public model and revised model share camera, scale, pose, and lighting.

The [fit report](fit-verification.json) records no skull penetration beyond 0.001 model units and no cap triangle entering the oriented mitten box in 201 wave poses. The viewer played the [wave and cap swap](wave-hat-swap.mp4) without changing the head pose at either swap. The updated [hat-off turn](bare-turn.mp4) shows the simplified skull.
