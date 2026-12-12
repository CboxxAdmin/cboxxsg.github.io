/* JB Coupon Booklet pop-up: shows on every page load (refresh included), 2 seconds after the page is ready. */
(function () {
  if (/waitlist\.html|contact\.html|apply\.html/.test(location.pathname)) return;

  var css = [
    ".jbp-back{position:fixed;inset:0;z-index:9999;background:rgba(10,6,4,.62);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .8s}",
    ".jbp-back.on{opacity:1}",
    ".jbp{position:relative;width:min(760px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;border-radius:18px;color:#fff3df;font-family:Inter,Arial,sans-serif;",
    "background:linear-gradient(90deg,#a81016 0%,#a81016 36%,#0a5c34 64%,#0a5c34 100%);box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(40px) scale(.92);transition:transform .9s cubic-bezier(.22,.7,.2,1)}",
    ".jbp-back.on .jbp{transform:none}",
    ".jbp img{display:block;width:100%;aspect-ratio:2/1;max-height:38vh;max-height:38dvh;object-fit:cover;object-position:50% 42%}",
    ".jbp-body{padding:26px 32px 30px;text-align:center}",
    ".jbp-eye{margin:0 0 10px;font-size:14px;font-weight:600;letter-spacing:.2em;color:#ffd36b}",
    ".jbp h2{margin:0;font-family:'Archivo Black','Arial Black',Arial,sans-serif;font-weight:400;font-size:clamp(26px,5.2vw,44px);line-height:1.08;text-wrap:balance;max-width:640px;margin-inline:auto!important;color:#fff3df}",
    ".jbp-hi{font-family:'Archivo Black','Arial Black',Arial,sans-serif;font-weight:400;color:#ffd36b;letter-spacing:.02em;white-space:nowrap}",
    ".jbp-sub{margin:12px auto 22px;max-width:560px;font-size:clamp(16px,2.2vw,19px);line-height:1.45;color:#fff3df}",
    ".jbp-go{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 34px;border-radius:999px;background:#ffd36b;color:#3b1408;font-weight:700;font-size:18px;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.25)}",
    ".jbp-go:hover{background:#ffe08f;color:#3b1408}",
    ".jbp-later{display:block;margin:12px auto 0;background:none;border:0;color:#ffe7c4;font:500 14px Inter,Arial,sans-serif;cursor:pointer;text-decoration:underline;padding:8px}",
    ".jbp-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:22px;line-height:40px;cursor:pointer}",
    ".jbp-x:focus-visible,.jbp-go:focus-visible,.jbp-later:focus-visible{outline:3px solid #fff;outline-offset:2px}",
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
      '<img src="assets/img/jb-coupon-booklet.jpg" alt="The Johor Bahru Coupon Booklet with food and cafe coupons">' +
      '<div class="jbp-body">' +
      '<p class="jbp-eye">CHINESE NEW YEAR · HARI RAYA 2027</p>' +
      '<h2 id="jbp-t">' + V[0] + '</h2>' +
      '<p class="jbp-sub">' + V[1] + '</p>' +
      '<a class="jbp-go" href="waitlist.html">Join the waitlist</a>' +
      '<button class="jbp-later" type="button">Maybe later</button>' +
      '</div></div>';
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
      if (e.key !== "Tab" && e.key !== "Enter" && e.key !== " ") e.stopImmediatePropagation(); // page shortcuts stay off while open
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") { // keep focus inside the pop-up
        var f = back.querySelectorAll("button,a"); var first = f[0], last = f[f.length - 1];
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
    back.querySelector(".jbp-later").addEventListener("click", close);
    document.addEventListener("keydown", onKey, true);
  }
  // wait for the homepage intro to finish, then open 2 seconds later
  function introDone() { var i = document.getElementById("intro"); return !i || !i.isConnected || i.classList.contains("gone"); }
  (function wait() { if (introDone()) setTimeout(open, 2000); else setTimeout(wait, 150); })();
})();
