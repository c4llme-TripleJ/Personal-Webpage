(() => {
  const $ = i => document.getElementById(i), S = window.SITE;
  const sec = $("sec"), dt = $("dt"), ti = $("ti"), bd = $("bd"), note = $("note");
  dt.value = new Date().toISOString().slice(0, 10);
  const slug = () => dt.value + "-" + (ti.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "post");
  const file = () => "---\ntitle: " + ti.value.trim().replace(/\n/g, " ") + "\nsection: " + sec.value + "\ndate: " + dt.value + "\n---\n\n" + bd.value.trim() + "\n";
  const draw = () => { document.body.dataset.theme = sec.value; $("pv").replaceChildren(md(bd.value)); };
  [sec, dt, ti, bd].forEach(e => e.addEventListener("input", draw)); draw();
  const need = () => { if (ti.value.trim() && bd.value.trim()) return true; note.textContent = "Add a title and some text first."; return false; };
  $("cp").onclick = async () => { if (!need()) return; try { await navigator.clipboard.writeText(file()); note.textContent = "Copied. Save it as posts/" + slug() + ".md in your repo."; } catch (e) { note.textContent = "Could not copy. Use Download instead."; } };
  $("dl").onclick = () => { if (!need()) return; const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([file()], { type: "text/markdown" })); a.download = slug() + ".md"; a.click(); note.textContent = "Downloaded. Add it to the posts folder in your repo."; };
  $("gh").onclick = () => {
    if (!need()) return;
    if (/YOUR-/.test(S.repo)) { note.textContent = "Set repo in js/data.js to your GitHub username/repo first."; return; }
    window.open("https://github.com/" + S.repo + "/new/" + S.branch + "?filename=posts/" + slug() + ".md&value=" + encodeURIComponent(file()), "_blank", "noopener");
    note.textContent = "On GitHub, review and commit. The post appears after the site redeploys.";
  };
})();
