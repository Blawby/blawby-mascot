from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent.parent
RENDERS = ROOT / '.renders'
REFERENCES = REPO / 'references'
FONT_DIR = Path('/System/Library/Fonts/Supplemental')
BG, INK, MUTED, PANEL = '#f8f5ee', '#272a2c', '#62594e', '#f2eadd'
CARD_WIDTH, CARD_HEIGHT, GAP = 268, 218, 12
VIEWS = ['front', 'hero', 'side', 'opposite', 'rear']
TITLES = ['Front', 'Three-quarter', 'Illustrated side', 'Opposite three-quarter', 'Rear']


def font(size, bold=False):
    return ImageFont.truetype(str(FONT_DIR / ('Arial Bold.ttf' if bold else 'Arial.ttf')), size)


def crop(source, box):
    with Image.open(source) as img:
        return img.convert('RGB').crop(box)


def fitted(draw, image, art, x, y):
    draw.rectangle((x,y,x+CARD_WIDTH-1,y+CARD_HEIGHT-1), fill=PANEL)
    if art is None:
        draw.text((x+CARD_WIDTH/2,y+CARD_HEIGHT/2),'Front absent from original',font=font(16),fill=MUTED,anchor='mm')
        return
    tile=ImageOps.contain(art,(CARD_WIDTH-10,CARD_HEIGHT-10),Image.Resampling.LANCZOS)
    image.paste(tile,(x+(CARD_WIDTH-tile.width)//2,y+(CARD_HEIGHT-tile.height)//2))


def model(version, hat, view):
    # One crop per hat state applied identically to all model rows.
    box=(0,0,480,380) if hat=='cap' else (52,67,428,366)
    return crop(RENDERS / f'{version}-{hat}-{view}.png',box)


original=REFERENCES / 'original-turnaround.png'
approved=ROOT.parent / 'wide-head-2026-11-26/upright-rear-edge/comparison.png'
study=REFERENCES / 'proposed-wide-head-2026-11-26/bare-head.png'
art=[
    None, crop(original,(176,70,618,409)), crop(original,(690,70,1120,401)),
    crop(approved,(1265,181,1619,414)),crop(original,(1176,70,1570,398)),
]
opposite=crop(study,(1175,133,1685,417))
inferred=[
    crop(study,(72,133,619,417)),ImageOps.mirror(opposite),
    crop(study,(714,133,1057,417)),opposite,crop(study,(78,518,611,798))
]
rows=[
    ('Original artwork and approved opposite view',art),
    ('Public viewer · fitted baseline',[model('public','cap',v) for v in VIEWS]),
    ('Candidate · verified coral cap fitted',[model('candidate','cap',v) for v in VIEWS]),
    ('Reviewed bare-head study · inferred',inferred),
    ('Previous local head · hat off',[model('snapshot','bare',v) for v in VIEWS]),
    ('Candidate · hat off',[model('candidate','bare',v) for v in VIEWS]),
]
width=2*28+len(VIEWS)*CARD_WIDTH+(len(VIEWS)-1)*GAP
height=127+len(rows)*(CARD_HEIGHT+47)+47
image=Image.new('RGB',(width,height),BG)
draw=ImageDraw.Draw(image)
draw.text((28,22),'Blawby bare-head likeness',fill=INK,font=font(39,True))
draw.text((29,74),'Neutral browser renders share camera and scale within each hat state. Artwork retains its illustrated pose.',fill=MUTED,font=font(18))
for index,title in enumerate(TITLES):
    draw.text((28+index*(CARD_WIDTH+GAP),109),title,fill=INK,font=font(19,True))
for i,(title,tiles) in enumerate(rows):
    y=146+i*(CARD_HEIGHT+47)
    draw.text((28,y),title,fill=MUTED,font=font(18,True))
    for j,tile in enumerate(tiles):
        fitted(draw,image,tile,28+j*(CARD_WIDTH+GAP),y+25)
draw.text((28,height-28),'The inferred profile study is axial. The inferred hero tile mirrors the opposite-quarter study.',fill=MUTED,font=font(16))
image.save(ROOT / 'comparison.jpg',quality=94,subsampling=0,optimize=True)
