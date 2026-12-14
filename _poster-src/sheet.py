import glob,sys
from PIL import Image,ImageDraw
sizes=['instagram-4x5','square-1x1','story-tiktok-9x16','website-16x9']
days=sorted(glob.glob('out/*'))[int(sys.argv[1]):int(sys.argv[2])]
H=300;sheet=Image.new('RGB',(1440,H*len(days)),'white')
for r,d in enumerate(days):
    x=0
    for s in sizes:
        im=Image.open(glob.glob(f'{d}/*_{s}.png')[0]).convert('RGB');im.thumbnail((10000,H-6));sheet.paste(im,(x,r*H));x+=im.width+6
sheet.save(sys.argv[3],quality=82)
