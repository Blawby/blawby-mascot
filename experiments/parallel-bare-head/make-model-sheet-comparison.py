from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent.parent
REF = REPO / 'references'
SOURCE = REF / 'proposed-wide-head-2026-11-26'
RENDERS = ROOT / '.renders'
FONTS = Path('/System/Library/Fonts/Supplemental')
W, H, GAP, MARGIN = 310, 194, 14, 26
BG, INK, MUTED, PANEL = '#f8f5ee', '#272a2c', '#62594e', '#f2eadd'


def font(size, bold=False):
    return ImageFont.truetype(str(FONTS/('Arial Bold.ttf' if bold else 'Arial.ttf')), size)


def cut(file, box=None):
    with Image.open(file) as image:
        return image.convert('RGB').crop(box) if box else image.convert('RGB')


def sheet(name, box):
    return cut(SOURCE/f'{name}-2026-11-28.png',box)


def render(name, box=(52,104,428,327)):
    return cut(RENDERS/f'candidate-{name}.png',box)


def title(text, y, size=24):
    draw.text((MARGIN,y),text,font=font(size,True),fill=INK)


def labels(columns, y):
    for i,label in enumerate(columns):
        draw.text((MARGIN+i*(W+GAP),y),label,font=font(17,True),fill=INK)


def row(label, images, y):
    draw.text((MARGIN,y),label,font=font(16),fill=MUTED)
    y+=22
    for i,image in enumerate(images):
        x=MARGIN+i*(W+GAP)
        draw.rectangle((x,y,x+W-1,y+H-1),fill=PANEL)
        tile=ImageOps.contain(image,(W-8,H-8),Image.Resampling.LANCZOS)
        board.paste(tile,(x+(W-tile.width)//2,y+(H-tile.height)//2))


board=Image.new('RGB',(MARGIN*2+4*W+3*GAP,2110),BG)
draw=ImageDraw.Draw(board)
title('Blawby head likeness',22,36)
draw.text((MARGIN,69),'Original and approved art guide the visible face. The new model sheets infer the crown, rear and underside.',font=font(17),fill=MUTED)

labels(['Front','True profile','Opposite three-quarter','Direct rear'],114)
row('Bare-head art sheet',[
    sheet('bare-head-model-sheet',box)
    for box in ((42,72,574,374),(690,73,1056,374),(1213,71,1718,374),(40,505,569,817))
],140)
row('Bare-head browser render',[
    render(f'bare-{name}') for name in ('front','profile','opposite','rear_axial')
],368)

labels(['Overhead reference','Overhead render','Underside reference','Underside render'],612)
row('Axial views · front faces down in every tile',[
    sheet('bare-head-axial',(48,190,840,683)),
    render('bare-top_axial',(68,60,412,316)),
    sheet('bare-head-axial',(936,190,1728,683)),
    render('bare-bottom_axial',(68,60,412,316)),
],637)

title('Fitted face',887)
labels(['Three-quarter','Illustrated side','Opposite three-quarter','Rear'],924)
original=REF/'original-turnaround.png'
approved=ROOT.parent/'wide-head-2026-11-26/shallow-rear-overlap/comparison.png'
row('Exact original artwork and approved opposite artwork',[
    cut(original,(176,70,618,409)),cut(original,(690,70,1120,401)),
    cut(approved,(1265,181,1619,414)),cut(original,(1176,70,1570,398)),
],950)
row('Fitted art sheet · direct rear in right column',[
    sheet('cap-fit-model-sheet',box)
    for box in ((60,68,494,433),(543,74,996,433),(1038,70,1504,435),(63,536,502,945))
],1178)
row('Fitted browser render · artwork rear camera in right column',[
    render(f'cap-{name}',(57,59,447,331)) for name in ('hero','side','opposite','rear')
],1406)
row('Previous bare-head browser render',[
    cut(RENDERS/f'previous-bare-{name}.png',(52,104,428,327))
    for name in ('hero','side','opposite','rear')
],1634)
row('Revised bare-head browser render',[
    render(f'bare-{name}') for name in ('hero','side','opposite','rear')
],1862)
board.save(ROOT/'model-sheet-comparison.jpg',quality=94,subsampling=0,optimize=True)
