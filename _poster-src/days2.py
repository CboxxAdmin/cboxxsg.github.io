DAYS = []
def D(key, L, h, k=None, s=None, v=None, **kw):
    base = {'ink': '#fff', 'acc': '#f2c14e', 'hf': 'Cardo', 'hz': '11vmin', 'ovc': 'rgba(0,0,0,.78)', 'ovc2': 'rgba(0,0,0,.35)', 'panel': '#111'}
    base.update(v or {})
    DAYS.append(dict(key=key, L=L, h=h, k=k, s=s, v=base, **kw))

W, B = ('white', 'tl'), ('black', 'tl')

D('11-world-pulses-day', 'top', 'Small seeds.<br><em>Big impact.</em>', 'World Pulses Day', 'Lentils, beans and chickpeas feed the world.',
  {'hf': 'Gelasio', 'hw': 700, 'acc': '#f5a524', 'hz': '10vmin'}, pos={'d': '50% 65%'}, brand=('white', 'tr'))
D('12-valentines-day', 'center', 'Love,<br><em>delivered.</em>', "Happy Valentine's Day", None,
  {'hf': 'Lora', 'hs': 'italic', 'hz': '15vmin', 'acc': '#ffb3b8', 'ovc': 'rgba(60,0,8,.45)'}, brand=W)
D('13-international-womens-day', 'split', 'Here\'s to the women who <em>build, lead and lift.</em>', "International Women's Day", None,
  {'hf': 'DM Sans', 'hw': 700, 'hz': '7.6vmin', 'panel': '#5b2a86', 'acc': '#ffcf5a', 'hl': '-.02em'}, pos={'d': '50% 30%', 'web': '50% 40%'}, brand=W)
D('14-hari-raya-puasa', 'frame', 'Selamat Hari Raya<br><em>Aidilfitri</em>', 'Seaport wishes you', 'To all our Muslim friends and partners celebrating.',
  {'hf': 'Cardo', 'hz': '10vmin', 'acc': '#e8c76a', 'ovc': 'rgba(8,40,22,.62)'}, pos={'d': '50% 40%'}, brand=('white', 'bc'))
D('15-good-friday', 'botleft', 'Good Friday', 'Thinking of those observing', 'Wishing our Christian friends a peaceful and meaningful day.',
  {'hf': 'Crimson Text', 'hz': '12vmin', 'acc': '#f3c58f', 'ovc': 'rgba(20,10,4,.85)', 'ovc2': 'rgba(20,10,4,.3)', 'sf': 'Crimson Text', 'ss': 'italic'}, pos={'d': '50% 50%'}, brand=W)
D('16-world-theatre-day', 'ticket', 'The curtain<br>rises.', 'World Theatre Day', 'Admit one. Every night.',
  {'hf': 'Cardo', 'hz': '9vmin', 'ink': '#2a0a0a', 'ink2': '#5a2a2a', 'acc': '#b3141c', 'panel': '#f6ecd9', 'ovc': 'rgba(0,0,0,.35)'}, brand=W)
D('17-april-fools-day', 'band', 'We\'re being<br>totally serious<br>today.', "April Fools' Day", None,
  {'hf': 'Archivo Black', 'hz': '8vmin', 'ink': '#111', 'acc': '#ff4d8d', 'panel': '#fff', 'ovc': 'rgba(255,255,255,0)', 'ht': 'uppercase', 'hz': '6.4vmin'},
  pos={'d': '50% 30%', 'web': '50% 60%'}, brand=B)
D('18-world-art-day', 'stack', 'Make something<br>today.', 'World Art Day', 'No rules. Just start.',
  {'hf': 'Bitter', 'hw': 800, 'hz': '9.5vmin', 'ink': '#111', 'panel': '#fff', 'acc': '#e94e1b', 'ovc': 'rgba(0,0,0,.1)'}, pos={'d': '50% 40%'}, brand=W)
D('19-world-creativity-innovation-day', 'neon', 'Ideas need<br>a spark.', 'World Creativity and Innovation Day', 'What will you build next?',
  {'hf': 'Montserrat', 'hw': 900, 'hz': '11vmin', 'acc': '#ff3df2', 'ht': 'uppercase', 'ovc': 'rgba(5,0,15,.9)', 'ovc2': 'rgba(5,0,15,.4)'}, pos={'d': '50% 50%'}, brand=W)
D('20-earth-day', 'botleft', 'There\'s only <em>one.</em>', 'Earth Day', 'Protect it like you live here. You do.',
  {'hf': 'Inter', 'hw': 300, 'hz': '9vmin', 'acc': '#7fd3a0'}, pos={'d':'50% 35%'}, brand=W)
D('21-world-design-day', 'mast', 'Good design starts<br>with a sketch.', None, None,
  {'hf': 'DM Sans', 'hw': 500, 'hz': '8vmin', 'ink': '#fff', 'panel': '#111', 'ovc': 'rgba(0,0,0,.75)', 'acc': '#00b3a4'},
  mast='<div style="font-family:Anton;font-size:12vmin;line-height:.9;color:#fff;letter-spacing:.02em">WORLD<br><span style="color:#00b3a4">DESIGN</span> DAY</div>', brand=('white', 'bl'))
D('22-international-dance-day', 'vertical', 'DANCE', 'International Dance Day', 'Move like no one\'s scrolling.',
  {'hf': 'Anton', 'hz': '30vmin', 'ink': '#ffd8a8', 'acc': '#ffb35c', 'ovc': 'rgba(0,0,0,.6)', 'ovc2': 'rgba(0,0,0,.2)'}, pos={'d': '60% 50%'}, brand=('white', 'tr'))
D('23-bubble-tea-day', 'band', 'Extra pearls,<br>please.', 'National Bubble Tea Day', None,
  {'hf': 'Poppins', 'hw': 800, 'hz': '9vmin', 'ink': '#3b1d0e', 'panel': '#f6d8e6', 'acc': '#8a4b2a'}, pos={'d': '50% 35%'}, brand=W)
D('24-labour-day', 'corner', 'To everyone who keeps<br><em>the world running.</em>', 'Happy Labour Day', None,
  {'hf': 'Fira Sans', 'hw': 800, 'hz': '8vmin', 'acc': '#ffb000', 'ovc': 'rgba(0,0,0,.85)', 'ovc2': 'rgba(0,0,0,.4)'}, pos={'d': '50% 50%'}, brand=('white', 'bl'))
D('25-mothers-day', 'polaroid', 'For the first person<br>who believed in you.', None, None,
  {'hf': 'Lora', 'hs': 'italic', 'hz': '6.6vmin', 'ink': '#fff5ef', 'ovc': 'rgba(120,60,60,.35)'}, cap="Happy Mother's Day", ppos='40% 30%', brand=W)
D('26-international-day-of-light', 'center', 'Light<br>connects us.', 'International Day of Light', None,
  {'hf': 'Inter', 'hw': 200, 'hz': '13vmin', 'acc': '#fff', 'ovc': 'rgba(0,0,0,.25)', 'hl': '-.03em'}, brand=W)
D('27-hari-raya-haji', 'botleft', 'Selamat Hari Raya<br><em>Aidiladha</em>', 'Seaport wishes you', 'Peace and blessings to all our Muslim friends celebrating.',
  {'hf': 'Gelasio', 'hw': 600, 'hz': '9.5vmin', 'acc': '#f3b971', 'ovc': 'rgba(18,12,40,.9)', 'ovc2': 'rgba(18,12,40,.4)'}, pos={'d': '40% 50%', 'p45': '35% 50%', 'sq': '40% 50%', 'story': '35% 50%'}, brand=W)
D('28-international-museum-day', 'card', 'Every object<br>has a story.', 'International Museum Day', 'Go find one this weekend.',
  {'hf': 'Cardo', 'hs': 'italic', 'hz': '7.4vmin', 'ink': '#1a1a1a', 'panel': '#f3f0ea', 'acc': '#7a5c2e', 'ovc': 'rgba(0,0,0,.05)'}, brand=B)
D('29-520-day', 'giant', '我爱你', '520 Day', 'In Mandarin, 5-2-0 sounds like “I love you”.',
  {'hf': 'Noto Serif CJK SC', 'hw': 900, 'hz': '11vmin', 'ink': '#7a1236', 'ink2': '#7a1236', 'acc': '#e04a7a', 'ovc': 'rgba(255,255,255,0)'}, giant='520', brand=B)
D('30-vesak-day', 'top', 'Happy<br>Vesak Day', 'Seaport wishes you', 'Peace and joy to all our Buddhist friends celebrating.',
  {'hf': 'Crimson Text', 'hz': '11vmin', 'acc': '#ffc6dd', 'ovc': 'rgba(0,20,30,.8)', 'ovc2': 'rgba(0,20,30,.3)'}, pos={'d': '50% 60%'}, brand=('white', 'tr'))
D('31-world-bee-day', 'stack', 'Busy as<br>a bee.', 'World Bee Day', 'Protect the pollinators.',
  {'hf': 'Archivo Black', 'hz': '11vmin', 'ink': '#ffd400', 'panel': '#111', 'acc': '#ffd400', 'ovc': 'rgba(0,0,0,.05)', 'ht': 'uppercase'}, pos={'d': '60% 50%'}, brand=W)
D('32-international-tea-day', 'vertical', 'steep · sip · slow', 'International Tea Day', 'Take ten minutes for yourself today.',
  {'hf': 'Cardo', 'hs': 'italic', 'hz': '14vmin', 'ink': '#f6e6cf', 'acc': '#e0a95f', 'ovc': 'rgba(20,10,0,.8)', 'ovc2': 'rgba(20,10,0,.35)'}, pos={'d': '55% 50%'}, brand=('white', 'tr'))
D('33-fathers-day', 'botleft', 'Lifting us up.<br><em>Always.</em>', "Happy Father's Day", None,
  {'hf': 'Bitter', 'hw': 800, 'hz': '11vmin', 'acc': '#ffb15c', 'ovc': 'rgba(20,8,0,.85)', 'ovc2': 'rgba(20,8,0,.3)'}, pos={'d': '50% 40%'}, brand=W)
D('34-world-music-day', 'neon', 'Turn it<br>up.', 'World Music Day', None,
  {'hf': 'Anton', 'hz': '20vmin', 'acc': '#ff8a00', 'ht': 'uppercase', 'ovc': 'rgba(0,0,0,.85)', 'ovc2': 'rgba(0,0,0,.3)'}, pos={'d': '50% 40%'}, brand=W)
D('35-world-youth-skills-day', 'mast', 'Skills are the<br>new currency.', None, 'Learn one new thing this week.',
  {'hf': 'Fira Sans', 'hw': 800, 'hz': '9vmin', 'panel': '#ffd400', 'acc': '#111', 'ovc': 'rgba(0,0,0,.85)'},
  mast='<div style="font-family:Inter;font-weight:800;font-size:4.4vmin;letter-spacing:.2em;color:#111;text-transform:uppercase">World Youth Skills Day</div>', brand=('white', 'bl'))
D('36-world-emoji-day', 'card', 'Say it with<br>a smile. :)', 'World Emoji Day', None,
  {'hf': 'Poppins', 'hw': 800, 'hz': '7.6vmin', 'ink': '#1a1a1a', 'panel': '#ffd23f', 'acc': '#1a1a1a', 'ovc': 'rgba(0,0,0,.1)'}, pos={'d': '50% 50%'}, brand=W)
D('37-ice-cream-day', 'split', 'Life is short.<br>Get two scoops.', 'National Ice Cream Day', None,
  {'hf': 'Poppins', 'hw': 800, 'hz': '8.4vmin', 'ink': '#fff', 'acc': '#5a2340', 'panel': '#ff6f91'}, pos={'d': '50% 20%', 'web': '50% 30%'}, brand=B, brand_web=W)
D('38-racial-harmony-day', 'band', 'Many races.<br>One Singapore.', 'Racial Harmony Day', None,
  {'hf': 'Gelasio', 'hw': 700, 'hz': '9vmin', 'panel': '#c8102e', 'acc': '#fff'}, pos={'d': '50% 40%'}, brand=W)
D('39-girlfriend-day', 'polaroid', 'To the girls<br>who just get it.', 'National Girlfriend Day', None,
  {'hf': 'Lora', 'hs': 'italic', 'hz': '7vmin', 'ink': '#fff', 'acc': '#ffd0e0', 'ovc': 'rgba(150,40,90,.35)'}, cap='Tag your girls', ppos='50% 50%', brand=W)
D('40-international-cat-day', 'corner', 'Approved by<br>the cat.', 'International Cat Day', None,
  {'hf': 'Bitter', 'hw': 800, 'hs': 'italic', 'hz': '10vmin', 'acc': '#ffb36b', 'ovc': 'rgba(0,0,0,.7)', 'ovc2': 'rgba(0,0,0,.2)'}, pos={'d': '50% 55%'}, brand=('white', 'bl'))
D('41-singapore-national-day', 'split', 'Happy Birthday,<br>Singapore.', 'Majulah Singapura', None,
  {'hf': 'Archivo Black', 'hz': '9.5vmin', 'panel': '#ed2939', 'acc': '#fff'}, pos={'d': '50% 40%', 'web': '40% 50%'}, brand=W)
D('42-international-youth-day', 'top', 'The future<br>is already here.', 'International Youth Day', 'And it looks like you.',
  {'hf': 'Montserrat', 'hw': 800, 'hz': '10vmin', 'acc': '#7cf6ff', 'ovc': 'rgba(0,0,0,.8)', 'ovc2': 'rgba(0,0,0,.35)'}, pos={'d': '50% 60%'}, brand=('white', 'tr'))
D('43-world-photography-day', 'card', 'Capture what<br>matters.', 'World Photography Day', 'Then actually print it.',
  {'hf': 'Archivo Black', 'hz': '7.6vmin', 'ink': '#111', 'panel': '#ffffff', 'acc': '#d2231c', 'ovc': 'rgba(0,0,0,.1)'}, pos={'d': '50% 50%'}, brand=W)
D('44-malaysia-merdeka', 'botleft', 'Selamat Hari<br><em>Merdeka!</em>', None, 'Happy National Day to our Malaysian friends.',
  {'hf': 'Anton', 'hz': '15vmin', 'acc': '#ffcc00', 'ht': 'uppercase', 'ovc': 'rgba(0,10,60,.9)', 'ovc2': 'rgba(0,10,60,.35)'}, pos={'d': '50% 40%'}, brand=W)
D('45-singapore-teachers-day', 'center', 'Thank you,<br>Teacher.', "Teachers' Day", 'Terima kasih, Cikgu  ·  谢谢老师',
  {'hf': 'Lora', 'hs': 'italic', 'hz': '13vmin', 'acc': '#ffe28a', 'ovc': 'rgba(0,0,0,.15)'}, brand=W)
D('46-international-day-of-charity', 'stack', 'Give a little.<br>Change a lot.', 'International Day of Charity', None,
  {'hf': 'Fira Sans', 'hw': 900, 'hz': '9.5vmin', 'ink': '#fff', 'panel': '#0a7d5a', 'acc': '#fff', 'ovc': 'rgba(0,0,0,.15)'}, pos={'d': '50% 40%'}, brand=W)
D('47-world-smile-day', 'split', 'Smile.<br><em>It\'s free.</em>', 'World Smile Day', None,
  {'hf': 'Poppins', 'hw': 800, 'hz': '13vmin', 'panel': '#ffd23f', 'ink': '#1a1a1a', 'acc': '#d2231c'}, pos={'d': '50% 25%', 'web': '50% 25%'}, brand=W, brand_web=B)
D('48-international-coffee-day', 'corner', 'But first,<br><em>coffee.</em>', 'International Coffee Day', None,
  {'hf': 'Crimson Text', 'hw': 700, 'hz': '12vmin', 'acc': '#e8c39e', 'ovc': 'rgba(25,12,4,.8)', 'ovc2': 'rgba(25,12,4,.35)'}, pos={'d': '50% 60%'}, brand=('white', 'bl'))
D('49-singapore-childrens-day', 'band', 'Stay curious.<br>Stay playful.', "Happy Children's Day", None,
  {'hf': 'Poppins', 'hw': 800, 'hz': '9vmin', 'panel': '#1f6feb', 'acc': '#ffd23f'}, pos={'d': '50% 40%'}, brand=W)
D('50-boyfriend-day', 'vertical', 'TAG HIM', 'National Boyfriend Day', 'The one who always picks up your call.',
  {'hf': 'Anton', 'hz': '26vmin', 'ink': '#fff', 'acc': '#ff4d4d', 'ovc': 'rgba(0,0,0,.75)', 'ovc2': 'rgba(0,0,0,.25)'}, pos={'d': '60% 30%'}, brand=('white', 'tr'))
D('51-world-architecture-day', 'mast', 'Built with<br>intention.', None, None,
  {'hf': 'Inter', 'hw': 200, 'hz': '12vmin', 'panel': '#f2f2f0', 'acc': '#111', 'ovc': 'rgba(0,0,0,.6)', 'hl': '-.03em'},
  mast='<div style="font-family:Inter;font-weight:300;font-size:4.4vmin;letter-spacing:.5em;color:#111;text-transform:uppercase">World Architecture Day</div>', brand=('white', 'bl'))
D('52-world-teachers-day', 'frame', 'Every page,<br>a teacher.', "World Teachers' Day", None,
  {'hf': 'Gelasio', 'hs': 'italic', 'hz': '11vmin', 'acc': '#e8d3a0', 'ovc': 'rgba(0,0,0,.55)'}, brand=('white', 'bc'))
D('53-world-food-day', 'ticket', 'Good food<br>for all.', 'World Food Day', 'Waste less. Share more.',
  {'hf': 'Archivo Black', 'hz': '9vmin', 'ink': '#173d1a', 'ink2': '#2d5a30', 'acc': '#e0582a', 'panel': '#fbf6ea', 'ovc': 'rgba(0,0,0,.25)'}, brand=W)
D('54-deepavali', 'center', 'Happy<br><em>Deepavali</em>', 'Seaport wishes you', 'A bright and joyful Deepavali to all our Hindu friends celebrating.',
  {'hf': 'Cardo', 'hz': '14vmin', 'acc': '#ffb347', 'ovc': 'rgba(30,5,10,.35)'}, pos={'d': '50% 50%'}, brand=W)
D('55-world-animation-day', 'giant', 'Every frame counts.', 'World Animation Day', None,
  {'hf': 'Montserrat', 'hw': 800, 'hz': '8vmin', 'acc': '#9be7ff', 'ovc': 'rgba(0,0,0,.4)'}, giant='24fps', css='.gi{opacity:.4!important}', pos={'d': '50% 50%'}, brand=W)
D('56-halloween', 'top', 'Trick<br><em>or treat?</em>', 'Happy Halloween', None,
  {'hf': 'Anton', 'hz': '17vmin', 'acc': '#ff7a00', 'ht': 'uppercase', 'ovc': 'rgba(0,0,0,.85)', 'ovc2': 'rgba(0,0,0,.4)'}, pos={'d': '50% 70%'}, brand=('white', 'br'))
D('57-world-kindness-day', 'botleft', 'Be kind.<br><em>Always.</em>', 'World Kindness Day', None,
  {'hf': 'Lora', 'hs': 'italic', 'hz': '13vmin', 'ink': '#1d1d1d', 'acc': '#c0392b', 'ovc': 'rgba(236,236,236,1)', 'ovc2': 'rgba(236,236,236,.85)'}, pos={'d':'50% 30%'}, brand=('black','tr'))
D('58-black-friday', 'band', 'BLACK<br>FRIDAY', None, 'Shop smart. Support local.',
  {'hf': 'Anton', 'hz': '15vmin', 'panel': '#000', 'acc': '#d2231c', 'hl': '.02em'}, pos={'d': '50% 30%'}, brand=B)

for d in DAYS:
    d.setdefault('brand', ('white', 'tl'))
