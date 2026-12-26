/* Seaport site music: Force1 by Ishikura Toya and Elee Tia Vivi (used with permission).
   Keeps a small player on every page once the song has started this visit, and carries
   on from the same point when the visitor moves to another page. */
(function () {
  var SRC = "assets/audio/force1.mp3?v=2";
  function g(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function s(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function d(k) { try { sessionStorage.removeItem(k); } catch (e) {} }

  var home = document.getElementById("pdAudio");
  var a = home || new Audio();
  if (!home) { a.preload = "none"; a.src = SRC; }
  var phone = matchMedia("(max-width:720px)").matches;
  var vol = parseFloat(g("musicVol")); if (!isNaN(vol)) a.volume = vol;

  // the homepage on phones already has its own mini player above the bottom bar
  var pill = null, btn = null;
  if (!(home && phone)) {
    var css = document.createElement("style");
    css.textContent =
      ".sm-pill{position:fixed;left:max(20px,env(safe-area-inset-left,0px));bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:65;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;border-radius:999px;background:rgba(17,17,17,.9);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;font:600 13px/1.15 'Helvetica Neue',Helvetica,Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.22);opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .35s ease,transform .35s ease}" +
      ".sm-pill.show{opacity:1;transform:none;pointer-events:auto}" +
      ".sm-t{display:flex;flex-direction:column}.sm-t small{font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;opacity:.6}.sm-t b{font-size:13px;font-weight:700;white-space:nowrap}" +
      ".sm-btn{position:relative;flex:none;width:34px;height:34px;border:0;border-radius:50%;background:#fff;cursor:pointer}" +
      ".sm-btn::before{content:'';position:absolute;left:54%;top:50%;transform:translate(-50%,-50%);border-style:solid;border-width:7px 0 7px 11px;border-color:transparent transparent transparent #111}" +
      ".sm-pill.on .sm-btn{background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1.5px #fff}" +
      ".sm-pill.on .sm-btn::before{left:50%;border:0;width:10px;height:10px;background:#fff;border-radius:1px}" +
      ".sm-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}" +
      "@media (max-width:720px){.sm-pill.bar{bottom:calc(80px + env(safe-area-inset-bottom,0px));left:12px}.sm-pill{padding:5px 5px 5px 12px;gap:8px}.sm-t small{font-size:9px}.sm-t b{font-size:12px}.sm-btn{width:28px;height:28px}.sm-btn::before{border-width:6px 0 6px 9px}.sm-pill.on .sm-btn::before{width:8px;height:8px}}" +
      "@media (prefers-reduced-motion:reduce){.sm-pill{transition:none}}";
    document.head.appendChild(css);
    pill = document.createElement("div");
    pill.className = "sm-pill" + (document.querySelector(".m-bar") ? " bar" : "");
    pill.setAttribute("role", "region"); pill.setAttribute("aria-label", "Music player");
    pill.innerHTML = '<span class="sm-t"><small>Music playing by</small><b>Ishikura Toya · Force1</b></span><button type="button" class="sm-btn" aria-pressed="false" aria-label="Play Force1"></button>';
    document.body.appendChild(pill);
    btn = pill.querySelector(".sm-btn");
    btn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); a.paused ? play() : stop(); });
  }

  var cardInView = false;
  function upd() {
    if (!pill) return;
    var on = !a.paused;
    pill.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on); btn.setAttribute("aria-label", (on ? "Stop" : "Play") + " Force1");
    var started = g("musicStarted") === "1";
    pill.classList.toggle("show", started && !cardInView);
  }
  function play() {
    d("musicStopped");
    return a.play().catch(function () {});
  }
  function stop() {
    a.pause(); try { a.currentTime = 0; } catch (e) {}
    s("musicStopped", "1"); d("musicPlaying"); s("musicTime", "0"); upd();
  }

  a.addEventListener("play", function () { s("musicStarted", "1"); s("musicPlaying", "1"); d("musicStopped"); upd(); });
  a.addEventListener("pause", upd);
  a.addEventListener("ended", function () { d("musicPlaying"); s("musicTime", "0"); upd(); });
  a.addEventListener("volumechange", function () { s("musicVol", String(a.volume)); });
  setInterval(function () { if (!a.paused) s("musicTime", String(a.currentTime || 0)); }, 1000);
  addEventListener("pagehide", function () { if (!a.paused) { s("musicPlaying", "1"); s("musicTime", String(a.currentTime || 0)); } });

  // homepage, computer: hide the small player while the music card itself is on screen
  var card = document.querySelector(".pd-qi");
  if (home && card && "IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { cardInView = en[0].isIntersecting; upd(); }, { threshold: .2 }).observe(card);
  }

  // carry on from the same point after moving to another page (or a refresh)
  if (g("musicPlaying") === "1" && !g("musicStopped")) {
    var t = parseFloat(g("musicTime")) || 0;
    var seekTo = function () { try { a.currentTime = t; } catch (e) {} };
    if (a.readyState >= 1) seekTo(); else a.addEventListener("loadedmetadata", seekTo, { once: true });
    a.preload = "auto";
    a.play().catch(function () {
      // the browser wants a click or tap first: resume on the visitor's first one
      var first = function (e) {
        if (e.target.closest && (e.target.closest(".sm-pill") || e.target.closest(".pd-player") || e.target.closest("#mMusic"))) return;
        document.removeEventListener("pointerdown", first, true); document.removeEventListener("keydown", first, true);
        if (a.paused && !g("musicStopped")) a.play().catch(function () {});
      };
      document.addEventListener("pointerdown", first, true); document.addEventListener("keydown", first, true);
    });
  }
  upd();
})();
