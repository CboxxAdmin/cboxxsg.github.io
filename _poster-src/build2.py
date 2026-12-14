import os, sys, csv, asyncio
from playwright.async_api import async_playwright
from build import FONTS, FONT_EXTRA, BASE, SIZES, brand, ROOT

LAYOUT = """
.t{position:absolute;z-index:3}
.k{font-family:Inter;font-weight:600;font-size:2.4vmin;letter-spacing:.4em;text-transform:uppercase;color:var(--acc)}
.h{font-family:var(--hf);font-weight:var(--hw,400);font-style:var(--hs,normal);font-size:var(--hz,11vmin);line-height:.98;color:var(--ink);
   text-transform:var(--ht,none);letter-spacing:var(--hl,0);font-variant-ligatures:none}
.h em{font-style:normal;color:var(--acc)}
.s{font-family:var(--sf,Inter);font-style:var(--ss,normal);font-weight:400;font-size:3vmin;line-height:1.4;color:var(--ink2,var(--ink));opacity:.92;max-width:78vmin}
.h+.s,.k+.h{margin-top:2.2vmin}
.h+.s{margin-top:2.8vmin}

/* botleft */
.L-botleft .ov{background:linear-gradient(0deg,var(--ovc) 0%,var(--ovc2) 35%,transparent 62%)}
.L-botleft .t{left:6vmin;right:6vmin;bottom:8vmin}
.story.L-botleft .t{bottom:21vh}
/* top */
.L-top .ov{background:linear-gradient(180deg,var(--ovc) 0%,var(--ovc2) 32%,transparent 58%)}
.L-top .t{left:6vmin;right:6vmin;top:22vmin}
.story.L-top .t{top:21vh}
/* center */
.L-center .ov{background:var(--ovc)}
.L-center .t{inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 7vmin}
.L-center .s{margin-left:auto;margin-right:auto}
/* frame */
.L-frame .ov{background:var(--ovc)}
.L-frame .brand.bc{bottom:8vmin}
.L-frame .fr{position:absolute;inset:4.5vmin;border:.4vmin solid var(--acc);z-index:2}
.L-frame .t{inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 10vmin}
.story.L-frame .fr{inset:11vh 4.5vmin}
/* split */
.L-split .pn{position:absolute;background:var(--panel);z-index:2}
.L-split .t{z-index:3}
.p45.L-split .pn,.sq.L-split .pn,.story.L-split .pn{left:0;right:0;bottom:0;height:42%}
.p45.L-split .t,.sq.L-split .t{left:6vmin;right:6vmin;bottom:7vmin}
.story.L-split .pn{height:45%}
.story.L-split .t{left:6vmin;right:6vmin;bottom:21vh}
.web.L-split .pn{left:0;top:0;bottom:0;width:44%}
.web.L-split .t{left:6vmin;width:38%;top:50%;transform:translateY(-50%)}
.web.L-split .bg{left:44%}
/* band */
.L-band .bd{position:absolute;left:0;right:0;bottom:0;height:30%;background:var(--panel);z-index:2}
.L-band .bd:before{content:"";position:absolute;left:0;right:0;top:-1.6vmin;height:1.6vmin;background:var(--acc)}
.L-band .t{left:6vmin;right:6vmin;bottom:6vmin}
.story.L-band .bd{height:36%} .story.L-band .t{bottom:20vh}
.web.L-band .bd{height:36%}
/* card */
.L-card .ov{background:var(--ovc)}
.L-card .t{right:6vmin;bottom:7vmin;width:min(62vmin,80vw);background:var(--panel);padding:4.5vmin;box-shadow:0 2vmin 5vmin rgba(0,0,0,.3)}
.story.L-card .t{bottom:19vh}
/* badge */
.L-badge .ov{background:var(--ovc)}
.L-badge .bdg{position:absolute;z-index:3;top:16vmin;right:7vmin;width:26vmin;height:26vmin;border-radius:50%;background:var(--acc);color:var(--panel);display:flex;align-items:center;justify-content:center;text-align:center;
  transform:rotate(-12deg);font-family:ArchivoBlack;font-size:3.6vmin;line-height:1.05;text-transform:uppercase;box-shadow:0 1.5vmin 3vmin rgba(0,0,0,.25)}
.story.L-badge .bdg{top:22vh}
.L-badge .t{left:6vmin;right:6vmin;bottom:8vmin}
.story.L-badge .t{bottom:21vh}
/* giant */
.L-giant .ov{background:var(--ovc)}
.L-giant .gi{position:absolute;z-index:2;left:50%;top:46%;transform:translate(-50%,-50%);font-family:Anton;font-size:62vmin;line-height:1;color:transparent;-webkit-text-stroke:.5vmin var(--acc);opacity:.9;white-space:nowrap}
.web.L-giant .gi{font-size:75vmin}
.L-giant .t{left:6vmin;right:6vmin;bottom:7vmin;text-align:center}
.L-giant .s{margin:2.5vmin auto 0}
.story.L-giant .t{bottom:20vh}
/* polaroid */
.L-polaroid .bg{filter:blur(3vmin) brightness(.7);transform:scale(1.15)}
.L-polaroid .ov{background:var(--ovc)}
.L-polaroid .pol{position:absolute;z-index:2;left:50%;top:47%;width:62vmin;padding:3vmin 3vmin 13vmin;background:#fbfaf6;transform:translate(-50%,-50%) rotate(-3deg);box-shadow:0 2vmin 5vmin rgba(0,0,0,.45)}
.L-polaroid .pol div{width:100%;aspect-ratio:1/1;background-size:cover}
.L-polaroid .pol p{position:absolute;left:0;right:0;bottom:3.5vmin;text-align:center;font-family:Lora;font-style:italic;font-size:5.6vmin;color:#222}
.L-polaroid .t{left:0;right:0;bottom:7vmin;text-align:center}
.L-polaroid .s{margin:0 auto}
.web.L-polaroid .pol{left:68%;top:50%;width:52vmin}
.web.L-polaroid .t{left:8vmin;right:auto;width:45%;bottom:auto;top:50%;transform:translateY(-50%);text-align:left}
.web.L-polaroid .s{margin:0}
.sq.L-polaroid .pol{top:40%;width:46vmin;padding-bottom:10vmin}.sq.L-polaroid .pol p{font-size:4.4vmin;bottom:2.5vmin}
.story.L-polaroid .pol{top:42%;width:72vmin} .story.L-polaroid .t{bottom:20vh}
/* vertical */
.L-vertical .ov{background:linear-gradient(90deg,var(--ovc),var(--ovc2) 45%,transparent 70%)}
.L-vertical .vt{position:absolute;z-index:3;left:5vmin;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;white-space:nowrap;font-family:var(--hf);font-size:var(--hz);font-weight:var(--hw,400);color:var(--ink);line-height:1;text-transform:var(--ht,none)}
.L-vertical .t{left:calc(var(--hz) + 9vmin);right:6vmin;bottom:8vmin}
.story.L-vertical .t{bottom:21vh}
/* masthead */
.L-mast .mh{position:absolute;z-index:2;top:0;left:0;right:0;background:var(--panel);padding:4vmin 5vmin 3.5vmin}
.story.L-mast .mh{padding-top:11vh}
.L-mast .ov{background:linear-gradient(0deg,var(--ovc),transparent 45%)}
.L-mast .t{left:6vmin;right:6vmin;bottom:19vmin}
.story.L-mast .t{bottom:24vh}
/* ticket */
.L-ticket .ov{background:var(--ovc)}
.L-ticket .t{left:50%;top:52%;transform:translate(-50%,-50%);width:min(74vmin,86vw);background:var(--panel);padding:5vmin 6vmin;text-align:center;
  -webkit-mask:radial-gradient(circle 3.2vmin at 0 50%,transparent 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 3.2vmin at 100% 50%,transparent 98%,#000) right/51% 100% no-repeat}
.L-ticket .t .s{margin:2.5vmin auto 0}
.L-ticket .t:after{content:"";display:block;border-top:.3vmin dashed var(--acc);margin-top:3.5vmin}
/* neon */
.L-neon .ov{background:linear-gradient(0deg,var(--ovc),var(--ovc2) 40%,transparent 70%)}
.L-neon .h{text-shadow:0 0 1.2vmin var(--acc),0 0 4vmin var(--acc),0 0 9vmin var(--acc)}
.L-neon .t{left:6vmin;right:6vmin;bottom:8vmin}
.story.L-neon .t{bottom:21vh}
/* stack: chunky stacked words with highlight boxes */
.L-stack .ov{background:var(--ovc)}
.L-stack .t{left:6vmin;right:6vmin;bottom:8vmin}
.L-stack .h span{display:inline;background:var(--panel);box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:.2vmin 2vmin;line-height:1.28}
.L-stack .k{display:inline-block;background:var(--acc);color:var(--panel);padding:1vmin 2vmin;margin-bottom:2.4vmin}
.L-stack .s{display:inline-block;background:rgba(0,0,0,.55);padding:1.2vmin 2vmin;margin-top:2.4vmin}
.story.L-stack .t{bottom:21vh}
/* corner: text in top-right column, right aligned */
.L-corner .ov{background:linear-gradient(225deg,var(--ovc),var(--ovc2) 35%,transparent 65%)}
.L-corner .t{right:6vmin;top:22vmin;text-align:right;max-width:70vmin}
.L-corner .s{margin-left:auto}
.story.L-corner .t{top:21vh}
"""

def ext(d, cls):
    lay = d['L']
    k = f'<div class="k">{d["k"]}</div>' if d.get('k') else ''
    s = f'<div class="s">{d["s"]}</div>' if d.get('s') else ''
    h = d['h']
    if lay == 'stack':
        h = '<br>'.join(f'<span>{x}</span>' for x in h.split('<br>'))
    pre = ''
    if lay == 'frame': pre = '<div class="fr"></div>'
    if lay == 'split': pre = '<div class="pn"></div>'
    if lay == 'band': pre = '<div class="bd"></div>'
    if lay == 'badge': pre = f'<div class="bdg">{d["badge"]}</div>'
    if lay == 'giant': pre = f'<div class="gi">{d["giant"]}</div>'
    if lay == 'mast': pre = f'<div class="mh">{d["mast"]}</div>'
    if lay == 'polaroid':
        pre = f'<div class="pol"><div style="background-image:url(\'file://{ROOT}/photos/{d["key"]}.jpg\');background-position:{d.get("ppos","50% 50%")}"></div><p>{d["cap"]}</p></div>'
    if lay == 'vertical':
        pre = f'<div class="vt">{h}</div>'
        return pre + f'<div class="t">{k}{s}</div>'
    return pre + f'<div class="t">{k}<div class="h">{h}</div>{s}</div>'

def page(d, size):
    cls = {'instagram-4x5': 'p45', 'square-1x1': 'sq', 'story-tiktok-9x16': 'story', 'website-16x9': 'web'}[size]
    pos = d.get('pos', {}).get(cls, d.get('pos', {}).get('d', '50% 50%'))
    vars_ = ';'.join(f'--{a}:{b}' for a, b in d['v'].items())
    b = d.get('brand', ('white', 'tl'))
    if cls == 'web' and d.get('brand_web'): b = d['brand_web']
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{FONTS}{FONT_EXTRA}{BASE}{LAYOUT}{d.get('css','')}</style></head>
<body class="{cls} L-{d['L']}" style="{vars_}"><div class="bg" style="background-image:url('file://{ROOT}/photos/{d['key']}.jpg');background-position:{pos}"></div><div class="ov"></div>
{ext(d, cls)}{brand(*b)}</body></html>"""

async def render(days):
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await br.new_page()
        for d in days:
            out = f'{ROOT}/out/{d["key"]}'
            os.makedirs(out, exist_ok=True)
            for size, (w, h) in SIZES.items():
                await pg.set_viewport_size({'width': w, 'height': h})
                hp = f'/tmp/{d["key"]}-{size}.html'
                open(hp, 'w').write(page(d, size))
                await pg.goto('file://' + hp)
                await pg.wait_for_timeout(120)
                await pg.screenshot(path=f'{out}/{d["key"]}_{size}.png')
        await br.close()

if __name__ == '__main__':
    from days2 import DAYS
    keys = sys.argv[1:]
    sel = [d for d in DAYS if not keys or d['key'] in keys]
    asyncio.run(render(sel))
