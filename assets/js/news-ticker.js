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
    ".tk{position:relative;z-index:50;display:flex;align-items:center;overflow:hidden;background:linear-gradient(90deg,#a81016,#7a0c10 45%,#0a5c34);color:#fff3df;font:600 13.5px/1 Inter,Arial,sans-serif;border-bottom:1px solid rgba(255,211,107,.35);height:0;transition:height .6s cubic-bezier(.2,.8,.2,1)}",
    ".tk.tk-on{height:48px}",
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
    "@media (prefers-reduced-motion:reduce){.tk-run{animation:none}.tk-view{overflow-x:auto}.tk{transition:none}}"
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
    host.insertBefore(bar, host.firstChild);
    if (scrolled) {
      bar.style.transition = "none"; bar.classList.add("tk-on");
      if (anchor) { var moved = anchor.getBoundingClientRect().top - before; if (Math.abs(moved) > 1) window.scrollBy(0, moved); }
    }
    else requestAnimationFrame(function () { requestAnimationFrame(function () { bar.classList.add("tk-on"); }); });
    bar.addEventListener("touchstart", function () { bar.classList.add("is-held"); }, { passive: true });
    bar.addEventListener("touchend", function () { setTimeout(function () { bar.classList.remove("is-held"); }, 1500); }, { passive: true });
    bar.querySelector(".tk-x").addEventListener("click", function () {
      bar.classList.remove("tk-on");
      setTimeout(function () { bar.remove(); }, 600);
      try { sessionStorage.setItem("tkClosed", "1"); } catch (e) {}
    });
  }

  function start() { setTimeout(build, 4000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
