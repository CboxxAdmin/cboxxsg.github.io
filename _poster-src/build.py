import os, sys, asyncio
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.abspath(__file__))
F = 'file:///usr/share/fonts/truetype/google-fonts/'
FONTS = f"""
@font-face{{font-family:Anton;src:url({F}ofl/anton/Anton-Regular.ttf)}}
@font-face{{font-family:ArchivoBlack;src:url({F}ofl/archivoblack/ArchivoBlack-Regular.ttf)}}
@font-face{{font-family:Cardo;src:url({F}ofl/cardo/Cardo-Regular.ttf)}}
@font-face{{font-family:Cardo;font-style:italic;src:url({F}ofl/cardo/Cardo-Italic.ttf)}}
@font-face{{font-family:Lora;font-style:italic;src:url({F}Lora-Italic-Variable.ttf)}}
"""
SIZES = {'instagram-4x5': (1080, 1350), 'square-1x1': (1080, 1080),
         'story-tiktok-9x16': (1080, 1920), 'website-16x9': (1600, 900)}

def brand(color='white', pos='tl'):
    logo = f'{ROOT}/logo_{color}.png'
    return f'<div class="brand {pos} {color}"><img src="file://{logo}"><span>getseaport.com</span></div>'

BASE = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:100vw;height:100vh;overflow:hidden}
body{position:relative;font-family:'Inter','DM Sans',sans-serif;color:#fff;-webkit-font-smoothing:antialiased}
.bg{position:absolute;inset:0;background-size:cover;background-repeat:no-repeat}
.ov{position:absolute;inset:0}
.brand{position:absolute;display:flex;align-items:center;gap:2vmin;z-index:6;padding:1.4vmin 2.8vmin 1.4vmin 2.2vmin;border-radius:10vmin}
.brand img{height:10.5vmin}
.brand span{font-family:'Inter';font-weight:700;font-size:3.7vmin;letter-spacing:.04em}
.brand.white{background:rgba(0,0,0,.62);backdrop-filter:blur(1vmin)}
.brand.black{background:rgba(255,255,255,.82);backdrop-filter:blur(1vmin)}
.brand.white span{color:#fff} .brand.black span{color:#111}
.brand.tl{top:4vmin;left:4vmin} .brand.tr{top:4vmin;right:4vmin;flex-direction:row-reverse;padding:1.4vmin 2.2vmin 1.4vmin 2.8vmin}
.brand.bl{bottom:4vmin;left:4vmin} .brand.br{bottom:4vmin;right:4vmin;flex-direction:row-reverse;padding:1.4vmin 2.2vmin 1.4vmin 2.8vmin}
.brand.bc{bottom:4vmin;left:50%;transform:translateX(-50%)}
.story .brand.tl,.story .brand.tr{top:13vh} .story .brand.bl,.story .brand.br,.story .brand.bc{bottom:17vh}
"""

# Each day: photo, bg position per size key, overlay css, body html, css
DAYS = {}

DAYS['01-christmas-eve'] = dict(
  name='Christmas Eve', pos={'d': '70% 50%', 'story': '62% 50%'},
  css="""
  .ov{background:radial-gradient(ellipse at 65% 45%,rgba(0,0,0,0) 0%,rgba(0,0,0,.25) 45%,rgba(10,6,2,.85) 100%),linear-gradient(0deg,rgba(15,8,3,.85),rgba(0,0,0,0) 55%)}
  .t{position:absolute;left:7vmin;bottom:9vmin;max-width:80vw}
  .t small{display:block;font-family:Cardo;font-size:3vmin;letter-spacing:.35em;text-transform:uppercase;color:#f3d9a4;margin-bottom:2vmin}
  .t h1{font-family:Lora;font-style:italic;font-weight:400;font-size:11.5vmin;line-height:.98;color:#fff6e6;text-shadow:0 0 6vmin rgba(255,190,90,.45)}
  .t p{font-family:Cardo;font-style:italic;font-size:3.6vmin;color:#f3e3c6;margin-top:2.5vmin}
  .story .t{bottom:22vh} .web .t{left:6vmin;bottom:10vmin}
  .t{bottom:8vmin}
  """,
  html="""<div class="t"><small>Christmas Eve</small><h1>Wishing you a<br>peaceful night.</h1><p>To everyone celebrating, from all of us at Seaport.</p></div>""",
  brand=('white', 'tl'))

DAYS['02-christmas-day'] = dict(
  name='Christmas Day', pos={'d': '50% 40%', 'web': '50% 35%'},
  css="""
  .ov{background:rgba(6,18,10,.45)}
  .frame{position:absolute;inset:4.5vmin;border:.35vmin solid #d8b45a;outline:.15vmin solid rgba(216,180,90,.6);outline-offset:-1.6vmin}
  .t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
  .t .star{color:#e7c56c;font-size:5vmin;margin-bottom:2vmin}
  .t h1{font-family:Cardo;font-weight:400;font-size:15vmin;line-height:.92;color:#fbf3e0;letter-spacing:.01em}
  .t h1 i{font-style:italic;color:#e7c56c}
  .t .rule{width:16vmin;height:.3vmin;background:#d8b45a;margin:4vmin 0 3vmin}
  .t p{font-family:Inter;font-size:2.4vmin;letter-spacing:.42em;text-transform:uppercase;color:#f0e2bd}
  .brand.bc{bottom:8vmin}
  .web .t{padding-bottom:6vmin}
  .story .brand.bc{bottom:17vh}
  """,
  html="""<div class="frame"></div><div class="t"><div class="star">&#10022;</div><h1>Merry<br><i>Christmas</i></h1><div class="rule"></div><p>From all of us at Seaport</p></div>""",
  brand=('white', 'bc'))

DAYS['03-new-years-eve'] = dict(
  name="New Year's Eve", pos={'d': '55% 50%', 'story': '40% 50%', 'sq': '50% 50%'},
  css="""
  .ov{background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,0) 40%,rgba(0,0,0,.15) 60%,rgba(0,0,0,.8))}
  .count{position:absolute;top:21vmin;left:6vmin;font-family:ArchivoBlack;font-size:3.4vmin;letter-spacing:.5em;color:rgba(255,255,255,.75)}
  .t{position:absolute;left:6vmin;right:6vmin;bottom:8vmin}
  .t h1{font-family:ArchivoBlack;font-size:15.5vmin;line-height:.88;text-transform:uppercase;color:#fff}
  .t h1 span{color:transparent;-webkit-text-stroke:.35vmin #fff}
  .t p{font-family:Inter;font-weight:600;font-size:3vmin;letter-spacing:.3em;text-transform:uppercase;color:#ffd46b;margin-top:3vmin}
  .story .count{top:22vh} .story .t{bottom:22vh}
  .web .t h1{font-size:13vmin} .web .count{top:20vmin}
  """,
  html="""<div class="count">10 9 8 7 6 5 4 3 2 1</div><div class="t"><h1>See you<br><span>on the</span><br>other side</h1><p>Happy New Year's Eve</p></div>""",
  brand=('white', 'tl'))

DAYS['04-new-years-day'] = dict(
  name="New Year's Day", pos={'d': '50% 45%', 'story': '50% 40%'},
  css="""
  .ov{background:linear-gradient(180deg,rgba(20,14,6,.15),rgba(20,14,6,0) 40%,rgba(20,14,6,.55))}
  .t{position:absolute;left:0;right:0;top:56%;text-align:center}
  .t small{font-family:Inter;font-weight:300;font-size:2.4vmin;letter-spacing:.8em;text-transform:uppercase;color:rgba(255,240,215,.9)}
  .t h1{font-family:Inter;font-weight:200;font-size:11vmin;letter-spacing:-.02em;color:#fff8ec;margin:2.5vmin 0}
  .t p{font-family:Inter;font-weight:300;font-size:3vmin;color:rgba(255,240,215,.9)}
  .story .t{top:58%} .web .t{top:auto;bottom:10vmin}
  """,
  html="""<div class="t"><small>January 1</small><h1>Clear horizon.</h1><p>Happy New Year. Here's to a fresh start.</p></div>""",
  brand=('white', 'tr'))

DAYS['05-light-to-night'] = dict(
  name='Light to Night Singapore', pos={'d': '50% 45%', 'web': '50% 30%'},
  css="""
  .ov{background:linear-gradient(90deg,rgba(18,4,30,.85),rgba(18,4,30,.2) 60%,rgba(0,0,0,0)),linear-gradient(0deg,rgba(18,4,30,.7),rgba(0,0,0,0) 40%)}
  .t{position:absolute;left:6vmin;top:50%;transform:translateY(-50%)}
  .t h1{font-family:Montserrat;font-weight:900;font-size:16vmin;line-height:.86;text-transform:uppercase;color:#fff;
        text-shadow:0 0 1.5vmin #c86bff,0 0 5vmin #9b3bff,0 0 10vmin #7b2bff}
  .t h1 em{font-style:normal;color:transparent;-webkit-text-stroke:.3vmin #e9c7ff;text-shadow:0 0 3vmin #b24dff}
  .t p{font-family:Inter;font-weight:500;font-size:3vmin;letter-spacing:.25em;text-transform:uppercase;color:#f1dcff;margin-top:4vmin;max-width:60vmin;line-height:1.5}
  """,
  html="""<div class="t"><h1>Light<br><em>to</em><br>Night</h1><p>Art lights up the Civic District</p></div>""",
  brand=('white', 'tl'))

DAYS['06-singapore-art-week'] = dict(
  name='Singapore Art Week', pos={'d': '50% 50%'},
  css="""
  .ov{background:linear-gradient(0deg,rgba(0,0,0,.55),rgba(0,0,0,0) 45%)}
  .mast{position:absolute;top:0;left:0;right:0;background:#f4efe6;color:#111;padding:4vmin 5vmin 3vmin;display:flex;justify-content:space-between;align-items:flex-end}
  .mast h1{font-family:Bitter;font-weight:900;font-size:10.5vmin;line-height:.9;letter-spacing:-.02em}
  .mast .iss{font-family:Inter;font-weight:600;font-size:2vmin;letter-spacing:.3em;text-transform:uppercase;text-align:right;line-height:1.6}
  .tag{position:absolute;left:5vmin;bottom:18vmin;background:#d2231c;color:#fff;font-family:Inter;font-weight:700;font-size:2.6vmin;letter-spacing:.3em;text-transform:uppercase;padding:1.4vmin 2.4vmin}
  .cap{position:absolute;left:5vmin;bottom:6vmin;font-family:Bitter;font-style:italic;font-size:4.6vmin;color:#fff;max-width:44vmin;line-height:1.15}
  .story .mast{padding-top:12vh} .story .tag{bottom:28vh} .story .cap{bottom:19vh}
  .web .mast h1{font-size:9vmin}
  """,
  html="""<div class="mast"><h1>Singapore<br>Art Week</h1><div class="iss">The city<br>becomes<br>a gallery</div></div><div class="tag">See it. Feel it.</div><div class="cap">Go find something that moves you.</div>""",
  brand=('white', 'br'))

DAYS['07-national-hugging-day'] = dict(
  name='National Hugging Day', pos={'d': '50% 18%', 'story': '50% 25%', 'web': '50% 22%'},
  css="""
  .ov{background:linear-gradient(0deg,rgba(28,18,12,.92),rgba(28,18,12,.55) 28%,rgba(28,18,12,0) 48%)}
  .t{position:absolute;left:0;right:0;bottom:8vmin;text-align:center;color:#f6e9d8}
  .t small{font-family:Inter;font-weight:600;font-size:2.4vmin;letter-spacing:.45em;text-transform:uppercase;color:#e7b98f}
  .t h1{font-family:Lora;font-style:italic;font-weight:500;font-size:10vmin;line-height:1;margin-top:2vmin}
  .story .t{bottom:19vh}
  .web .ov{background:linear-gradient(90deg,rgba(28,18,12,.92),rgba(28,18,12,.6) 40%,rgba(28,18,12,0) 65%)}
  .web .bg{left:35%}
  body.web{background:#1c120c}
  .web .t{left:7vmin;right:auto;bottom:auto;top:50%;transform:translateY(-50%);text-align:left}
  """,
  html="""<div class="t"><small>National Hugging Day</small><h1>Go on.<br>Hug someone.</h1></div>""",
  brand=('black', 'tr'), brand_web=('white', 'bl'))

DAYS['08-art-sg'] = dict(
  name='ART SG', pos={'d': '50% 50%', 'story': '50% 50%'},
  css="""
  .ov{background:linear-gradient(180deg,rgba(0,0,0,.6),rgba(0,0,0,0) 22%),rgba(0,0,0,.1)}
  .label{position:absolute;right:5vmin;bottom:6vmin;width:48vmin;background:#fbfaf7;color:#161616;padding:4vmin 4vmin 3.5vmin;box-shadow:0 1.5vmin 4vmin rgba(0,0,0,.35)}
  .label h1{font-family:ArchivoBlack;font-size:7vmin;letter-spacing:-.01em;line-height:1}
  .label .m{font-family:Inter;font-size:2.2vmin;color:#555;margin-top:1.2vmin;line-height:1.5}
  .label .d{font-family:Cardo;font-style:italic;font-size:3vmin;margin-top:2.5vmin;line-height:1.35}
  .label .n{font-family:Inter;font-weight:600;font-size:1.8vmin;letter-spacing:.25em;text-transform:uppercase;color:#d2231c;margin-top:2.5vmin}
  .story .label{bottom:18vh;right:6vmin;width:62vmin}
  .web .label{right:6vmin;bottom:8vmin}
  """,
  html="""<div class="label"><h1>ART SG</h1><div class="m">International art fair<br>Marina Bay Sands, Singapore</div><div class="d">Mixed media, annual. Best experienced in person.</div><div class="n">On view this week</div></div>""",
  brand=('white', 'tl'))

DAYS['09-world-cancer-day'] = dict(
  name='World Cancer Day', pos={'d': '50% 50%', 'story': '50% 50%'},
  css="""
  .bg{filter:grayscale(1) contrast(1.05)}
  .ov{background:linear-gradient(180deg,rgba(240,240,240,.3),rgba(240,240,240,0) 35%,rgba(240,240,240,0) 55%,rgba(240,240,240,.9) 82%)}
  .t{position:absolute;left:0;right:0;bottom:11vmin;text-align:center;color:#1d1d1d}
  .t h1{font-family:Fira Sans;font-weight:300;font-size:7.4vmin;letter-spacing:-.01em}
  .t p{font-family:Inter;font-weight:500;font-size:2.3vmin;letter-spacing:.45em;text-transform:uppercase;color:#555;margin-top:2.5vmin}
  .ribbon{display:inline-block;width:2.4vmin;height:2.4vmin;border-radius:50%;background:#b89ad6;margin-bottom:3vmin}
  .story .t{bottom:18vh} .story .t h1{font-size:6.4vmin} .web .t{bottom:8vmin}
  """,
  html="""<div class="t"><div class="ribbon"></div><h1>No one should hold on alone.</h1><p>World Cancer Day</p></div>""",
  brand=('black', 'tl'))

DAYS['10-chinese-new-year'] = dict(
  name='Chinese New Year', pos={'d': '40% 45%', 'web': '45% 50%', 'sq': '40% 50%'},
  css="""
  .ov{background:linear-gradient(270deg,rgba(110,8,8,.92),rgba(110,8,8,.6) 35%,rgba(0,0,0,0) 60%),linear-gradient(0deg,rgba(60,0,0,.9),rgba(60,0,0,.55) 30%,rgba(0,0,0,0) 48%)}
  .cn{position:absolute;right:6vmin;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;white-space:nowrap;font-family:'Noto Serif CJK SC';font-weight:900;font-size:15vmin;letter-spacing:.08em;
      color:#f3cf74;text-shadow:0 .5vmin 2vmin rgba(0,0,0,.35)}
  .en{position:absolute;left:6vmin;bottom:8vmin;color:#fff3da}
  .en h1{font-family:Cardo;font-weight:400;font-size:7.4vmin;line-height:1}
  .en p{font-family:Inter;font-weight:600;font-size:2.3vmin;letter-spacing:.35em;text-transform:uppercase;color:#f3cf74;margin-top:2vmin}
  .seal{display:inline-block;border:.35vmin solid #f3cf74;color:#f3cf74;font-family:'Noto Serif CJK SC';font-weight:900;font-size:3.4vmin;padding:.6vmin 1vmin;margin-bottom:2.5vmin}
  .story .en{bottom:19vh} .story .cn{top:44%} .web .cn{font-size:13vmin}
  """,
  html="""<div class="cn">新年快乐</div><div class="en"><div class="seal">恭喜发财</div><h1>Happy<br>Chinese New Year</h1><p>Seaport wishes you a prosperous year</p></div>""",
  brand=('white', 'tl'))

FONT_EXTRA = f"""
@font-face{{font-family:Bitter;src:url({F}ofl/bitter/Bitter[wght].ttf)}}
@font-face{{font-family:Bitter;font-style:italic;src:url({F}ofl/bitter/Bitter-Italic[wght].ttf)}}
"""

def page(key, d, size):
    w, h = SIZES[size]
    cls = {'instagram-4x5': 'p45', 'square-1x1': 'sq', 'story-tiktok-9x16': 'story', 'website-16x9': 'web'}[size]
    pos = d['pos'].get(cls, d['pos']['d'])
    photo = f'{ROOT}/photos/{key}.jpg'
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}{FONT_EXTRA}{BASE}{d['css']}</style></head>
<body class="{cls}"><div class="bg" style="background-image:url('file://{photo}');background-position:{pos}"></div><div class="ov"></div>
{d['html']}{brand(*(d.get('brand_web') if cls=='web' and d.get('brand_web') else d['brand']))}</body></html>"""

async def main(keys):
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--allow-file-access-from-files'])
        for key in keys:
            d = DAYS[key]
            out = f'{ROOT}/out/{key}'
            os.makedirs(out, exist_ok=True)
            for size, (w, h) in SIZES.items():
                pg = await b.new_page(viewport={'width': w, 'height': h})
                hp = f'/tmp/{key}-{size}.html'
                open(hp, 'w').write(page(key, d, size))
                await pg.goto('file://' + hp)
                await pg.wait_for_timeout(250)
                await pg.screenshot(path=f'{out}/{key}_{size}.png')
                await pg.close()
        await b.close()

if __name__ == '__main__':
    keys = sys.argv[1:] or list(DAYS)
    asyncio.run(main(keys))
