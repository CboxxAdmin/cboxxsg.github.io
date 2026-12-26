/* Phone-only news ticker: a thin moving banner at the top of the page, shown 4 seconds after the page opens.
   Replaces the pop-up on phones (max-width 720px). Edit ITEMS to change the announcements. */
(function () {
  if (!window.matchMedia || !matchMedia("(max-width: 720px)").matches) return;
  try { if (sessionStorage.getItem("tkClosed")) return; } catch (e) {}

  var ITEMS = [
    ["NEW", "CNY &amp; Hari Raya JB coupon booklet", "Join the waitlist", "waitlist.html"],
    ["NEWS", "Seaport has joined Pledge 1%", "Read more", "why.html#giving"],
    ["FOLLOW", "New deals and JB finds on our socials", "Instagram", "https://www.instagram.com/getseaport/"],
    ["FOLLOW", "Watch Seaport on TikTok", "@getseaport", "https://www.tiktok.com/@getseaport"]
  ];

  var css = [
    ".tk-sp{height:0;transition:height .6s cubic-bezier(.2,.8,.2,1)}",
    ".tk-sp.tk-on{height:48px}",
    ".tk{position:fixed;left:0;right:0;top:0;z-index:60;display:flex;align-items:center;height:calc(48px + env(safe-area-inset-top,0px));padding-top:env(safe-area-inset-top,0px);box-sizing:border-box;overflow:hidden;background:linear-gradient(90deg,#a81016,#7a0c10 45%,#0a5c34);color:#fff3df;font:600 13.5px/1 Inter,Arial,sans-serif;border-bottom:1px solid rgba(255,211,107,.35);transform:translateY(-100%);transition:transform .6s cubic-bezier(.2,.8,.2,1)}",
    ".tk.tk-on{transform:none}",
    "html.tk-up .head{top:48px!important;transition:top .6s cubic-bezier(.2,.8,.2,1)}",
    ".tk-view{flex:1;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent);mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent)}",
    ".tk-run{display:flex;width:max-content;animation:tkMove 26s linear infinite}",
    ".tk:focus-within .tk-run,.tk.is-held .tk-run{animation-play-state:paused}",
    ".tk-set{display:flex;align-items:center}",
    ".tk-i{display:inline-flex;align-items:center;gap:8px;padding:14px 0;color:inherit;text-decoration:none;white-space:nowrap}",
    ".tk-i b{color:#ffd36b}",
    ".tk-tag{padding:4px 7px;border-radius:4px;background:#ffd36b;color:#2a120c;font-size:10.5px;letter-spacing:.08em}",
    ".tk-dot{font-style:normal;color:#ffd36b;opacity:.7;padding:0 18px}",
    ".tk-x{flex:none;width:44px;height:44px;border:0;background:transparent;color:inherit;font-size:22px;line-height:1}",
    "@keyframes tkMove{from{transform:translateX(0)}to{transform:translateX(-50%)}}",
    "@media (prefers-reduced-motion:reduce){.tk-run{animation:none}.tk-view{overflow-x:auto}.tk,.tk-sp{transition:none}}"
  ].join("\n");

  function build() {
    var st = document.createElement("style"); st.id = "tk-css"; st.textContent = css; document.head.appendChild(st);
    var one = ITEMS.map(function (m) {
      var ext = /^https?:/.test(m[3]) ? ' target="_blank" rel="noopener"' : "";
      return '<a class="tk-i" href="' + m[3] + '"' + ext + '><span class="tk-tag">' + m[0] + "</span>" + m[1] + " <b>" + m[2] + ' →</b></a><i class="tk-dot" aria-hidden="true">✦</i>';
    }).join("");
    var bar = document.createElement("div");
    bar.className = "tk"; bar.id = "annBar"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Announcements");
    bar.innerHTML = '<div class="tk-view"><div class="tk-run"><div class="tk-set">' + one + '</div><div class="tk-set" aria-hidden="true">' + one.replace(/<a /g, '<a tabindex="-1" ') + '</div></div></div>' +
      '<button class="tk-x" type="button" aria-label="Close announcements">×</button>';
    var host = document.getElementById("main") || document.body;
    // if the visitor has already scrolled, add the bar without moving what they are reading
    var scrolled = window.scrollY > 4, anchor = null, before = 0;
    if (scrolled) { anchor = document.elementFromPoint(innerWidth / 2, innerHeight / 2); if (anchor) before = anchor.getBoundingClientRect().top; }
    // a spacer in the page keeps the top of the page clear; the bar itself stays fixed at the top while scrolling
    var sp = document.createElement("div"); sp.className = "tk-sp"; sp.setAttribute("aria-hidden", "true");
    host.insertBefore(sp, host.firstChild);
    document.body.appendChild(bar);
    function on() { sp.classList.add("tk-on"); bar.classList.add("tk-on"); document.documentElement.classList.add("tk-up"); }
    if (scrolled) {
      sp.style.transition = "none"; on();
      if (anchor) { var moved = anchor.getBoundingClientRect().top - before; if (Math.abs(moved) > 1) window.scrollBy(0, moved); }
    }
    else requestAnimationFrame(function () { requestAnimationFrame(on); });
    bar.addEventListener("touchstart", function () { bar.classList.add("is-held"); }, { passive: true });
    bar.addEventListener("touchend", function () { setTimeout(function () { bar.classList.remove("is-held"); }, 1500); }, { passive: true });
    bar.querySelector(".tk-x").addEventListener("click", function () {
      bar.classList.remove("tk-on"); sp.classList.remove("tk-on"); document.documentElement.classList.remove("tk-up");
      setTimeout(function () { bar.remove(); sp.remove(); }, 600);
      try { sessionStorage.setItem("tkClosed", "1"); } catch (e) {}
    });
  }

  function start() { setTimeout(build, 4000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
