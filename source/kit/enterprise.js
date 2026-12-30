// Search for the Opalink Enterprise pages. It looks through the words already on this page, so nothing is sent anywhere.
(() => {
  const box = document.querySelector(".ent-find"); if (!box) return;
  const input = box.querySelector("input"), out = box.querySelector(".ent-found");
  const all = [];
  document.querySelectorAll('main > article').forEach(a => {
    if (!/^ent/.test(a.id)) return;
    const page = a.querySelector("h1").textContent;
    all.push({ id: a.id, page, title: page, text: a.querySelector(".ph p").textContent });
    a.querySelectorAll("section").forEach(s => { const h = s.querySelector("h2"), b = s.querySelector(".body").cloneNode(true); b.querySelectorAll(".copy").forEach(x => x.remove()); b.querySelectorAll("p,li,td,th,h3,figcaption").forEach(x => x.append(" ")); all.push({ id: h.id, page, title: h.textContent, text: b.textContent.replace(/\s+/g, " ").trim() }); });
  });
  const flat = s => s.toLowerCase().replace(/[’']/g, "");
  function near(text, word) {   // a few words either side of the first match
    const i = flat(text.replace(/[’']/g, "")).indexOf(word), t = text.replace(/[’']/g, "’"), from = Math.max(0, t.lastIndexOf(" ", Math.max(0, i - 40)) + 1);
    return i < 0 ? [t.slice(0, 120), ""] : [(from ? "… " : "") + t.slice(from, from + 130), word];
  }
  function draw() {
    const words = flat(input.value).split(/\s+/).filter(w => w.length > 1); out.textContent = ""; if (!words.length) return;
    const found = all.map(x => { const t = flat(x.title), p = flat(x.page), b = flat(x.text); let n = 0; for (const w of words) { if (!t.includes(w) && !b.includes(w) && !p.includes(w)) return null; n += (t.includes(w) ? 6 : 0) + (p.includes(w) ? 3 : 0) + (b.includes(w) ? 1 : 0); } return { ...x, n }; }).filter(Boolean).sort((a, b) => b.n - a.n).slice(0, 8);
    if (!found.length) { const p = document.createElement("p"); p.textContent = "Nothing matches. Try one simpler word."; out.append(p); return; }
    for (const x of found) {
      const a = document.createElement("a"), b = document.createElement("b"), s = document.createElement("span"), [text] = near(x.text, words.find(w => flat(x.text).includes(w)) || "\u0000");
      a.className = "ent-hit"; a.href = "#" + x.id; b.textContent = x.title === x.page ? x.page : x.page + ": " + x.title; s.textContent = text + "…"; a.append(b, s); out.append(a);
    }
  }
  input.addEventListener("input", draw);
  box.addEventListener("submit", e => { e.preventDefault(); const a = out.querySelector("a"); if (a) location.hash = a.getAttribute("href"); });
})();
