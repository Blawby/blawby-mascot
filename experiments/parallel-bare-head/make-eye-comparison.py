from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent
REF = ROOT.parent.parent/'references'
FONTS = Path('/System/Library/Fonts/Supplemental')
HEAD = ImageFont.truetype(str(FONTS/'Arial Bold.ttf'),22)
LABEL = ImageFont.truetype(str(FONTS/'Arial.ttf'),17)
approved = ROOT.parent/'wide-head-2026-11-26/shallow-rear-overlap/comparison.png'
study = REF/'proposed-wide-head-2026-11-26/bare-head-model-sheet-2026-11-28.png'
original = REF/'original-turnaround.png'
specs = [
    ('Front · inferred art', 'front', study, (72,157,550,373)),
    ('Illustrated side', 'side', original, (697,206,1020,402)),
    ('Approved opposite three-quarter', 'opposite', approved, (1270,263,1614,413)),
]
picture=Image.new('RGB',(1058,793),'#f8f5ee')
draw=ImageDraw.Draw(picture)
columns=('Artwork', 'Before', 'Revised eyes')
for i,title in enumerate(columns):
    draw.text((23+i*344,20),title,font=HEAD,fill='#272a2c')
for row,(label,view,art,crop) in enumerate(specs):
    y=59+row*241
    draw.text((23,y),label,font=LABEL,fill='#62594e')
    sources=[(art,crop)]
    for variant in ('eye_baseline','candidate'):
        path=ROOT/'.renders'/f'{variant}-bare-{view}.png'
        sources.append((path,(85,137,395,323)))
    for col,(src,box) in enumerate(sources):
        x=23+col*344
        with Image.open(src) as image:
            tile=ImageOps.contain(image.convert('RGB').crop(box),(318,190),Image.Resampling.LANCZOS)
        draw.rectangle((x,y+23,x+324,y+220),fill='#f2eadd')
        picture.paste(tile,(x+(325-tile.width)//2,y+23+(198-tile.height)//2))
picture.save(ROOT/'eye-comparison.jpg',quality=95,subsampling=0)
