/* JB Coupon Booklet pop-up: shows once per visitor, a few seconds after the page loads. */
(function () {
  var KEY = "sp_jb_popup_seen_v1";
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}
  if (/waitlist\.html|contact\.html|apply\.html/.test(location.pathname)) return;

  var css = [
    ".jbp-back{position:fixed;inset:0;z-index:9999;background:rgba(10,6,4,.62);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .25s}",
    ".jbp-back.on{opacity:1}",
    ".jbp{position:relative;width:min(760px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:18px;color:#fff3df;font-family:Inter,Arial,sans-serif;",
    "background:linear-gradient(90deg,#a81016 0%,#a81016 36%,#0a5c34 64%,#0a5c34 100%);box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(12px);transition:transform .25s}",
    ".jbp-back.on .jbp{transform:none}",
    ".jbp img{display:block;width:100%;aspect-ratio:2/1;object-fit:cover;object-position:50% 42%}",
    ".jbp-body{padding:26px 32px 30px;text-align:center}",
    ".jbp-eye{margin:0 0 10px;font-size:14px;font-weight:600;letter-spacing:.2em;color:#ffd36b}",
    ".jbp h2{margin:0;font-family:'Archivo Black','Arial Black',Arial,sans-serif;font-weight:400;font-size:clamp(38px,9vw,68px);line-height:1;color:#fff3df}",
    ".jbp-sub{margin:12px auto 22px;max-width:560px;font-size:clamp(16px,2.2vw,19px);line-height:1.45;color:#fff3df}",
    ".jbp-go{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 34px;border-radius:999px;background:#ffd36b;color:#3b1408;font-weight:700;font-size:18px;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.25)}",
    ".jbp-go:hover{background:#ffe08f;color:#3b1408}",
    ".jbp-later{display:block;margin:12px auto 0;background:none;border:0;color:#ffe7c4;font:500 14px Inter,Arial,sans-serif;cursor:pointer;text-decoration:underline;padding:8px}",
    ".jbp-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:22px;line-height:40px;cursor:pointer}",
    ".jbp-x:focus-visible,.jbp-go:focus-visible,.jbp-later:focus-visible{outline:3px solid #fff;outline-offset:2px}",
    "@media (prefers-reduced-motion:reduce){.jbp-back,.jbp{transition:none}}"
  ].join("");

  function open() {
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
    var fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = "https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"; document.head.appendChild(fl);
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var back = document.createElement("div"); back.className = "jbp-back";
    back.innerHTML =
      '<div class="jbp" role="dialog" aria-modal="true" aria-labelledby="jbp-t">' +
      '<button class="jbp-x" type="button" aria-label="Close">&times;</button>' +
      '<img src="assets/img/jb-coupon-booklet.jpg" alt="The Johor Bahru Coupon Booklet with food and cafe coupons">' +
      '<div class="jbp-body">' +
      '<p class="jbp-eye">CHINESE NEW YEAR · HARI RAYA 2027</p>' +
      '<h2 id="jbp-t">Save big in JB</h2>' +
      '<p class="jbp-sub">Our Johor Bahru Coupon Booklet is coming. Food, cafe and spa deals near JB customs. Join the waitlist to hear first.</p>' +
      '<a class="jbp-go" href="waitlist.html">Join the waitlist</a>' +
      '<button class="jbp-later" type="button">Maybe later</button>' +
      '</div></div>';
    document.body.appendChild(back);
    var prev = document.activeElement;
    requestAnimationFrame(function () { back.classList.add("on"); });
    var go = back.querySelector(".jbp-go"); go.focus();
    function close() {
      back.classList.remove("on");
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { back.remove(); if (prev && prev.focus) prev.focus(); }, 260);
    }
    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key === "Tab") { // keep focus inside the pop-up
        var f = back.querySelectorAll("button,a"); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    back.addEventListener("click", function (e) { if (e.target === back) close(); });
    back.querySelector(".jbp-x").addEventListener("click", close);
    back.querySelector(".jbp-later").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
  }
  setTimeout(open, 5000);
})();
