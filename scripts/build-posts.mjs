import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
const SECTIONS = ["creative", "games", "learning"], out = "public/posts", posts = [];
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
let files = []; try { files = readdirSync("posts").filter(f => f.endsWith(".md")); } catch {}
for (const f of files) {
  const m = readFileSync("posts/" + f, "utf8").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) { console.warn("Skipped " + f + ": missing front matter"); continue; }
  const meta = Object.fromEntries(m[1].split("\n").map(l => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean).map(x => [x[1], x[2].trim()]));
  if (!meta.title || !SECTIONS.includes(meta.section)) { console.warn("Skipped " + f + ": needs title and section (creative, games or learning)"); continue; }
  const slug = f.replace(/\.md$/, ""), body = m[2].trim();
  const first = body.split(/\n\s*\n/).find(p => !/^(#|```|[-*] )/.test(p.trim())) || "";
  const summary = first.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*`_#]/g, "").replace(/\s+/g, " ").trim().slice(0, 160);
  posts.push({ slug, title: meta.title, section: meta.section, date: meta.date || "", summary });
  writeFileSync(`${out}/${slug}.md`, body + "\n");
}
posts.sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
writeFileSync("public/posts.json", JSON.stringify(posts, null, 1));
console.log(posts.length + " post(s) built");
