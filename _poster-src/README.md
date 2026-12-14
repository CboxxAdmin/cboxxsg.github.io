# Seaport poster sources (not published: Jekyll skips folders starting with _)

Rebuild one day after a revision:
  pip install playwright && python -m playwright install chromium   (if missing)
  cd _poster-src
  python3 build2.py 12-valentines-day        # days 11 to 58 (copy in days2.py)
  python3 build.py 01-christmas-eve          # days 01 to 10 (copy inside build.py)
Output goes to _poster-src/out/<slug>/ (PNG, 4 sizes). Copy to:
  assets/img/days/<slug>.jpg      website 16:9, 1280x720 q80
  assets/img/social/<slug>_ig.jpg     Instagram 4:5 q85
  assets/img/social/<slug>_story.jpg  TikTok/story 9:16 q85
Captions and dates: schedule.py. Approval list: APPROVED in assets/js/promo-popup.js.
Photo credits: photos.tsv (free Unsplash, Unsplash License).
