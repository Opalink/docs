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
})();
