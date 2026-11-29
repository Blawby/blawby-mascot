from PIL import Image, ImageDraw, ImageFont, ImageOps
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parent
FD = Path('/System/Library/Fonts/Supplemental')
original = Image.open(ROOT.parent.parent/'references/original-turnaround.png').convert('RGB')
image = Image.new('RGB',(1044,658),'#f8f5ee')
draw = ImageDraw.Draw(image)
heading = ImageFont.truetype(str(FD/'Arial Bold.ttf'),22)
label = ImageFont.truetype(str(FD/'Arial.ttf'),17)
previous = '--previous' in sys.argv
baseline = 'jaw_baseline' if previous else 'first'
baseline_label = 'Previous bare-head render' if previous else 'First bare-head render'
column_names = ('Original artwork',baseline_label,'Revised bare-head render')
for i,name in enumerate(column_names):
    draw.text((21+i*338,20),name,font=heading,fill='#272a2c')

views = (
    ('Three-quarter','hero',(176,70,618,409)),
    ('Illustrated side','side',(690,70,1120,401)),
)
for row,(name,view,art_box) in enumerate(views):
    y=58+row*294
    draw.text((21,y),name,font=label,fill='#62594e')
    variants = [original.crop(art_box)]
    for variant in (baseline,'candidate'):
        with Image.open(ROOT/'.renders'/f'{variant}-bare-{view}.png') as render:
            variants.append(render.convert('RGB').crop((60,100,420,329)))
    for col,tile in enumerate(variants):
        x=21+col*338
        draw.rectangle((x,y+24,x+325,y+265),fill='#f2eadd')
        tile=ImageOps.contain(tile,(318,232),Image.Resampling.LANCZOS)
        image.paste(tile,(x+(326-tile.width)//2,y+24+(242-tile.height)//2))
image.save(ROOT/('jaw-comparison.jpg' if previous else 'face-comparison.jpg'),quality=95,subsampling=0)
