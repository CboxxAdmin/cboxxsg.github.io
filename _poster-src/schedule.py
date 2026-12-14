# Posting schedule: date(s) in Singapore time -> poster slug, website copy, social caption.
# Website: one notice per day (first listed wins; others shown as "Also today").
S = []
def add(dates, slug, name, line, caption, tags, web_extra=()):
    # dates: each one gets a review 3 days before, a social post at 12am and the website notice.
    # web_extra: extra days the website notice also shows; approved together with the first date, no social post.
    S.append(dict(dates=dates if isinstance(dates, list) else [dates], slug=slug, name=name, line=line,
                  caption=caption, tags=tags, web_extra=list(web_extra)))

T = '#Seaport #getseaport #Singapore'
add(['2026-12-24', '2027-12-24'], '01-christmas-eve', 'Christmas Eve', 'Wishing everyone celebrating a peaceful night.',
    'Wishing everyone celebrating a peaceful Christmas Eve. Who are you spending tonight with?', '#ChristmasEve ' + T)
add(['2026-12-25', '2027-12-25'], '02-christmas-day', 'Merry Christmas', 'From all of us at Seaport.',
    'Merry Christmas from all of us at Seaport. Hope today is full of good food and good people.', '#MerryChristmas ' + T)
add(['2026-12-31', '2027-12-31'], '03-new-years-eve', "New Year's Eve", 'See you on the other side.',
    "Last night of the year. Where are you watching the countdown from?", '#NewYearsEve #Countdown ' + T)
add('2027-01-01', '04-new-years-day', "Happy New Year", 'Clear horizon. Here’s to a fresh start.',
    "Happy New Year! One thing you want to do differently this year? Tell us below.", '#HappyNewYear ' + T)
add('2027-01-15', '05-light-to-night', 'Light to Night Singapore', 'Art lights up the Civic District.',
    "Light to Night is back in the Civic District. Going this year? Tag who you’re bringing.", '#LightToNightSG #SGArts ' + T)
add('2027-01-21', '06-singapore-art-week', 'Singapore Art Week', 'The city becomes a gallery.',
    "Singapore Art Week starts today. The whole city becomes a gallery. What’s on your list?", '#SingaporeArtWeek #SAW ' + T)
add('2027-01-21', '07-national-hugging-day', 'National Hugging Day', 'Go on. Hug someone.',
    "It’s National Hugging Day. Go on, hug someone today (ask first). Tag who deserves one.", '#NationalHuggingDay ' + T)
add('2027-01-21', '08-art-sg', 'ART SG', 'Best experienced in person.',
    "ART SG is on at Marina Bay Sands. Art is better in person. Who’s going?", '#ARTSG #SGArts ' + T, web_extra=['2027-01-22'])
add('2027-02-04', '09-world-cancer-day', 'World Cancer Day', 'No one should hold on alone.',
    "World Cancer Day. No one should hold on alone. Check in on someone today.", '#WorldCancerDay ' + T)
add('2027-02-06', '10-chinese-new-year', 'Happy Chinese New Year', '新年快乐! Seaport wishes you a prosperous year.',
    "新年快乐! Seaport wishes you and your family a prosperous Chinese New Year. 恭喜发财!", '#ChineseNewYear #CNY #新年快乐 ' + T, web_extra=['2027-02-07', '2027-02-08'])
add('2027-02-10', '11-world-pulses-day', 'World Pulses Day', 'Small seeds. Big impact.',
    "World Pulses Day. Lentils, beans and chickpeas quietly feed the world. Dhal or tau suan, which team are you?", '#WorldPulsesDay ' + T)
add('2027-02-14', '12-valentines-day', "Valentine's Day", 'Love, delivered.',
    "Happy Valentine's Day. Plans tonight or staying in? Tell us your go-to date spot in Singapore.", '#ValentinesDay ' + T)
add('2027-03-08', '13-international-womens-day', "International Women's Day", 'Here’s to the women who build, lead and lift.',
    "Happy International Women's Day. Tag a woman who built something you admire.", '#IWD #InternationalWomensDay ' + T)
add('2027-03-10', '14-hari-raya-puasa', 'Selamat Hari Raya Aidilfitri', 'To all our Muslim friends and partners celebrating.',
    "Selamat Hari Raya Aidilfitri to all our Muslim friends and partners celebrating. Wishing you a joyful day with your loved ones.", '#HariRaya #SelamatHariRaya ' + T)
add('2027-03-26', '15-good-friday', 'Good Friday', 'Wishing our Christian friends a peaceful and meaningful day.',
    "Wishing our Christian friends a peaceful and meaningful Good Friday.", '#GoodFriday ' + T)
add('2027-03-27', '16-world-theatre-day', 'World Theatre Day', 'The curtain rises.',
    "World Theatre Day. Last show you watched that stayed with you?", '#WorldTheatreDay ' + T)
add('2027-04-01', '17-april-fools-day', "April Fools' Day", 'We’re being totally serious today.',
    "We're being totally serious today. Best April Fools' prank you've pulled? Drop it below.", '#AprilFools ' + T)
add('2027-04-15', '18-world-art-day', 'World Art Day', 'Make something today.',
    "World Art Day. No rules, just start. Show us something you made.", '#WorldArtDay ' + T)
add('2027-04-21', '19-world-creativity-innovation-day', 'World Creativity and Innovation Day', 'Ideas need a spark.',
    "World Creativity and Innovation Day. What's the idea you keep putting off?", '#WorldCreativityDay ' + T)
add('2027-04-22', '20-earth-day', 'Earth Day', 'There’s only one.',
    "Earth Day. There's only one. One small swap you've made this year?", '#EarthDay ' + T)
add('2027-04-27', '21-world-design-day', 'World Design Day', 'Good design starts with a sketch.',
    "World Design Day. Good design starts with a sketch. Designers, show us yours.", '#WorldDesignDay ' + T)
add('2027-04-29', '22-international-dance-day', 'International Dance Day', 'Move like no one’s scrolling.',
    "International Dance Day. Move like no one's scrolling. Tag your dance partner.", '#InternationalDanceDay ' + T)
add('2027-04-30', '23-bubble-tea-day', 'National Bubble Tea Day', 'Extra pearls, please.',
    "National Bubble Tea Day. What's your order? Sugar level too.", '#BubbleTeaDay #BubbleTea ' + T)
add('2027-05-01', '24-labour-day', 'Happy Labour Day', 'To everyone who keeps the world running.',
    "Happy Labour Day to everyone who keeps the world running. Rest well today.", '#LabourDay ' + T)
add('2027-05-09', '25-mothers-day', "Happy Mother's Day", 'For the first person who believed in you.',
    "Happy Mother's Day to the first person who believed in you. Tag her.", '#MothersDay ' + T)
add('2027-05-16', '26-international-day-of-light', 'International Day of Light', 'Light connects us.',
    "International Day of Light. Light connects us. Share your best golden hour shot.", '#DayOfLight ' + T)
add('2027-05-17', '27-hari-raya-haji', 'Selamat Hari Raya Aidiladha', 'Peace and blessings to all our Muslim friends celebrating.',
    "Selamat Hari Raya Aidiladha. Peace and blessings to all our Muslim friends celebrating.", '#HariRayaHaji #Aidiladha ' + T)
add('2027-05-18', '28-international-museum-day', 'International Museum Day', 'Every object has a story.',
    "International Museum Day. Every object has a story. Favourite museum in Singapore?", '#MuseumDay ' + T)
add('2027-05-20', '30-vesak-day', 'Happy Vesak Day', 'Peace and joy to all our Buddhist friends celebrating.',
    "Happy Vesak Day. Peace and joy to all our Buddhist friends celebrating.", '#VesakDay ' + T)
add('2027-05-20', '29-520-day', '520 Day', 'In Mandarin, 5-2-0 sounds like “I love you”.',
    "520! In Mandarin, 5-2-0 sounds like 我爱你. Tag someone you'd say it to.", '#520 #我爱你 ' + T)
add('2027-05-20', '31-world-bee-day', 'World Bee Day', 'Protect the pollinators.',
    "World Bee Day. Busy as a bee? Protect the pollinators.", '#WorldBeeDay ' + T)
add('2027-05-21', '32-international-tea-day', 'International Tea Day', 'Steep. Sip. Slow down.',
    "International Tea Day. Teh, teh-c or teh-o? Take ten minutes for yourself today.", '#TeaDay ' + T)
add('2027-06-20', '33-fathers-day', "Happy Father's Day", 'Lifting us up. Always.',
    "Happy Father's Day to the ones who lift us up. Tag your dad.", '#FathersDay ' + T)
add('2027-06-21', '34-world-music-day', 'World Music Day', 'Turn it up.',
    "World Music Day. Turn it up. What song is on repeat for you right now?", '#WorldMusicDay ' + T)
add('2027-07-15', '35-world-youth-skills-day', 'World Youth Skills Day', 'Skills are the new currency.',
    "World Youth Skills Day. Skills are the new currency. What are you learning this month?", '#YouthSkills ' + T)
add('2027-07-17', '36-world-emoji-day', 'World Emoji Day', 'Say it with a smile.',
    "World Emoji Day. Describe your week in three emojis. Go.", '#WorldEmojiDay ' + T)
add('2027-07-18', '37-ice-cream-day', 'National Ice Cream Day', 'Life is short. Get two scoops.',
    "National Ice Cream Day. Life is short, get two scoops. Best ice cream spot in Singapore?", '#IceCreamDay ' + T)
add('2027-07-21', '38-racial-harmony-day', 'Racial Harmony Day', 'Many races. One Singapore.',
    "Happy Racial Harmony Day. Many races, one Singapore.", '#RacialHarmonyDay #SGUnited ' + T)
add('2027-08-01', '39-girlfriend-day', 'National Girlfriend Day', 'To the girls who just get it.',
    "National Girlfriend Day. To the girls who just get it. Tag your girls.", '#GirlfriendDay ' + T)
add('2027-08-08', '40-international-cat-day', 'International Cat Day', 'Approved by the cat.',
    "International Cat Day. Show us the boss of your house.", '#InternationalCatDay ' + T)
add('2027-08-09', '41-singapore-national-day', 'Happy Birthday, Singapore', 'Majulah Singapura.',
    "Happy Birthday, Singapore! Majulah Singapura. Where are you watching NDP from?", '#NDP #NationalDaySG #MajulahSingapura ' + T)
add('2027-08-12', '42-international-youth-day', 'International Youth Day', 'The future is already here.',
    "International Youth Day. The future is already here, and it looks like you.", '#InternationalYouthDay ' + T)
add('2027-08-19', '43-world-photography-day', 'World Photography Day', 'Capture what matters.',
    "World Photography Day. Capture what matters, then actually print it. Share a photo you love.", '#WorldPhotographyDay ' + T)
add('2027-08-31', '44-malaysia-merdeka', 'Selamat Hari Merdeka', 'Happy National Day to our Malaysian friends.',
    "Selamat Hari Merdeka! Happy National Day to our Malaysian friends.", '#HariMerdeka #Merdeka ' + T)
add('2027-09-03', '45-singapore-teachers-day', "Teachers' Day", 'Thank you, Teacher. Terima kasih, Cikgu. 谢谢老师.',
    "Happy Teachers' Day. Thank you, Teacher. Terima kasih, Cikgu. 谢谢老师. Tag a teacher who changed your life.", "#TeachersDay " + T)
add('2027-09-05', '46-international-day-of-charity', 'International Day of Charity', 'Give a little. Change a lot.',
    "International Day of Charity. Give a little, change a lot. Which cause matters most to you?", '#DayOfCharity #Pledge1Percent ' + T)
add('2027-10-01', '47-world-smile-day', 'World Smile Day', 'Smile. It’s free.',
    "World Smile Day. Smile, it's free. What made you smile today?", '#WorldSmileDay ' + T)
add('2027-10-01', '49-singapore-childrens-day', "Happy Children's Day", 'Stay curious. Stay playful.',
    "Happy Children's Day. Stay curious, stay playful. Favourite childhood snack?", '#ChildrensDay ' + T)
add('2027-10-01', '48-international-coffee-day', 'International Coffee Day', 'But first, coffee.',
    "International Coffee Day. Kopi or latte? Tell us your order.", '#CoffeeDay #Kopi ' + T)
add('2027-10-03', '50-boyfriend-day', 'National Boyfriend Day', 'Tag him.',
    "National Boyfriend Day. Tag him.", '#BoyfriendDay ' + T)
add('2027-10-04', '51-world-architecture-day', 'World Architecture Day', 'Built with intention.',
    "World Architecture Day. Favourite building in Singapore?", '#WorldArchitectureDay ' + T)
add('2027-10-05', '52-world-teachers-day', "World Teachers' Day", 'Every page, a teacher.',
    "World Teachers' Day. Every page, a teacher. Which teacher still lives in your head?", "#WorldTeachersDay " + T)
add('2027-10-16', '53-world-food-day', 'World Food Day', 'Good food for all.',
    "World Food Day. Waste less, share more. Your favourite hawker dish?", '#WorldFoodDay ' + T)
add('2027-10-28', '54-deepavali', 'Happy Deepavali', 'A bright and joyful Deepavali to all our Hindu friends celebrating.',
    "Happy Deepavali to all our Hindu friends celebrating. Wishing you a bright and joyful festival of lights.", '#Deepavali #HappyDeepavali ' + T)
add('2027-10-28', '55-world-animation-day', 'World Animation Day', 'Every frame counts.',
    "World Animation Day. Every frame counts. Favourite animated film?", '#WorldAnimationDay ' + T)
add('2027-10-31', '56-halloween', 'Happy Halloween', 'Trick or treat?',
    "Happy Halloween. Trick or treat? Show us your costume.", '#Halloween ' + T)
add('2027-11-13', '57-world-kindness-day', 'World Kindness Day', 'Be kind. Always.',
    "World Kindness Day. Be kind, always. Smallest kind thing someone did for you?", '#WorldKindnessDay ' + T)
add('2027-11-26', '58-black-friday', 'Black Friday', 'Shop smart. Support local.',
    "Black Friday. Shop smart, support local. Which local brand deserves more love?", '#BlackFriday #SupportLocal ' + T)
