window.md = src => {
  const root = document.createDocumentFragment(), el = (t, x) => { const e = document.createElement(t); if (x) e.textContent = x; return e; };
  const inline = (p, text) => text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/).forEach(s => {
    let m;
    if (!s) return;
    if (m = s.match(/^\*\*(.+)\*\*$/)) p.append(el("strong", m[1]));
    else if (m = s.match(/^\*(.+)\*$/)) p.append(el("em", m[1]));
    else if (m = s.match(/^`(.+)`$/)) p.append(el("code", m[1]));
    else if (m = s.match(/^\[(.+)\]\((.+)\)$/)) { if (/^(https?:\/\/|\/)/.test(m[2])) { const a = el("a", m[1]); a.href = m[2]; p.append(a); } else p.append(m[1]); }
    else p.append(s);
  });
  let para = [], ul = null, pre = null;
  const flush = () => { if (para.length) { const p = el("p"); inline(p, para.join(" ")); root.append(p); para = []; } ul = null; };
  src.split("\n").forEach(line => {
    if (pre) { if (/^```/.test(line)) { root.append(pre.p); pre = null; } else pre.c.textContent += line + "\n"; return; }
    if (/^```/.test(line)) { flush(); const p = el("pre"), c = el("code"); p.append(c); pre = { p, c }; return; }
    let m;
    if (!line.trim()) return flush();
    if (m = line.match(/^(#{1,3}) (.+)/)) { flush(); const e = el("h" + (m[1].length + 1)); inline(e, m[2]); root.append(e); }
    else if (m = line.match(/^[-*] (.+)/)) { if (!ul) { flush(); ul = el("ul"); root.append(ul); } const li = el("li"); inline(li, m[1]); ul.append(li); }
    else para.push(line.trim());
  });
  flush(); if (pre) root.append(pre.p);
  return root;
};
