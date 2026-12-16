// Wire links from window.SITE, list posts from posts.json, and show a post natively at #/read/<slug>.
const S = window.SITE;
document.querySelectorAll("[data-link]").forEach(a => { a.href = S[a.dataset.link]; a.rel = "noopener"; });
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = d => new Date(d + "T12:00").toLocaleDateString("en-GB", {day:"numeric", month:"long", year:"numeric"});
const img = (u, w) => u.replace(/\$s_!([^!]+)!,/, `$s_!$1!,w_${w},`);
let posts = [];

fetch("posts.json").then(r => r.json()).then(d => { posts = d.posts; list(); route(); })
  .catch(() => { document.getElementById("posts").innerHTML =
    `<li class="muted">Stories are on <a href="${S.substack}">Substack</a>.</li>`; });

function list() {
  document.getElementById("posts").innerHTML = posts.slice(0, 6).map((p, i) => `
    <li><div class="post">
      <a href="#/read/${p.slug}"><img src="${img(p.image, i ? 300 : 1000)}" alt="" loading="${i ? "lazy" : "eager"}"></a>
      <div>
        <a href="#/read/${p.slug}"><h3>${esc(p.title)}</h3></a>
        <p>${esc(p.subtitle)}</p>
        <div class="meta"><span>${fmt(p.date)}</span><a href="#/read/${p.slug}">Read here</a><a href="${p.url}" rel="noopener">On Substack</a></div>
      </div>
    </div></li>`).join("");
}

function route() {
  const m = location.hash.match(/^#\/read\/(.+)$/);
  const p = m && posts.find(x => x.slug === m[1]);
  const home = document.getElementById("home"), r = document.getElementById("reader");
  if (!p) { r.hidden = true; home.hidden = false; return; }
  r.innerHTML = `<a class="back" href="#/">← All stories</a>
    <p class="eyebrow" style="margin-top:2rem">${fmt(p.date)}</p>
    <h1>${esc(p.title)}</h1><p class="sub">${esc(p.subtitle)}</p>
    <div class="body">${p.html}</div>
    <div class="end"><p class="eyebrow">If this story stayed with you</p>
      <div class="actions"><a class="btn solid" href="${S.support}" rel="noopener">Support the work</a>
      <a class="btn" href="${p.url}" rel="noopener">Comment on Substack</a></div></div>`;
  home.hidden = true; r.hidden = false; scrollTo(0, 0);
  document.title = p.title + " — Hand & Soil";
}
addEventListener("hashchange", () => { if (location.hash.startsWith("#/")) route(); });
