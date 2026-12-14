/* JB Coupon Booklet pop-up: shows on every page load (refresh included), 2 seconds after the page is ready. */
(function () {
  if (/waitlist\.html|contact\.html|apply\.html/.test(location.pathname)) return;

  var css = [
    ".jbp-back{position:fixed;inset:0;z-index:9999;background:rgba(10,6,4,.62);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .8s}",
    ".jbp-back.on{opacity:1}",
    ".jbp{position:relative;width:min(760px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:hidden;touch-action:none;border-radius:18px;color:#fff3df;font-family:Inter,Arial,sans-serif;",
    "background:#a81016;box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(40px) scale(.92);transition:transform .9s cubic-bezier(.22,.7,.2,1)}",
    ".jbp-back.on .jbp{transform:none}",
    ".jbp-track{display:flex;overflow:hidden;touch-action:pan-y}.jbp-track::-webkit-scrollbar{display:none}",
    ".jbp-slide{flex:0 0 100%;min-width:0;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column}",
    ".jbp-s1{background:linear-gradient(90deg,#a81016 0%,#a81016 36%,#0a5c34 64%,#0a5c34 100%)}",
    ".jbp-s2{position:relative;background:#141d45 url(https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=70) 50% 30%/100% auto no-repeat}",
    ".jbp-s2::before{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,29,69,.55) 0%,rgba(20,29,69,.82) 30%,#141d45 52%)}",
    ".jbp-s2>*{position:relative}",
    ".jbp-s1 .jbp-body,.jbp-s2 .jbp-body{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center}",
    ".pn-top{display:flex;justify-content:space-between;padding:22px 64px 0 30px;font-size:12px;font-weight:700;letter-spacing:.2em;color:#fff3df}",
    ".pn-hero{position:relative;display:flex;align-items:center;justify-content:center;gap:clamp(12px,2.4vw,20px);padding:clamp(30px,6vh,56px) 0 clamp(18px,3vh,28px)}",
    ".pn-hero::before{content:\"\";position:absolute;width:clamp(200px,34vw,280px);aspect-ratio:1;border-radius:50%;border:1px solid rgba(255,243,223,.14);left:50%;top:50%;transform:translate(-50%,-50%)}",
    ".pn-tile{display:flex;align-items:center;justify-content:center;width:clamp(84px,15vw,112px);aspect-ratio:1;border-radius:24px;box-shadow:0 14px 30px rgba(0,0,0,.35)}",
    ".pn-sea{background:#fff3df;color:#141d45;transform:rotate(-4deg)}.pn-sea svg{width:68%;height:auto}",
    ".pn-p1{background:#F0142A;transform:rotate(4deg)}.pn-p1 img{width:52%;height:auto}",
    ".pn-x{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:#fff3df;color:#141d45;font-size:22px;font-weight:700;z-index:1;margin:0 -10px}",
    ".pn-spark{position:absolute;font-style:normal;color:#fff3df;font-size:22px}.pn-s1{left:calc(50% - 150px);top:30%}.pn-s2{right:calc(50% - 150px);bottom:22%;color:#ff6b5b;font-size:16px}",
    ".pn-body{padding-top:0}.jbp-s2 h2{font-size:clamp(28px,5vw,44px)}",
    ".jbp-s2 .jbp-sub{color:#c9cfe8;margin-bottom:14px}",
    ".pn-line{margin:0 0 20px;font-size:12px;font-weight:700;letter-spacing:.16em;color:#ff6b5b}",
    ".jbp-s2 .jbp-go{background:#ff6b5b;color:#1a0f0c}.jbp-s2 .jbp-go:hover{background:#ff8577;color:#1a0f0c}",
    ".pn-url{margin:12px 0 0;font-size:14px;color:#c9cfe8}",
    ".jbp-nav{display:flex;align-items:center;justify-content:center;gap:14px;padding:0 0 16px;position:absolute;left:0;right:0;bottom:0;pointer-events:none}",
    ".jbp-dots{display:flex;gap:6px;padding:4px;border-radius:999px;background:rgba(0,0,0,.35);pointer-events:auto}.jbp-dots button{min-height:40px;padding:0 18px;border-radius:999px;border:0;background:transparent;color:#fff3df;font:600 14px Inter,Arial,sans-serif;cursor:pointer;transition:background .25s,color .25s}.jbp-dots button[aria-current=true]{background:#fff3df;color:#2a120c}.jbp-dots button:not([aria-current=true]):hover{background:rgba(255,255,255,.15)}",
    ".jbp-swipe{position:absolute;top:12px;left:12px;padding:6px 12px;border-radius:999px;background:rgba(0,0,0,.5);font-size:12.5px;font-weight:600;letter-spacing:.04em;color:#fff;z-index:2;pointer-events:none;transition:opacity .4s}",
    ".jbp-s1 > img{display:block;width:100%;aspect-ratio:2/1;max-height:38vh;max-height:38dvh;object-fit:cover;object-position:50% 42%}",
    ".jbp-body{padding:26px 32px 84px;text-align:center}",
    ".jbp-eye{margin:0 0 10px;font-size:14px;font-weight:600;letter-spacing:.2em;color:#ffd36b}",
    ".jbp h2{margin:0;font-family:'Archivo Black','Arial Black',Arial,sans-serif;font-weight:400;font-size:clamp(26px,5.2vw,44px);line-height:1.08;text-wrap:balance;max-width:640px;margin-inline:auto!important;color:#fff3df}",
    ".jbp-hi{font-family:'Archivo Black','Arial Black',Arial,sans-serif;font-weight:400;color:#ffd36b;letter-spacing:.02em;white-space:nowrap}",
    ".jbp-sub{margin:12px auto 22px;max-width:560px;font-size:clamp(16px,2.2vw,19px);line-height:1.45;color:#fff3df}",
    ".jbp-go{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 34px;border-radius:999px;background:#ffd36b;color:#3b1408;font-weight:700;font-size:18px;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.25)}",
    ".jbp-go:hover{background:#ffe08f;color:#3b1408}",
    ".jbp-later{display:block;margin:12px auto 0;background:none;border:0;color:#ffe7c4;font:500 14px Inter,Arial,sans-serif;cursor:pointer;text-decoration:underline;padding:8px}",
    ".jbp-x{z-index:3;position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:22px;line-height:40px;cursor:pointer}",
    ".jbp-x:focus-visible,.jbp-go:focus-visible,.jbp-later:focus-visible,.jbp-arr:focus-visible,.jbp-dots button:focus-visible{outline:3px solid #fff;outline-offset:2px}",
    "@media (max-width:560px){.jbp-dots button{padding:0 14px;font-size:13.5px}.pn-top{padding:18px 60px 0 20px;font-size:11px;letter-spacing:.14em}.pn-s1{left:12%}.pn-s2{right:12%}}",
    ".jbp-s3{display:flex;flex-direction:column;justify-content:center;background:radial-gradient(130% 80% at 50% 0%,#3a0d10 0%,#140b0a 60%)}",
    ".so-hero{display:flex;align-items:center;justify-content:center;gap:clamp(14px,3vw,26px);padding:clamp(44px,7vh,64px) 0 clamp(14px,2.4vh,24px)}",
    ".so-big{display:flex;align-items:center;justify-content:center;width:clamp(70px,12vw,96px);aspect-ratio:1;border-radius:26px;color:#fff;box-shadow:0 14px 30px rgba(0,0,0,.4)}",
    ".so-big svg{width:50%;height:auto}",
    ".so-ig{background:linear-gradient(45deg,#f9a03f,#e1306c 50%,#833ab4);transform:rotate(-6deg)}.so-fb{background:#1877f2;transform:translateY(-10px)}.so-tt{background:#111;border:2px dashed rgba(255,255,255,.35);transform:rotate(6deg);opacity:.75}",
    ".jbp-s3 .jbp-body{display:flex;flex-direction:column;align-items:center}.jbp-s3{padding-bottom:40px}",
    ".so-row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:2px 0 4px}",
    ".so-btn{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 18px;border-radius:999px;background:#F0142A;color:#fff;font-weight:700;font-size:15px;text-decoration:none}",
    ".so-btn svg{width:20px;height:20px}.so-btn:hover{background:#ff3347;color:#fff}",
    ".so-soon{background:transparent;border:1.5px dashed rgba(255,243,223,.5);color:#ffe7c4;cursor:default}.so-soon small{font-weight:500;opacity:.8}",
    ".so-btn:focus-visible{outline:3px solid #fff;outline-offset:2px}",
    ".jbp-swipe{display:none}",
    "@media (max-height:720px){.jbp-s1>img{max-height:30vh;max-height:30dvh}.jbp-body{padding:18px 24px 74px}.jbp-sub{margin:8px auto 14px}.pn-hero{padding:22px 0 14px}.pn-tile{width:76px}.pn-line{margin-bottom:12px}.pn-url{display:none}.so-hero{padding:30px 0 10px}.so-big{width:64px;border-radius:20px}.so-btn{min-height:42px;padding:0 14px}}",
    "@media (prefers-reduced-motion:reduce){.jbp-back,.jbp{transition:none}}"
  ].join("");

  function open() {
    var fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = "https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"; document.head.appendChild(fl);
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var back = document.createElement("div"); back.className = "jbp-back";
    var VERS = [
      ["Going Johor Bahru for your long weekend in CNY and Hari Raya?", "Save on your trip with our discount coupons and enjoy your long holiday with a smile."],
      ["Don\u2019t know what to do during CNY or Hari Raya?", "Get discount coupons and <b class=\"jbp-hi\">GO JB LA!</b>"]
    ];
    var vi = Math.floor(Math.random() * 2);
    try { var last = +localStorage.getItem("jbpV"); if (last === 0 || last === 1) vi = 1 - last; localStorage.setItem("jbpV", vi); } catch (e) {}
    var V = VERS[vi];
    back.innerHTML =
      '<div class="jbp" role="dialog" aria-modal="true" aria-labelledby="jbp-t">' +
      '<button class="jbp-x" type="button" aria-label="Close">&times;</button>' +
      '<span class="jbp-swipe" aria-hidden="true">1 of 2</span>' +
      '<div class="jbp-track">' +
      '<section class="jbp-slide jbp-s1" aria-roledescription="slide" aria-label="1 of 3">' +
      '<img src="assets/img/jb-coupon-booklet.jpg" alt="The Johor Bahru Coupon Booklet with food and cafe coupons">' +
      '<div class="jbp-body">' +
      '<p class="jbp-eye">CHINESE NEW YEAR · HARI RAYA 2027</p>' +
      '<h2 id="jbp-t">' + V[0] + '</h2>' +
      '<p class="jbp-sub">' + V[1] + '</p>' +
      '<a class="jbp-go" href="waitlist.html">Join the waitlist</a>' +
      '<button class="jbp-later" type="button">Maybe later</button>' +
      '</div></section>' +
      '<section class="jbp-slide jbp-s2" aria-roledescription="slide" aria-label="2 of 3">' +
      '<div class="pn-top"><span>ANNOUNCEMENT</span><span>DECEMBER 2026</span></div>' +
      '<div class="pn-hero"><i class="pn-spark pn-s1" aria-hidden="true">\u2726</i><i class="pn-spark pn-s2" aria-hidden="true">\u2726</i>' +
      '<span class="pn-tile pn-sea"><svg viewBox="0 -10 332 242" aria-hidden="true"><g transform="translate(8,8) translate(-40,-20)"><g fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round"><path d="M300,20 C196,22 106,30 104,58 C102,88 224,114 224,150 C224,186 124,200 40,214"/><path transform="translate(56,12)" d="M300,20 C196,22 106,30 104,58 C102,88 224,114 224,150 C224,186 124,200 40,214"/></g><circle cx="300" cy="20" r="17" fill="currentColor"/><circle cx="96" cy="226" r="17" fill="#D2231C"/></g></svg></span><span class="pn-x" aria-hidden="true">\u00d7</span>' +
      '<span class="pn-tile pn-p1"><img src="assets/img/pledge1-white.png" alt=""></span></div>' +
      '<div class="jbp-body pn-body">' +
      '<h2>Seaport \u00d7 Pledge 1%</h2>' +
      '<p class="jbp-sub">We pledge 1% of our product to Singapore nonprofits and social enterprises.</p>' +
      '<p class="pn-line">MARKETING AND COUPON CAMPAIGNS FOR SELECTED CAUSES, EVERY YEAR</p>' +
      '<a class="jbp-go" href="why.html#giving">Read the announcement</a>' +
      '<p class="pn-url">getseaport.com</p>' +
      '<button class="jbp-later" type="button">Maybe later</button>' +
      '</div></section>' +
      '<section class="jbp-slide jbp-s3" aria-roledescription="slide" aria-label="3 of 3">' +
      '<div class="so-hero" aria-hidden="true"><span class="so-big so-ig"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg></span><span class="so-big so-fb"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21z"/></svg></span><span class="so-big so-tt"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3c-1.4.1-2.6-.3-3.9-1.1v5.6c0 3.7-3.2 6.2-6.6 5.4-3.6-.8-4.9-5.4-2.3-8 1.1-1.1 2.6-1.6 4.4-1.4v3.1c-.8-.2-1.8-.1-2.4.5-1.2 1.2-.5 3.4 1.3 3.6 1.4.2 2.6-.8 2.6-2.4V3z"/></svg></span></div>' +
      '<div class="jbp-body">' +
      '<p class="jbp-eye">STAY IN THE LOOP</p>' +
      '<h2>Follow our socials</h2>' +
      '<p class="jbp-sub">New coupon deals, JB finds and behind the scenes. Follow Seaport to see them first.</p>' +
      '<div class="so-row">' +
      '<a class="so-btn" href="https://www.instagram.com/getseaport/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg><span>Instagram</span></a>' +
      '<a class="so-btn" href="https://www.facebook.com/profile.php?id=61592977871526" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21z"/></svg><span>Facebook</span></a>' +
      '<span class="so-btn so-soon" aria-label="TikTok coming soon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3c-1.4.1-2.6-.3-3.9-1.1v5.6c0 3.7-3.2 6.2-6.6 5.4-3.6-.8-4.9-5.4-2.3-8 1.1-1.1 2.6-1.6 4.4-1.4v3.1c-.8-.2-1.8-.1-2.4.5-1.2 1.2-.5 3.4 1.3 3.6 1.4.2 2.6-.8 2.6-2.4V3z"/></svg><span>TikTok <small>soon</small></span></span>' +
      '</div>' +
      '<button class="jbp-later" type="button">Maybe later</button>' +
      '</div></section>' +
      '</div>' +
      '<div class="jbp-nav"><div class="jbp-dots"><button type="button" aria-current="true">JB coupons</button><button type="button">Pledge 1%</button><button type="button">Socials</button></div></div>' +
      '</div>';
    var prev = document.activeElement;
    var html = document.documentElement, oldOverflow = html.style.overflow, oldPad = document.body.style.paddingRight;
    var sbw = innerWidth - html.clientWidth; // keep layout steady when the scrollbar disappears
    html.style.overflow = "hidden"; if (sbw > 0) document.body.style.paddingRight = sbw + "px";
    var hidden = [];
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el.tagName !== "SCRIPT" && el.tagName !== "STYLE" && !el.inert && !el.hasAttribute("aria-hidden")) { el.inert = true; el.setAttribute("aria-hidden", "true"); hidden.push(el); }
    });
    document.body.appendChild(back);
    var box = back.querySelector(".jbp");
    var card = document.querySelector(".pd-sl1");
    card = card && card.closest(".pd-pic");
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function fromCard() {
      if (!card || reduce || !box.animate) return null;
      var c = card.getBoundingClientRect();
      if (c.bottom < 0 || c.top > innerHeight || c.width < 10) return null; // card not on screen
      var m = box.getBoundingClientRect();
      var dx = (c.left + c.width / 2) - (m.left + m.width / 2);
      var dy = (c.top + c.height / 2) - (m.top + m.height / 2);
      return "translate(" + dx + "px," + dy + "px) scale(" + (c.width / m.width) + "," + (c.height / m.height) + ")";
    }
    var startT = fromCard();
    if (startT) {
      box.style.transition = "none";
      back.classList.add("on");
      box.animate([{ transform: startT, borderRadius: "40px", opacity: .85 }, { transform: "none", borderRadius: "18px", opacity: 1 }],
        { duration: 1400, easing: "cubic-bezier(.22,.7,.2,1)" });
    } else {
      requestAnimationFrame(function () { back.classList.add("on"); });
    }
    var go = back.querySelector(".jbp-go"); go.focus();
    var closing = false;
    function close() {
      if (closing) return; closing = true;
      html.style.overflow = oldOverflow; document.body.style.paddingRight = oldPad;
      hidden.forEach(function (el) { el.inert = false; el.removeAttribute("aria-hidden"); });
      var endT = fromCard();
      if (endT) box.animate([{ transform: "none", opacity: 1 }, { transform: endT, opacity: .6 }], { duration: 800, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" });
      back.classList.remove("on");
      document.removeEventListener("keydown", onKey, true);
      setTimeout(function () { back.remove(); if (prev && prev.focus && prev !== document.body) prev.focus(); }, 820);
    }
    function onKey(e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.stopImmediatePropagation(); stopAuto(); e.preventDefault(); goTo(cur + (e.key === "ArrowRight" ? 1 : -1)); return; }
      if (e.key !== "Tab" && e.key !== "Enter" && e.key !== " ") e.stopImmediatePropagation(); // page shortcuts stay off while open
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") { // keep focus inside the pop-up
        var f = Array.prototype.filter.call(back.querySelectorAll("button,a"), function (el) { return !el.hidden && !el.closest("[inert]"); }); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    back.addEventListener("click", function (e) {
      if (e.target !== back) return;
      // tapping or clicking outside does nothing: they must close it (X, Maybe later, Esc) or pick an option
      if (box.animate && !reduce) box.animate([{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(-4px)" }, { transform: "translateX(0)" }], { duration: 320 });
    });
    // keep swipes inside the pop-up from reaching the page (the page has its own swipe-back gesture)
    ["touchstart", "touchend"].forEach(function (t) { back.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
    back.addEventListener("touchmove", function (e) { if (!box.contains(e.target)) e.preventDefault(); }, { passive: false });
    back.querySelector(".jbp-x").addEventListener("click", close);
    Array.prototype.forEach.call(back.querySelectorAll(".jbp-later"), function (b) { b.addEventListener("click", close); });
    // swipe between notices
    var track = back.querySelector(".jbp-track"), slides = back.querySelectorAll(".jbp-slide"), dots = back.querySelectorAll(".jbp-dots button");
    var hint = back.querySelector(".jbp-swipe"), cur = 0;
    function goTo(i) { i = Math.max(0, Math.min(slides.length - 1, i)); track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? "auto" : "smooth" }); }
    function paint() {
      var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (i === cur) return; cur = i;
      Array.prototype.forEach.call(dots, function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); });
      hint.textContent = (i + 1) + " of " + slides.length;
      Array.prototype.forEach.call(slides, function (s, k) { s.inert = k !== i; });
    }
    Array.prototype.forEach.call(slides, function (s, k) { s.inert = k !== 0; });
    window.addEventListener("resize", function () { track.scrollLeft = cur * track.clientWidth; });
    // tap the left or right half of the pop-up to go back or forward (buttons and links keep working)
    var auto = null;
    function tick() { if (!closing) goTo((cur + 1) % slides.length); else clearInterval(auto); }
    function stopAuto() { if (reduce) return; clearInterval(auto); auto = setInterval(tick, 3000); } // a tap restarts the 3 second countdown, rotation keeps going
    // phone and iPad: swipe left for the next notice, right for the one before
    var sx = null, sy = 0, swiped = 0;
    track.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    track.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        swiped = Date.now(); stopAuto();
        goTo((dx < 0 ? cur + 1 : cur - 1 + slides.length) % slides.length);
      }
    }, { passive: true });
    track.addEventListener("click", function (e) {
      if (e.target.closest("a,button") || Date.now() - swiped < 400) return;
      stopAuto();
      var r = track.getBoundingClientRect();
      goTo(((e.clientX - r.left) < r.width / 2 ? cur - 1 + slides.length : cur + 1) % slides.length);
    });
    // change slide every 3 seconds, looping
    if (!reduce) auto = setInterval(tick, 3000);
    back.addEventListener("pointerdown", stopAuto, true);
    back.addEventListener("keydown", stopAuto, true);
    track.addEventListener("scroll", function () { requestAnimationFrame(paint); }, { passive: true });
    Array.prototype.forEach.call(dots, function (d, k) { d.addEventListener("click", function () { goTo(k); }); });
    back.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") goTo(cur + 1); else if (e.key === "ArrowLeft") goTo(cur - 1); });
    document.addEventListener("keydown", onKey, true);
  }
  // wait for the homepage intro to finish, then open 2 seconds later
  function introDone() { var i = document.getElementById("intro"); return !i || !i.isConnected || i.classList.contains("gone"); }
  (function wait() { if (introDone()) setTimeout(open, 2000); else setTimeout(wait, 150); })();
})();
