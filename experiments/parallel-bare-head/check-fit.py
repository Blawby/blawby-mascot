"""Check the browser meshes and exact cap export in their shared neck space."""
from collections import Counter
from itertools import pairwise
from json import dumps, loads
from math import sqrt
from pathlib import Path
import struct

ROOT = Path(__file__).resolve().parent
CAP = ROOT.parent / 'wide-head-2026-11-26/upright-rear-edge/blawby-coral-cap.glb'


def sub(a, b):
    return tuple(x-y for x, y in zip(a, b))


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])


def plane(triangle):
    a, b, c = triangle
    normal = cross(sub(b, a), sub(c, a))
    length = sqrt(dot(normal, normal))
    unit = tuple(x/length for x in normal)
    return unit, dot(unit, a)


def clip(triangle, planes, delta):
    polygon = triangle
    for normal, offset in planes:
        output = []
        for a, b in pairwise([*polygon, polygon[0]]):
            da, db = dot(normal, a)-offset-delta, dot(normal, b)-offset-delta
            if da <= 0:
                output.append(a)
            if (da <= 0) != (db <= 0):
                ratio = da / (da-db)
                output.append(tuple(x+(y-x)*ratio for x, y in zip(a, b)))
        if not output:
            return False
        polygon = output
    return True


def margin(triangles, planes):
    # A common face-plane offset at first contact. For positive values this is
    # a conservative bound on Euclidean clearance, since offset planes include
    # the rounded edge and corner regions of the true distance envelope.
    def threshold(triangle):
        lo, hi = -.25, 1.
        for _ in range(22):
            mid = (lo+hi)/2
            if clip(triangle, planes, mid):
                hi = mid
            else:
                lo = mid
        return hi

    distances = [threshold(triangle) for triangle in triangles]
    return {
        'min_face_plane_margin': round(min(distances), 6),
        'intersecting_triangles_at_0_001_inset': [i for i,x in enumerate(distances) if x < -.001],
    }


def cap_triangles():
    source = CAP.read_bytes()
    json_length, = struct.unpack_from('<I', source, 12)
    scene = loads(source[20:20+json_length])
    binary = source[28+json_length:]
    def accessor(i):
        a = scene['accessors'][i]
        view = scene['bufferViews'][a['bufferView']]
        offset = view.get('byteOffset', 0) + a.get('byteOffset', 0)
        form = {5123:'<H', 5126:'<fff'}[a['componentType']]
        stride = view.get('byteStride', struct.calcsize(form))
        return [struct.unpack_from(form, binary, offset+n*stride) for n in range(a['count'])]
    triangles = []
    for primitive in scene['meshes'][0]['primitives']:
        positions = accessor(primitive['attributes']['POSITION'])
        indices = accessor(primitive['indices'])
        triangles.extend([positions[indices[i+j][0]] for j in range(3)] for i in range(0,len(indices),3))
    return triangles


def key(point):
    return tuple(round(v, 7) for v in point)


if __name__=='__main__':
    meshes = loads((ROOT / '.renders/candidate-geometry.json').read_text())
    snapshot = loads((ROOT / '.renders/snapshot-geometry.json').read_text())
    head = meshes['head']
    planes = [plane(face) for face in head]
    edges = Counter(tuple(sorted([a,b])) for face in head for a,b in pairwise([*map(key,face),key(face[0])]))
    vertices = {key(p) for face in head for p in face}
    volume = sum(dot(a, cross(b,c))/6 for a,b,c in head)
    assert all(dot(n,p)<=d+1e-6 for n,d in planes for p in vertices)
    assert volume>0 and all(count==2 for count in edges.values())
    export = cap_triangles()
    def surface(triangles):
        return Counter(tuple(sorted(map(key, triangle))) for triangle in triangles)

    report = {
        'head': {'triangles':len(head),'vertices_after_weld':len(vertices),
                 'boundary_or_nonmanifold_edges':sum(count!=2 for count in edges.values()),
                 'signed_volume':round(volume,6),
                 'dimensions':[round(max(axis)-min(axis),6) for axis in zip(*vertices)]},
        'viewer_cap_positions_unchanged': meshes['cap']==snapshot['cap'],
        'viewer_cap': margin(meshes['cap'],planes),
        'viewer_cap_matches_verified_glb_triangles':surface(meshes['cap'])==surface(export),
        'verified_upright_rear_edge_glb':margin(export,planes),
    }
    print(dumps(report,indent=2))
