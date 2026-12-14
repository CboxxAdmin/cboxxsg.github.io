/* JB Coupon Booklet pop-up: shows on every page load (refresh included), 2 seconds after the page is ready. */
(function () {
  if (/waitlist\.html|contact\.html|apply\.html/.test(location.pathname)) return;

  var css = [
    ".jbp-back{position:fixed;inset:0;z-index:9999;background:rgba(10,6,4,.62);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .8s}",
    ".jbp-back.on{opacity:1}",
    ".jbp{position:relative;width:min(760px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;border-radius:18px;color:#fff3df;font-family:Inter,Arial,sans-serif;",
    "background:#a81016;box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(40px) scale(.92);transition:transform .9s cubic-bezier(.22,.7,.2,1)}",
    ".jbp-back.on .jbp{transform:none}",
    ".jbp-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.jbp-track::-webkit-scrollbar{display:none}",
    ".jbp-slide{flex:0 0 100%;min-width:0;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column}",
    ".jbp-s1{background:linear-gradient(90deg,#a81016 0%,#a81016 36%,#0a5c34 64%,#0a5c34 100%)}",
    ".jbp-s2{background:#15110f}",
    ".jbp-s1 .jbp-body,.jbp-s2 .jbp-body{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center}",
    ".jbp-p1{display:flex;align-items:center;justify-content:center;gap:clamp(14px,3vw,28px);width:100%;aspect-ratio:2/1;max-height:38vh;max-height:38dvh;background:radial-gradient(120% 90% at 50% 100%,#F0142A 0%,#8a0a17 45%,#15110f 80%)}",
    ".jbp-p1 img{width:clamp(70px,14vw,120px);height:auto;aspect-ratio:auto;max-height:none}",
    ".jbp-p1 span{font-family:'Archivo Black','Arial Black',Arial,sans-serif;font-size:clamp(24px,5vw,44px);color:#fff;line-height:1}",
    ".jbp-p1 i{font-style:normal;font-size:clamp(20px,4vw,34px);color:#ffb3bb}",
    ".jbp-s2 .jbp-eye{color:#ff8a96}.jbp-s2 .jbp-go{background:#F0142A;color:#fff}.jbp-s2 .jbp-go:hover{background:#ff3347;color:#fff}",
    ".jbp-nav{display:flex;align-items:center;justify-content:center;gap:14px;padding:0 0 16px;position:absolute;left:0;right:0;bottom:0;pointer-events:none}",
    ".jbp-dots{display:flex;gap:8px;pointer-events:auto}.jbp-dots button{width:9px;height:9px;padding:0;border-radius:50%;border:0;background:rgba(255,243,223,.4);cursor:pointer}.jbp-dots button[aria-current=true]{background:#fff3df;width:24px;border-radius:5px}",
    ".jbp-arr{position:absolute;top:50%;width:40px;height:40px;margin-top:-20px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:20px;line-height:40px;cursor:pointer;z-index:2}.jbp-arr[hidden]{display:none}",
    ".jbp-prev{left:10px}.jbp-next{right:10px}",
    ".jbp-swipe{position:absolute;top:12px;left:12px;padding:6px 12px;border-radius:999px;background:rgba(0,0,0,.5);font-size:12.5px;font-weight:600;letter-spacing:.04em;color:#fff;z-index:2;pointer-events:none;transition:opacity .4s}",
    ".jbp-s1 > img{display:block;width:100%;aspect-ratio:2/1;max-height:38vh;max-height:38dvh;object-fit:cover;object-position:50% 42%}",
    ".jbp-body{padding:26px 32px 46px;text-align:center}",
    ".jbp-eye{margin:0 0 10px;font-size:14px;font-weight:600;letter-spacing:.2em;color:#ffd36b}",
    ".jbp h2{margin:0;font-family:'Archivo Black','Arial Black',Arial,sans-serif;font-weight:400;font-size:clamp(26px,5.2vw,44px);line-height:1.08;text-wrap:balance;max-width:640px;margin-inline:auto!important;color:#fff3df}",
    ".jbp-hi{font-family:'Archivo Black','Arial Black',Arial,sans-serif;font-weight:400;color:#ffd36b;letter-spacing:.02em;white-space:nowrap}",
    ".jbp-sub{margin:12px auto 22px;max-width:560px;font-size:clamp(16px,2.2vw,19px);line-height:1.45;color:#fff3df}",
    ".jbp-go{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 34px;border-radius:999px;background:#ffd36b;color:#3b1408;font-weight:700;font-size:18px;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.25)}",
    ".jbp-go:hover{background:#ffe08f;color:#3b1408}",
    ".jbp-later{display:block;margin:12px auto 0;background:none;border:0;color:#ffe7c4;font:500 14px Inter,Arial,sans-serif;cursor:pointer;text-decoration:underline;padding:8px}",
    ".jbp-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:22px;line-height:40px;cursor:pointer}",
    ".jbp-x:focus-visible,.jbp-go:focus-visible,.jbp-later:focus-visible,.jbp-arr:focus-visible,.jbp-dots button:focus-visible{outline:3px solid #fff;outline-offset:2px}",
    "@media (max-width:560px){.jbp-arr{display:none!important}.jbp-p1{flex-direction:column;gap:10px}.jbp-p1 img{width:64px}.jbp-p1 span{font-size:26px}.jbp-p1 i{font-size:20px}}",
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
      '<span class="jbp-swipe" aria-hidden="true">1 of 2 \u00b7 swipe \u2192</span>' +
      '<button class="jbp-arr jbp-prev" type="button" aria-label="Previous notice" hidden>&#8249;</button>' +
      '<button class="jbp-arr jbp-next" type="button" aria-label="Next notice">&#8250;</button>' +
      '<div class="jbp-track">' +
      '<section class="jbp-slide jbp-s1" aria-roledescription="slide" aria-label="1 of 2">' +
      '<img src="assets/img/jb-coupon-booklet.jpg" alt="The Johor Bahru Coupon Booklet with food and cafe coupons">' +
      '<div class="jbp-body">' +
      '<p class="jbp-eye">CHINESE NEW YEAR · HARI RAYA 2027</p>' +
      '<h2 id="jbp-t">' + V[0] + '</h2>' +
      '<p class="jbp-sub">' + V[1] + '</p>' +
      '<a class="jbp-go" href="waitlist.html">Join the waitlist</a>' +
      '<button class="jbp-later" type="button">Maybe later</button>' +
      '</div></section>' +
      '<section class="jbp-slide jbp-s2" aria-roledescription="slide" aria-label="2 of 2">' +
      '<div class="jbp-p1"><img src="assets/img/pledge1-white.png" alt="Pledge 1% logo"><span>Seaport <i>\u00d7</i> Pledge 1%</span></div>' +
      '<div class="jbp-body">' +
      '<p class="jbp-eye">ANNOUNCEMENT</p>' +
      '<h2>Seaport has joined Pledge 1%</h2>' +
      '<p class="jbp-sub">We pledge 1% of our product: each year we run marketing and coupon campaigns for selected Singapore nonprofits and social enterprises.</p>' +
      '<a class="jbp-go" href="why.html#giving">Learn more</a>' +
      '<button class="jbp-later" type="button">Maybe later</button>' +
      '</div></section>' +
      '</div>' +
      '<div class="jbp-nav"><div class="jbp-dots"><button type="button" aria-label="Show notice 1" aria-current="true"></button><button type="button" aria-label="Show notice 2"></button></div></div>' +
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
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.stopImmediatePropagation(); e.preventDefault(); goTo(cur + (e.key === "ArrowRight" ? 1 : -1)); return; }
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
    back.addEventListener("touchmove", function (e) { if (!box.contains(e.target)) e.preventDefault(); }, { passive: false });
    back.querySelector(".jbp-x").addEventListener("click", close);
    Array.prototype.forEach.call(back.querySelectorAll(".jbp-later"), function (b) { b.addEventListener("click", close); });
    // swipe between notices
    var track = back.querySelector(".jbp-track"), slides = back.querySelectorAll(".jbp-slide"), dots = back.querySelectorAll(".jbp-dots button");
    var prevB = back.querySelector(".jbp-prev"), nextB = back.querySelector(".jbp-next"), hint = back.querySelector(".jbp-swipe"), cur = 0;
    function goTo(i) { i = Math.max(0, Math.min(slides.length - 1, i)); track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? "auto" : "smooth" }); }
    function paint() {
      var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (i === cur) return; cur = i;
      Array.prototype.forEach.call(dots, function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); });
      prevB.hidden = i === 0; nextB.hidden = i === slides.length - 1;
      hint.textContent = (i + 1) + " of " + slides.length + (i === 0 ? " \u00b7 swipe \u2192" : " \u00b7 \u2190 swipe");
      Array.prototype.forEach.call(slides, function (s, k) { s.inert = k !== i; });
    }
    Array.prototype.forEach.call(slides, function (s, k) { s.inert = k !== 0; });
    track.addEventListener("scroll", function () { requestAnimationFrame(paint); }, { passive: true });
    prevB.addEventListener("click", function () { goTo(cur - 1); });
    nextB.addEventListener("click", function () { goTo(cur + 1); });
    Array.prototype.forEach.call(dots, function (d, k) { d.addEventListener("click", function () { goTo(k); }); });
    back.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") goTo(cur + 1); else if (e.key === "ArrowLeft") goTo(cur - 1); });
    document.addEventListener("keydown", onKey, true);
  }
  // wait for the homepage intro to finish, then open 2 seconds later
  function introDone() { var i = document.getElementById("intro"); return !i || !i.isConnected || i.classList.contains("gone"); }
  (function wait() { if (introDone()) setTimeout(open, 2000); else setTimeout(wait, 150); })();
})();
