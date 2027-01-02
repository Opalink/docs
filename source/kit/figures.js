/* Opalink explainer drawings. Each one runs only while it is on screen, and stops for good once a person takes over. */
(() => {
  const all = (s, r = document) => [...r.querySelectorAll(s)], still = matchMedia("(prefers-reduced-motion:reduce)");
  const seen = new Map(), eye = new IntersectionObserver(es => es.forEach(e => seen.get(e.target)?.(e.isIntersecting)), { threshold: 0.35 });
  const watch = (el, f) => { seen.set(el, f); eye.observe(el); };
  /* light one item after another */
  function turn(el, count, pick, every) {
    let at = 0, timer = 0, free = true; const stop = () => { clearInterval(timer); timer = 0; };
    pick(0);
    watch(el, on => { stop(); if (on && free && !still.matches) timer = setInterval(() => pick((at = (at + 1) % count)), every); });
    return i => { free = false; stop(); pick((at = i)); };
  }
  const light = (list, i) => list.forEach((x, k) => x.classList.toggle("on", k === i));
  all(".layers").forEach(el => { const rows = all("li", el), plates = all(".iso i", el), go = turn(el, rows.length, i => { light(rows, i); light(plates, rows.length - 1 - i); }, 2600);
    rows.forEach((r, i) => { r.addEventListener("pointerenter", () => go(i)); r.addEventListener("focusin", () => go(i)); r.addEventListener("click", () => go(i)); }); });
  all(".loop").forEach(el => { const s = all("li", el), go = turn(el, s.length, i => light(s, i), 2400); s.forEach((x, i) => x.addEventListener("pointerenter", () => go(i))); });
  all(".strip").forEach(el => { const s = all("li", el), p = el.querySelector("p"), go = turn(el, s.length, i => { light(s, i); el.style.setProperty("--i", i); s.forEach((x, k) => { const d = k - i; x.style.transform = d ? `rotateY(${d < 0 ? 34 : -34}deg) scale(.9)` : ""; x.style.zIndex = 5 - Math.abs(d); x.firstElementChild.setAttribute("aria-pressed", !d); }); p.textContent = s[i].dataset.say; }, 3000);
    s.forEach((x, i) => { x.addEventListener("click", () => go(i)); x.addEventListener("focusin", () => go(i)); }); });
  all(".swap").forEach(el => { const r = el.querySelector("input"); let done = false; const set = v => { el.style.setProperty("--x", v + "%"); el.style.setProperty("--b", v < 2 || v > 98 ? 0 : 1); r.value = v; };
    set(still.matches ? 100 : 0); r.addEventListener("input", () => { done = true; set(+r.value); });
    watch(el, on => { if (!on || done || still.matches) return; done = true; let t0; const step = t => { if (!r.isConnected) return; t0 ??= t; const k = Math.min(1, (t - t0) / 2600), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; if (moved) return; set(e * 100); if (k < 1) requestAnimationFrame(step); }; let moved = false; r.addEventListener("input", () => (moved = true), { once: true }); setTimeout(() => requestAnimationFrame(step), 500); }); });
  all(".remove").forEach(el => { const r = el.querySelector("input"), page = el.querySelector(".page"), junk = [5, 4, 3, 2, 1].map(n => el.querySelector(".j" + n)); const set = () => { junk.forEach((j, i) => j.classList.toggle("off", i < +r.value)); page.classList.toggle("done", +r.value === 5); r.setAttribute("aria-valuetext", `${r.value} of 5 things removed`); }; r.addEventListener("input", set); set(); });
  all(".curve").forEach(el => { const b = el.querySelector("button"); b.addEventListener("click", () => el.classList.toggle("go")); });
  all(".caption").forEach(el => { const b = all("button", el), p = all(".f p", el), f = el.querySelector(".f"); b.forEach((x, i) => x.addEventListener("click", () => { light(p, i); f.classList.toggle("full", i === 2); b.forEach((y, k) => y.setAttribute("aria-pressed", k === i)); })); });
  all(".moves").forEach(el => { const a = el.querySelector(".s1"), z = el.querySelector(".s2"), say = el.querySelector("p"), ease = "cubic-bezier(.22,1,.36,1)", show = { opacity: 1 }, hide = { opacity: 0 };
    const cut = (at, d) => { a.animate([{ ...show, offset: 0 }, { ...show, offset: at }, { ...hide, offset: at }, hide], d); z.animate([{ ...hide, offset: 0 }, { ...hide, offset: at }, { ...show, offset: at }, show], d); };
    const play = [
      () => { a.animate([{ transform: "none", filter: "none" }, { transform: "translateX(-100%)", filter: "blur(14px)" }, { transform: "translateX(-100%)" }], { duration: 1700 }); z.animate([{ opacity: 1, transform: "translateX(100%)", filter: "blur(14px)", offset: 0 }, { opacity: 1, transform: "none", filter: "none", offset: 0.4 }, { opacity: 1, transform: "none", offset: 1 }], { duration: 1700, easing: ease }); },
      () => cut(0.35, 1900),
      () => a.animate([{ transform: "none" }, { transform: "scale(2.6)", offset: 0.14, easing: "linear" }, { transform: "scale(2.6)" }], { duration: 1600, easing: ease }),
      () => a.animate([{ transform: "none" }, { transform: "scale(1.45)" }], { duration: 2800, easing: "ease-in-out" }),
      () => a.animate([{ filter: "blur(16px)" }, { filter: "none" }], { duration: 1800, easing: "ease-in-out" }),
      () => a.querySelector("i").animate([{ transform: "translateX(-140px)" }, { transform: "translateX(140px)" }], { duration: 2200, easing: "steps(9)" })];
    const b = all("button", el); b.forEach((x, i) => x.addEventListener("click", () => { [a, z, a.querySelector("i")].forEach(n => n.getAnimations().forEach(q => q.cancel())); b.forEach((y, k) => y.setAttribute("aria-pressed", k === i)); say.textContent = x.dataset.say; if (!still.matches) play[i](); })); });
  all(".thirds").forEach(el => { const b = el.querySelector("button"); b.addEventListener("click", () => { b.textContent = el.classList.toggle("hide") ? "Show the grid" : "Hide the grid"; }); });
  all(".working").forEach(el => { const t = el.querySelector(".txt"), s = JSON.parse(el.dataset.steps); turn(el, s.length, i => { t.classList.add("sw"); setTimeout(() => { t.children[0].textContent = s[i][0]; t.querySelector("em").textContent = s[i][1]; t.classList.remove("sw"); }, still.matches ? 0 : 380); }, 2800); });
  /* strands: bundles of fine lines, with a few points of light moving along them */
  const rand = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const curve = (s, t) => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * s[0] + b * s[2] + c * s[4] + d * s[6], a * s[1] + b * s[3] + c * s[5] + d * s[7]]; };
  const PURPLE = ["91,63,116", "106,77,181", "139,113,204", "85,64,95"], PALE = ["176,122,200", "156,133,210", "207,195,212"];
  /* o: from [x,y], to [x,y], open and shut (spread at each end), n, tint, fade (0 to 1 at each end), down */
  function bundle(r, o) {
    const out = []; for (let i = 0; i < o.n; i++) { const k = (r() + r() + r()) / 1.5 - 1, a = k * o.open + (r() - .5) * 4, b = k * o.shut, bend = .42 + r() * .16;
      const [x0, y0] = o.from, [x1, y1] = o.to, p = o.down ? [x0 + a, y0, x0 + a, y0 + (y1 - y0) * bend, x1 + b, y0 + (y1 - y0) * (1 - bend), x1 + b, y1] : [x0, y0 + a, x0 + (x1 - x0) * bend, y0 + a, x1 - (x1 - x0) * bend, y1 + b, x1, y1 + b];
      p.c = o.tint[Math.floor(r() * o.tint.length)]; p.a = (o.alpha || .3) * (.5 + r()); p.fade = o.fade || [0, 0]; out.push(p); }
    return out;
  }
  function stroke(g, s) {
    const l = g.createLinearGradient(s[0], s[1], s[6], s[7]), c = a => `rgba(${s.c},${a})`; l.addColorStop(0, c(s.fade[0] ? 0 : s.a)); l.addColorStop(.3, c(s.a)); l.addColorStop(.7, c(s.a)); l.addColorStop(1, c(s.fade[1] ? 0 : s.a));
    g.strokeStyle = l; g.lineWidth = .8; g.beginPath(); g.moveTo(s[0], s[1]); g.bezierCurveTo(s[2], s[3], s[4], s[5], s[6], s[7]); g.stroke();
  }
  /* plan(box, rect) returns { lines, dots, under(g), over(g, seconds) }. The lines are drawn once, only the light moves. */
  function paint(el, plan) {
    const c = el.querySelector(".strands"), g = c.getContext("2d"), base = document.createElement("canvas"), b = base.getContext("2d"); let P, on = false, raf = 0, w, h;
    const at = n => { const a = n.getBoundingClientRect(), z = el.getBoundingClientRect(); return { l: a.left - z.left, r: a.right - z.left, t: a.top - z.top, b: a.bottom - z.top, x: (a.left + a.right) / 2 - z.left, y: (a.top + a.bottom) / 2 - z.top }; };
    const frame = ms => { raf = 0; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.drawImage(base, 0, 0); const d = c.width / w; g.setTransform(d, 0, 0, d, 0, 0);
      for (const q of P.dots || []) { const t = (q.at + ms / 1000 * q.speed) % 1, [x, y] = curve(q.s, t), f = Math.min(1, t * 6, (1 - t) * 6); g.fillStyle = `rgba(${q.c},${q.a * f})`; g.beginPath(); g.arc(x, y, q.r, 0, 7); g.fill(); }
      P.over?.(g, ms / 1000); if (on && !still.matches) raf = requestAnimationFrame(frame); };
    const build = () => { w = el.clientWidth; h = el.clientHeight; if (!w || !h) return; const d = Math.min(2, devicePixelRatio || 1); for (const x of [c, base]) { x.width = w * d; x.height = h * d; } b.setTransform(d, 0, 0, d, 0, 0); P = plan({ w, h }, at); P.under?.(b); (P.lines || []).forEach(s => stroke(b, s)); if (!raf) raf = requestAnimationFrame(frame); };
    new ResizeObserver(build).observe(el); document.fonts?.ready.then(build);
    watch(el, v => { on = v; if (v && P && !raf) raf = requestAnimationFrame(frame); });
  }
  const sparks = (r, lines, n, c, a = .9) => Array.from({ length: n }, () => ({ s: lines[Math.floor(r() * lines.length)], at: r(), speed: .03 + r() * .05, r: .7 + r() * .9, c, a }));
  all(".flow").forEach(el => paint(el, (z, at) => { const r = rand(7), rows = all("li", el), a = at(el.querySelector(".agent")), o = at(el.querySelector(".out")), left = Math.max(...rows.map(x => at(x).r)) + 4, lines = [];
    rows.forEach((x, i) => { const p = at(x); lines.push(...bundle(r, { from: [left, p.y], to: [a.l + 8, a.y + (i - (rows.length - 1) / 2) * 9], open: 15, shut: 7, n: 30, tint: x.className ? ["106,77,181", "80,48,145"] : PURPLE, alpha: x.className ? .55 : .3, fade: [1, 0] })); });
    const inn = lines.slice(), below = o.t > a.b; lines.push(...(below ? bundle(r, { from: [a.x, a.b - 8], to: [a.x, o.t - 6], open: 16, shut: 40, n: 50, tint: PURPLE, alpha: .28, fade: [0, 1], down: 1 }) : bundle(r, { from: [a.r - 8, a.y], to: [o.l - 10, a.y], open: 18, shut: 62, n: 70, tint: PURPLE, alpha: .28, fade: [0, 1] })));
    return { lines, dots: [...sparks(r, inn, 70, "80,48,145"), ...sparks(r, lines.slice(inn.length), 16, "80,48,145")] }; }));
  all(".marked").forEach(el => paint(el, (z, at) => { const r = rand(11), p = at(el.querySelector(".paper")), notes = all("li", el).map(at), lines = [], under = notes[0].t > p.b;
    all("mark", el).forEach((m, i) => { const n = notes[i], k = at(m); lines.push(...(under ? bundle(r, { from: [n.l + 2 + i * 4, p.b - 2], to: [n.l + 4, n.t + 10], open: 2, shut: 1, n: 16, tint: PALE, alpha: .5, down: 1 }) : bundle(r, { from: [p.r - 2, k.y], to: [n.l + 4, n.t + 10], open: 8, shut: 1, n: 22, tint: PALE, alpha: .5 }))); });
    const last = notes[notes.length - 1]; notes.slice(0, -1).forEach(n => lines.push(...bundle(r, { from: [n.l + 3, n.t + 10], to: [last.l + 3, last.t + 10], open: 1, shut: 1, n: 1, tint: PALE, alpha: .5, down: 1 })));
    return { lines, dots: sparks(r, lines, 26, "255,255,255", .8) }; }));
  all(".stream").forEach(el => paint(el, (z, at) => { const r = rand(5), [top, low] = all("ol", el), a = at(top).b, y = a + 74, lines = [], band = [];
    for (let i = 0; i < 130; i++) { const k = (r() + r()) - 1, q = k * 44, s = [-10, y + 10 + q, z.w * .35, y - 34 + q * 1.1, z.w * .6, y + 46 + q * .9, z.w + 10, y - 4 + q]; s.c = PURPLE[Math.floor(r() * 4)]; s.a = .2 + r() * .3; s.fade = [1, 1]; band.push(s); }
    const drops = all("li", low).flatMap(x => { const p = at(x); return bundle(r, { from: [p.x - Math.min(30, z.w * .03), y + 12], to: [p.x, p.t - 10], open: 12, shut: 15, n: 42, tint: ["106,77,181", "139,113,204"], alpha: .34, fade: [1, 1], down: 1 }); });
    lines.push(...drops, ...band); const dust = Array.from({ length: 260 }, () => { const s = drops[Math.floor(r() * drops.length)], t = .55 + r() * .45, [x, yy] = curve(s, t); return [x + (r() - .5) * 8, yy + r() * 4, .5 + r() * .9]; });
    return { lines, under: g => { g.fillStyle = "rgba(106,77,181,.6)"; dust.forEach(([x, yy, q]) => { g.beginPath(); g.arc(x, yy, q, 0, 7); g.fill(); }); }, dots: [...sparks(r, band, 70, "255,255,255"), ...sparks(r, drops, 50, "106,77,181")] }; }));
  all(".brain").forEach(el => paint(el, (z, at) => { const r = rand(3), cx = z.w / 2, cy = z.h / 2, hubs = all("span", el).filter(x => x.offsetWidth).map(x => [x.offsetLeft, x.offsetTop]), pts = [], R = Math.min(z.w * .46, z.h * .47);
    const N = Math.round(Math.min(9000, z.w * z.h / 50)), wide = Math.min(1.45, z.w * .47 / R); for (let i = 0; i < N; i++) { const a = r() * 6.283, lobe = .8 + .2 * Math.cos(a * 11 + Math.sin(a * 3)), d = R * lobe * Math.pow(r(), .62) * (r() > .9 ? 1.1 : 1); pts.push([cx + Math.cos(a) * d * wide, cy + Math.sin(a) * d, r()]); }
    return { under: g => { const l = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5); l.addColorStop(0, "#3a1d52"); l.addColorStop(.5, "#1b0b26"); l.addColorStop(1, "rgba(11,5,15,0)"); g.fillStyle = l; g.fillRect(0, 0, z.w, z.h);
        g.lineWidth = .5; for (const [x, y, k] of pts) { let b = hubs[0], m = 1e9; for (const q of hubs) { const d = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (d < m) { m = d; b = q; } } if (k < .2) { g.strokeStyle = "rgba(156,133,210,.16)"; g.beginPath(); g.moveTo(x, y); g.lineTo(b[0], b[1]); g.stroke(); } g.fillStyle = k > .93 ? "rgba(255,255,255,.9)" : k > .5 ? "rgba(176,140,230,.7)" : "rgba(156,133,210,.7)"; g.beginPath(); g.arc(x, y, k > .97 ? 1.5 : .9, 0, 7); g.fill(); }
        for (const [x, y] of hubs) { g.strokeStyle = "rgba(207,195,212,.3)"; g.lineWidth = .8; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo((cx + x) / 2 + (y - cy) * .12, (cy + y) / 2 - (x - cx) * .12, x, y); g.stroke(); }
        for (const [x, y, q] of [[cx, cy, 34], ...hubs.map(h => [...h, 14])]) { const s = g.createRadialGradient(x, y, 0, x, y, q); s.addColorStop(0, "#fff"); s.addColorStop(.16, "rgba(214,180,255,.9)"); s.addColorStop(1, "rgba(139,113,204,0)"); g.fillStyle = s; g.fillRect(x - q, y - q, q * 2, q * 2); } },
      over: (g, t) => { for (let i = 0; i < 90; i++) { const [x, y, k] = pts[i * Math.floor(N / 90)]; g.fillStyle = `rgba(255,255,255,${.5 + .5 * Math.sin(t * (.6 + k) + i)})`; g.beginPath(); g.arc(x, y, 1.2, 0, 7); g.fill(); } } }; }));
})();
