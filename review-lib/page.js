// The client review page served at wann.ca/review/<id> (same look as wann.ca).
export const PAGE = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Révision vidéo · wann.ca</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{--ink:#0E0E10;--panel:#17171A;--line:#2A2A2F;--bone:#EDEAE4;--gray:#8A8A90;--safelight:#E23E2C;--ok:#4CAF7A;--pad:clamp(14px,4vw,40px)}
*{box-sizing:border-box;margin:0}
body{background:var(--ink);color:var(--bone);font-family:"Archivo",system-ui,sans-serif;-webkit-font-smoothing:antialiased;min-height:100vh}
button,input,textarea,select{font:inherit;color:inherit}
.mono{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase}
.nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px var(--pad);border-bottom:1px solid var(--line)}
.mark{font-weight:800;letter-spacing:-.02em;font-size:15px;color:var(--bone);text-decoration:none}
.mark span{color:var(--safelight)}
.langtoggle{display:flex;gap:4px;background:none;border:1px solid var(--line);border-radius:20px;padding:3px;cursor:pointer}
.langtoggle span{padding:4px 9px;border-radius:16px;color:var(--gray)}
.langtoggle span.on{background:var(--bone);color:var(--ink)}
main{max-width:1240px;margin:0 auto;padding:22px var(--pad) 60px;display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:28px;align-items:start}
@media (max-width:900px){main{grid-template-columns:1fr}}
h1{font-size:clamp(22px,3vw,32px);font-weight:800;letter-spacing:-.02em;margin:6px 0 4px}
.sub{color:var(--gray);font-size:14px;margin-bottom:14px}
.vwrap{background:#000;border-radius:10px;overflow:hidden;display:flex;justify-content:center}
video{display:block;max-width:100%;max-height:74vh}
.track{position:relative;height:18px;margin:10px 2px 0;cursor:pointer}
.track::before{content:"";position:absolute;left:0;right:0;top:8px;height:2px;background:var(--line);border-radius:2px}
.track .prog{position:absolute;left:0;top:8px;height:2px;background:var(--bone);border-radius:2px}
.track .dot{position:absolute;top:3px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:var(--safelight);border:2px solid var(--ink)}
.track .dot.done{background:var(--gray)}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
select,input,textarea{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:9px 11px}
textarea{width:100%;min-height:84px;resize:vertical}
input{width:100%}
.btn{border:1px solid var(--line);background:var(--panel);border-radius:22px;padding:9px 16px;cursor:pointer;font-weight:600}
.btn.primary{background:var(--bone);color:var(--ink);border-color:var(--bone)}
.btn.approve{border-color:var(--ok);color:var(--ok)}
.btn:disabled{opacity:.5;cursor:default}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:16px}
.panel h2{font-size:15px;margin-bottom:10px}
.at{color:var(--safelight)}
.list{display:flex;flex-direction:column;gap:8px;margin-top:14px;max-height:52vh;overflow:auto}
.c{border:1px solid var(--line);border-radius:10px;padding:10px 12px;cursor:pointer;background:var(--ink)}
.c:hover{border-color:var(--gray)}
.c .top{display:flex;justify-content:space-between;gap:8px;margin-bottom:4px}
.c .who{color:var(--gray);font-size:12px}
.c.done{opacity:.55}
.c .t{font-family:"IBM Plex Mono",monospace;font-size:12px;color:var(--safelight)}
.c p{white-space:pre-wrap;font-size:14px;line-height:1.4}
.msg{font-size:13px;color:var(--gray);margin-top:8px;min-height:1em}
.approved{color:var(--ok);font-weight:600;font-size:14px}
.empty{color:var(--gray);font-size:14px;text-align:center;padding:30px 0}
.center{text-align:center;padding:80px 20px;color:var(--gray)}
</style>
</head>
<body>
<div class="nav"><a class="mark" href="https://wann.ca">wann<span>.</span>ca</a>
  <button class="langtoggle" id="lang" aria-label="Langue / Language"><span data-l="fr">FR</span><span data-l="en">EN</span></button></div>
<main id="app">
  <section>
    <div class="mono" style="color:var(--gray)" data-i="review"></div>
    <h1 id="title"></h1>
    <div class="row" style="margin-bottom:14px">
      <select id="ver" aria-label="Version"></select>
      <span class="approved" id="approved" hidden></span>
    </div>
    <div class="vwrap"><video id="v" controls playsinline preload="metadata"></video></div>
    <div class="track" id="track" title=""><div class="prog" id="prog"></div></div>
    <div class="row" style="margin-top:14px;justify-content:space-between">
      <div class="sub" style="margin:0" data-i="howto"></div>
      <button class="btn approve" id="approve" data-i="approve"></button>
    </div>
  </section>
  <aside class="panel">
    <h2><span data-i="add"></span> <span class="at" id="at">0:00</span></h2>
    <input id="name" maxlength="40" autocomplete="name" style="margin-bottom:8px">
    <textarea id="text" maxlength="1000"></textarea>
    <div class="row" style="margin-top:8px;justify-content:flex-end"><button class="btn primary" id="send" data-i="send"></button></div>
    <div class="msg" id="msg"></div>
    <div class="list" id="list"></div>
  </aside>
</main>
<script>
const T = {
  fr: { review: "Révision vidéo", howto: "Mettez la vidéo sur pause là où vous voulez un changement, puis écrivez-le.",
        approve: "Approuver cette version", approvedBy: "Approuvée", add: "Commentaire à", send: "Envoyer",
        name: "Votre nom (optionnel)", text: "Ex. : enlever ce plan, texte trop petit, musique plus forte…",
        sent: "Merci ! Commentaire envoyé.", none: "Aucun commentaire pour cette version.", latest: "dernière",
        confirmApprove: "Approuver cette version ? Le monteur sera avisé qu'elle est prête.", done: "réglé",
        notfound: "Ce lien n'existe pas ou a été retiré.", error: "Erreur, réessayez.", version: "Version" },
  en: { review: "Video review", howto: "Pause the video where you want a change, then write it.",
        approve: "Approve this version", approvedBy: "Approved", add: "Comment at", send: "Send",
        name: "Your name (optional)", text: "E.g. remove this shot, text too small, louder music…",
        sent: "Thanks! Comment sent.", none: "No comments on this version yet.", latest: "latest",
        confirmApprove: "Approve this version? The editor will be told it's ready.", done: "done",
        notfound: "This link doesn't exist or was removed.", error: "Error, please try again.", version: "Version" },
};
const $ = id => document.getElementById(id);
const ID = location.pathname.split("/").filter(Boolean)[1] || "";
const API = "/api/review/" + encodeURIComponent(ID);
let lang = localStorage.getItem("wannLang") || (navigator.language || "fr").slice(0, 2);
if (!T[lang]) lang = "fr";
let data = null, cur = 0;
const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function applyLang() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => el.textContent = t[el.dataset.i]);
  $("name").placeholder = t.name; $("text").placeholder = t.text;
  document.querySelectorAll("#lang span").forEach(s => s.classList.toggle("on", s.dataset.l === lang));
  if (data) { fillVersions(); render(); }
}
$("lang").onclick = () => { lang = lang === "fr" ? "en" : "fr"; localStorage.setItem("wannLang", lang); applyLang(); };
$("name").value = localStorage.getItem("wannReviewName") || "";

function fillVersions() {
  const sel = $("ver"), vs = data.versions || [], last = vs.length ? vs[vs.length - 1].n : 0;
  sel.innerHTML = "";
  for (const v of [...vs].reverse()) sel.add(new Option(v.label + (v.n === last ? " (" + T[lang].latest + ")" : ""), v.n));
  sel.value = String(cur);
}
function render() {
  const t = T[lang];
  const ap = (data.approvals || []).find(a => a.v === cur);
  $("approved").hidden = !ap;
  if (ap) $("approved").textContent = "✓ " + t.approvedBy + (ap.name ? " · " + ap.name : "");
  $("approve").hidden = !!ap;
  const mine = (data.comments || []).filter(c => c.v === cur).sort((a, b) => a.t - b.t);
  const list = $("list");
  list.innerHTML = mine.length ? "" : '<div class="empty">' + esc(t.none) + "</div>";
  for (const c of mine) {
    const d = document.createElement("div");
    d.className = "c" + (c.done ? " done" : "");
    d.innerHTML = '<div class="top"><span class="t">' + fmt(c.t) + '</span><span class="who">' + esc(c.name || "") +
      (c.done ? " · " + esc(t.done) : "") + "</span></div><p></p>";
    d.querySelector("p").textContent = c.text;
    d.onclick = () => { $("v").currentTime = c.t; $("v").pause(); };
    list.appendChild(d);
  }
  const tr = $("track"), dur = $("v").duration || ((data.versions || []).find(v => v.n === cur) || {}).duration || 0;
  tr.querySelectorAll(".dot").forEach(x => x.remove());
  if (dur) for (const c of mine) {
    const dot = document.createElement("div");
    dot.className = "dot" + (c.done ? " done" : "");
    dot.style.left = (100 * Math.min(1, c.t / dur)) + "%";
    dot.title = fmt(c.t) + " · " + c.text;
    dot.onclick = e => { e.stopPropagation(); $("v").currentTime = c.t; $("v").pause(); };
    tr.appendChild(dot);
  }
}
function loadVersion(n) {
  cur = Number(n);
  const v = $("v");
  v.src = API + "/video/" + cur;
  render();
}
$("ver").onchange = () => loadVersion($("ver").value);
$("v").ontimeupdate = () => {
  $("at").textContent = fmt($("v").currentTime);
  const d = $("v").duration; if (d) $("prog").style.width = (100 * $("v").currentTime / d) + "%";
};
$("v").onloadedmetadata = render;
$("track").onclick = e => {
  const r = $("track").getBoundingClientRect(), d = $("v").duration;
  if (d) $("v").currentTime = d * Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
};
$("text").onfocus = () => $("v").pause();
$("send").onclick = async () => {
  const text = $("text").value.trim();
  if (!text) return;
  localStorage.setItem("wannReviewName", $("name").value.trim());
  $("send").disabled = true;
  try {
    const r = await fetch(API + "/comments", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ v: cur, t: $("v").currentTime, text, name: $("name").value.trim() }) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error);
    data.comments.push(j.comment); $("text").value = ""; $("msg").textContent = T[lang].sent; render();
  } catch (e) { $("msg").textContent = T[lang].error; }
  $("send").disabled = false;
};
$("approve").onclick = async () => {
  if (!confirm(T[lang].confirmApprove)) return;
  try {
    const r = await fetch(API + "/approve", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ v: cur, name: $("name").value.trim() }) });
    if (!r.ok) throw new Error();
    data.approvals = (data.approvals || []).filter(a => a.v !== cur);
    data.approvals.push({ v: cur, name: $("name").value.trim(), at: Date.now() }); render();
  } catch (e) { $("msg").textContent = T[lang].error; }
};
(async () => {
  applyLang();
  try {
    const r = await fetch(API);
    if (!r.ok) throw new Error();
    data = await r.json();
  } catch (e) {
    $("app").innerHTML = '<div class="center" style="grid-column:1/-1">' + esc(T[lang].notfound) + "</div>"; return;
  }
  $("title").textContent = data.title || "";
  document.title = (data.title ? data.title + " · " : "") + "wann.ca";
  const vs = data.versions || [];
  cur = vs.length ? vs[vs.length - 1].n : 0;
  fillVersions(); loadVersion(cur);
})();
</script>
</body>
</html>`;
