const S = window.SITE, $ = s => document.querySelector(s);
const h = (t, a, ...k) => { const e = document.createElement(t); for (const n in a || {}) n === "text" ? e.textContent = a[n] : e.setAttribute(n, a[n]); e.append(...k.flat()); return e; };
const pct = s => Math.round(100 * s.units.filter(u => u.done).length / s.units.length);
const bars = (el, list = S.subjects) => el.append(...list.map(s => h("div", { class: "sub" },
  h("div", { class: "sub-h" }, h("a", { href: "/learning/subject/?id=" + s.id, text: s.name }), h("span", { text: pct(s) + "%" })),
  h("div", { class: "bar", role: "progressbar", "aria-label": s.name + " progress", "aria-valuenow": pct(s), "aria-valuemin": 0, "aria-valuemax": 100 }, h("i", { style: "width:" + pct(s) + "%" })))));
const entry = (title, meta, text, href) => h("article", { class: "entry" }, h("h3", {}, href ? h("a", { href, text: title }) : title), h("p", { class: "meta", text: meta }), h("p", { text }));
const fill = (sel, arr, fn) => $(sel).append(...arr.map(fn));
const P = document.body.dataset.page;

if (P === "home") {
  bars($("#bars"));
  $('[data-latest="creative"]').textContent = S.creative[0].title;
  $('[data-latest="games"]').textContent = (S.games.find(g => g.status === "playing") || S.games[0]).title;
  $('[data-latest="learning"]').textContent = S.log[0].text;
}
if (P === "creative") fill("#list", S.creative, c => entry(c.title, c.type + ", " + c.date + (c.sample ? ", sample" : ""), c.summary));
if (P === "games") [["playing", "Playing now"], ["finished", "Finished"], ["wishlist", "Want to play"]].forEach(([k, t]) => {
  const g = S.games.filter(x => x.status === k);
  if (g.length) $("#list").append(h("h2", { text: t }), ...g.map(x => entry(x.title, x.platform + (x.rating ? ", " + x.rating + " of 5" : "") + (x.sample ? ", sample" : ""), x.notes)));
});
if (P === "learning") { bars($("#bars")); fill("#log", S.log, l => h("li", {}, h("b", { text: l.date + " " }), l.text)); }
if (P === "subject") {
  const s = S.subjects.find(x => x.id === new URLSearchParams(location.search).get("id"));
  if (!s) { $("#name").textContent = "Subject not found"; $("#topic").textContent = "Pick one from the learning page."; }
  else {
    document.title = s.name + " | Workbench";
    $("#name").textContent = s.name;
    $("#topic").textContent = "Now studying: " + s.topic;
    bars($("#bars"), [s]);
    fill("#units", s.units, u => h("li", { class: u.done ? "done" : "todo", text: u.name }));
    fill("#notes", s.notes, n => h("li", { text: n }));
    fill("#mistakes", s.mistakes, m => h("li", { text: m }));
    $("#goal").textContent = s.goal;
  }
}
