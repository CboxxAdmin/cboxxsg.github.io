/* Seaport newsletter comments. No log in. Name and email are optional.
   Use: <section class="nl-comments" data-issue="2027-01-05-short-name" data-kind="issue"></section> (data-kind: issue or guide)
   Admin replies: assets/data/admin-replies.json, by issue. commentTime is the comment's Time in the Google Sheet, in UTC.
   The Admin badge only ever comes from that file, so visitors cannot fake it. */
(function () {
  var API = "https://script.google.com/macros/s/AKfycbwby--RUD9UErUF69p17eFZZerUIi5Z7BbiFtCUMhGuGGHsKQqJp4kPdn2iqv3ppAPJ/exec";

  var REPLIES = "assets/data/admin-replies.json";

  var css = ".nlc{max-width:100%;margin:56px 0 0;font-family:'Lato',Inter,system-ui,sans-serif;color:#141416}" +
    ".nlc h2{font-family:var(--serif,Georgia,serif);font-weight:400;font-size:28px;margin:0 0 6px}" +
    ".nlc .nlc-sub{color:#5f6168;margin:0 0 20px;font-size:15px}" +
    ".nlc form{display:grid;gap:14px;padding:20px;border:1px solid #e4e2dd;border-radius:14px;background:#fff}" +
    ".nlc label{display:grid;gap:6px;font-weight:700;font-size:14px}" +
    ".nlc label span{font-weight:400;color:#5f6168}" +
    ".nlc textarea,.nlc input{font:inherit;font-size:16px;padding:11px 12px;border:1.5px solid #d6d3cc;border-radius:10px;background:#fff;color:#141416;width:100%;box-sizing:border-box}" +
    ".nlc textarea{min-height:120px;resize:vertical}" +
    ".nlc textarea:focus,.nlc input:focus{outline:none;border-color:#141416}" +
    ".nlc .nlc-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}" +
    "@media (max-width:560px){.nlc .nlc-row{grid-template-columns:1fr}}" +
    ".nlc .nlc-note{font-size:13px;color:#5f6168;margin:0}" +
    ".nlc button{justify-self:start;font:inherit;font-weight:700;font-size:15px;padding:12px 22px;border:0;border-radius:999px;background:#141416;color:#fff;cursor:pointer}" +
    ".nlc button:hover{background:#F0142A}.nlc button:disabled{opacity:.5;cursor:default}" +
    ".nlc .nlc-msg{font-size:14px;margin:0;min-height:1em}.nlc .nlc-msg.ok{color:#0a7a3e}.nlc .nlc-msg.err{color:#c0101f}" +
    ".nlc .nlc-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}" +
    ".nlc ol{list-style:none;padding:0;margin:0;display:grid;gap:14px}" +
    ".nlc .nlc-wt{font-size:17px;font-weight:700;margin:32px 0 12px}" +
    ".nlc li{padding:16px 18px;border-radius:12px;background:#f6f5f2}" +
    ".nlc li b{font-size:14px}.nlc li time{font-size:13px;color:#5f6168;margin-left:8px}" +
    ".nlc li p{margin:6px 0 0;white-space:pre-wrap;line-height:1.55}" +
    ".nlc .nlc-reply{margin:14px 0 0;padding:14px 16px;border-radius:10px;background:#fff}" +
    ".nlc .nlc-badge{display:inline-block;background:#D2231C;color:#fff;font-size:12.5px;font-weight:700;line-height:1;padding:5px 9px;border-radius:999px}" +
    ".nlc .nlc-empty{color:#5f6168;font-size:15px}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function when(iso) { try { return new Date(iso).toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return ""; } }

  function secs(iso) { return Math.floor(new Date(iso).getTime() / 1000); }

  function mount(box) {
    var issue = box.getAttribute("data-issue") || "";
    var uid = "nlc-" + issue, kind = box.getAttribute("data-kind") || "issue";
    box.classList.add("nlc");
    box.innerHTML =
      '<h2>Comments</h2><p class="nlc-sub">Tell us what you think of this ' + kind + '. No log in needed, and you can stay anonymous. Only your name and comment are shown.</p>' +
      '<ol aria-label="Comments"></ol><h3 class="nlc-wt">Write a comment</h3><form novalidate>' +
      '<label for="' + uid + '-c">Your comment<textarea id="' + uid + '-c" name="comment" maxlength="1500" required></textarea></label>' +
      '<div class="nlc-row">' +
      '<label for="' + uid + '-n">Name <span>(optional, leave empty to post as Anonymous)</span><input id="' + uid + '-n" name="name" maxlength="40" autocomplete="nickname"></label>' +
      '<label for="' + uid + '-e">Email <span>(optional, never shown)</span><input id="' + uid + '-e" name="email" type="email" maxlength="120" autocomplete="email"></label>' +
      '</div>' +
      '<label class="nlc-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>' +
      '<p class="nlc-note">Only Seaport sees your email, and we use it only to reply to you.</p>' +
      '<button type="submit">Send comment</button><p class="nlc-msg" role="status" aria-live="polite"></p>' +
      '</form>';

    var form = box.querySelector("form"), msg = box.querySelector(".nlc-msg"), btn = box.querySelector("button"), list = box.querySelector("ol");

    function load() {
      Promise.all([
        fetch(API + "?issue=" + encodeURIComponent(issue)).then(function (r) { return r.json(); }),
        fetch(REPLIES, { cache: "no-cache" }).then(function (r) { return r.json(); }).catch(function () { return {}; })
      ]).then(function (both) {
        var d = both[0], replies = both[1][issue] || [];
        list.innerHTML = "";
        if (!d.ok || !d.comments.length) { list.appendChild(el("li", "nlc-empty", "No comments yet. Be the first.")); list.lastChild.style.background = "none"; return; }
        d.comments.forEach(function (c) {
          var li = el("li"); li.appendChild(el("b", null, c.name || "Anonymous"));
          var t = el("time", null, when(c.time)); t.setAttribute("datetime", c.time); li.appendChild(t);
          li.appendChild(el("p", null, c.comment));
          replies.forEach(function (a) {
            if (secs(a.commentTime) !== secs(c.time)) return;
            var box2 = el("div", "nlc-reply"); box2.appendChild(el("span", "nlc-badge", "Admin"));
            var rt = el("time", null, when(a.date)); rt.setAttribute("datetime", a.date); box2.appendChild(rt);
            box2.appendChild(el("p", null, a.reply)); li.appendChild(box2);
          });
          list.appendChild(li);
        });
      }).catch(function () {});
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = form.elements, comment = f.comment.value.trim();
      msg.className = "nlc-msg";
      if (comment.length < 2) { msg.textContent = "Please write a comment first."; msg.classList.add("err"); f.comment.focus(); return; }
      btn.disabled = true; msg.textContent = "Sending...";
      fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ issue: issue, comment: comment, name: f.name.value.trim(), email: f.email.value.trim(), website: f.website.value }) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d.ok) { var x = new Error(d.error || ""); x.srv = 1; throw x; }
          form.reset(); msg.classList.add("ok");
          if (d.held) msg.textContent = "Thanks! Your comment will show here after a quick check.";
          else { msg.textContent = "Thanks! Your comment is posted."; load(); }
        })
        .catch(function (e) { msg.textContent = (e && e.srv && e.message) || "Could not send. Please check your connection and try again."; msg.classList.add("err"); })
        .then(function () { btn.disabled = false; });
    });
    load();
  }

  function init() { Array.prototype.forEach.call(document.querySelectorAll(".nl-comments[data-issue]"), mount); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
