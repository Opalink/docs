/* Draws an Opalink post on a canvas: gradient, wordmark, one headline, one highlight. */
(() => {
  const FONT = '600 {}px Inter, Arial, sans-serif', TRACK = -0.07, load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const logos = Promise.all(["ink", "white"].map(c => load(`logo/opalink-logo-${c}.svg`)));
  const width = (g, s, px) => { let w = 0; for (let i = 0; i < s.length; i++) w += g.measureText(s.slice(i, i + 2)).width - (s[i + 1] ? g.measureText(s[i + 1]).width : 0) + px * (TRACK + (s[i] === " " ? 0.05 : 0)); return w; };
  function text(g, s, x, y, px) { for (let i = 0; i < s.length; i++) { g.fillText(s[i], x, y); x += g.measureText(s.slice(i, i + 2)).width - (s[i + 1] ? g.measureText(s[i + 1]).width : 0) + px * (TRACK + (s[i] === " " ? 0.05 : 0)); } }
  const greedy = (g, words, max, px) => { const out = []; let line = ""; for (const w of words) { const t = line ? line + " " + w : w; if (line && width(g, t, px) > max) { out.push(line); line = w; } else line = t; } out.push(line); return out; };
  function wrap(g, s, max, px) { // same number of lines, as even as possible
    return s.split("\n").flatMap(p => { const words = p.trim().split(/\s+/); const n = greedy(g, words, max, px).length; let lo = max * 0.3, hi = max; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2, t = greedy(g, words, m, px); t.length > n || t.some(l => width(g, l, px) > m) ? (lo = m) : (hi = m); } return greedy(g, words, hi, px); });
  }
  async function post(canvas, { text: say, mark = "", look = "white", size = "1080x1440", seed = 0.8, time = 16 }) {
    const [W, H] = size.split("x").map(Number), s = Math.min(W, H) / 1080 * (W > H ? 1.12 : 1), dark = look === "night" || look === "panel";
    await Promise.all([document.fonts.load(FONT.replace("{}", 72), "Opalink"), logos]); const [ink, white] = await logos;
    canvas.width = W; canvas.height = H; const g = canvas.getContext("2d");
    const G = o => OpalinkGradient.draw({ w: W, h: H, t: time, seed, ...o }), bg = G({ name: { white: "air", night: "night", rise: "rise", panel: "panel" }[look], v: look === "rise" ? 0.8 : 1 });
    g.fillStyle = dark ? "#241a2a" : "#fff"; g.fillRect(0, 0, W, H); if (bg) g.drawImage(bg, 0, 0);
    const m = 80 * s, top = H / W > 1.7 ? 320 * s : m, img = look === "panel" ? white : ink, lh = 34 * s; if (img) g.drawImage(img, m, top, lh * img.width / img.height, lh);
    let px = 76 * s, lines; do { g.font = FONT.replace("{}", px); lines = wrap(g, say.trim() || " ", W - 2 * m - 20 * s, px); px *= 0.94; } while (lines.length > (W > H ? 3 : 5) && px > 40 * s); px /= 0.94;
    const step = px * 1.12, block = step * lines.length; let y = (look === "rise" ? H * (H > W ? 0.29 : 0.36) : look === "night" ? H * 0.56 : H * (look === "white" ? 0.44 : 0.48)) - block / 2 + step * 0.78;
    g.fillStyle = dark ? "#fff" : "#170a20"; const at = dark || !mark.trim() ? -1 : lines.join(" ").toLowerCase().indexOf(mark.trim().toLowerCase()), end = at + mark.trim().length; let pos = 0; const hits = [];
    for (const l of lines) { const x = (W - width(g, l, px)) / 2 + px * -TRACK / -2; const a = Math.max(0, at - pos), b = Math.min(l.length, end - pos);
      if (at >= 0 && b > a && a < l.length) { text(g, l.slice(0, a), x, y, px); const x1 = x + width(g, l.slice(0, a), px); hits.push([l.slice(a, b), x1, y]); text(g, l.slice(b), x1 + width(g, l.slice(a, b), px), y, px); } else text(g, l, x, y, px);
      pos += l.length + 1; y += step; }
    for (const [w, x, yy] of hits) { const cw = Math.ceil(width(g, w, px) + px * 0.2), ch = Math.ceil(px * 1.3), c = document.createElement("canvas"); c.width = cw; c.height = ch; const q = c.getContext("2d"), b = OpalinkGradient.draw({ name: "bloom", w: cw, h: ch, t: time, seed });
      q.font = g.font; q.fillStyle = "#6a4db5"; text(q, w, px * 0.1, px, px); if (b) { q.globalCompositeOperation = "source-in"; q.drawImage(b, 0, 0); } g.drawImage(c, x - px * 0.1, yy - px); }
    return { marked: at >= 0 || dark || !mark.trim() };
  }
  window.OpalinkPost = post;
  const f = document.getElementById("maker-form"); if (!f) return;
  const c = document.getElementById("post"), say = f.querySelector(".say"); let seed = 0.8, time = 16, job = 0;
  const go = async () => { const n = ++job, d = Object.fromEntries(new FormData(f)); const r = await post(c, { ...d, seed, time }); if (n !== job) return; const words = d.text.trim().split(/\s+/).length;
    say.textContent = !r.marked ? "Those words are not in the headline." : words > 12 ? `${words} words. Twelve or fewer reads better.` : /—/.test(d.text) ? "We do not use em dashes." : ""; };
  let wait; f.addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(go, 120); });
  f.querySelector(".again").onclick = () => { seed = Math.random() * 3; time = 8 + Math.random() * 60; go(); };
  f.addEventListener("submit", e => { e.preventDefault(); c.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "opalink-post.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); say.textContent = "If nothing was saved, right click the picture, or press and hold it."; }, "image/png"); });
  const open = () => location.hash === "#maker" && go(); addEventListener("hashchange", open); open();
})();
