/* The wall of motion pieces. Clips sit in a few packed files; each one is fetched on its own, only when it is played. */
(() => {
  const all = (s, r = document) => [...r.querySelectorAll(s)], libs = all(".lib"); if (!libs.length) return;
  const cards = all(".lib li button"), got = new Map(), whole = new Map(), still = matchMedia("(prefers-reduced-motion:reduce)");
  /* one clip out of its pack; if the server sends the whole pack, keep it and cut from that */
  function clip(card) {
    const id = card.dataset.id; if (got.has(id)) return got.get(id);
    const [n, at, size] = card.dataset.p.split(",").map(Number), url = `content/clips-${n}.bin?v=${libs[0].dataset.v}`;
    const cut = b => URL.createObjectURL(new Blob([b.slice(at, at + size)], { type: "video/mp4" }));
    const p = (async () => {
      if (whole.has(n)) return cut(await whole.get(n));
      const r = await fetch(url, { headers: { Range: `bytes=${at}-${at + size - 1}` } }); if (!r.ok) throw r.status;
      if (r.status === 206) return URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: "video/mp4" }));
      if (!whole.has(n)) whole.set(n, r.arrayBuffer()); return cut(await whole.get(n));
    })();
    p.catch(() => got.delete(id)); got.set(id, p); return p;
  }
  const make = () => Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true });
  /* wall: the card under the pointer plays; on phones, the card nearest the middle */
  let live = null;
  async function play(card) {
    if (live === card || still.matches || "flash" in card.dataset) return; rest(); live = card;
    try { const src = await clip(card); if (live !== card) return; const v = make(); v.src = src; v.onplaying = () => v.classList.add("on"); card.firstElementChild.append(v); await v.play(); } catch { }
  }
  function rest() { if (!live) return; const v = live.querySelector("video"); live = null; if (v) { v.pause(); v.remove(); } }
  if (matchMedia("(hover:hover)").matches) cards.forEach(c => { c.addEventListener("pointerenter", () => play(c)); c.addEventListener("pointerleave", rest); });
  else { let t; addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(() => { if (box.open || !libs.some(l => l.offsetParent)) return rest(); let best, d = innerHeight / 3; for (const c of cards) { if (!c.offsetParent) continue; const r = c.getBoundingClientRect(), k = Math.abs(r.top + r.height / 2 - innerHeight / 2); if (k < d) { d = k; best = c; } } best ? play(best) : rest(); }, 160); }, { passive: true }); }
  /* filter */
  libs.forEach(lib => { const chips = all(".tools button", lib); chips.forEach(b => b.addEventListener("click", () => { chips.forEach(x => x.setAttribute("aria-pressed", x === b)); all(".fam", lib).forEach(f => (f.hidden = !!b.dataset.f && f.dataset.g !== b.dataset.f)); })); });
  /* shortlist, kept in this browser only */
  const KEY = "opalink-shortlist", bars = all(".short"); let kept = []; try { kept = JSON.parse(localStorage.getItem(KEY)) || []; } catch { }
  const name = c => c.querySelector("b").textContent;
  function paint() { cards.forEach(c => c.parentElement.classList.toggle("kept", kept.includes(c.dataset.id))); const n = cards.filter(c => kept.includes(c.dataset.id)).length; bars.forEach(b => { b.hidden = !n; b.firstElementChild.textContent = `${n} on your shortlist`; }); try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch { } }
  bars.forEach(bar => bar.lastElementChild.addEventListener("click", async e => { const b = e.currentTarget, text = cards.filter(c => kept.includes(c.dataset.id)).map(c => `${c.dataset.id} ${name(c)}: ${c.dataset.use}`).join("\n"); try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; } catch { b.textContent = "Could not copy"; } setTimeout(() => (b.textContent = "Copy shortlist"), 1400); }));
  /* look closely, one by one */
  const box = document.createElement("dialog"); box.className = "look"; box.setAttribute("aria-label", "Motion piece");
  box.innerHTML = '<header><span aria-live="polite"></span><button type="button" class="x">Close</button></header><div class="st"></div><footer><div><b></b><p></p><p class="more"></p></div><div><button type="button" class="snd" aria-pressed="false">Sound</button><button type="button" class="add" aria-pressed="false">Shortlist</button><button type="button" class="prev">Previous</button><button type="button" class="next1">Next</button></div></footer>';
  document.body.append(box); const q = s => box.querySelector(s), film = make(); film.controls = false; film.tabIndex = 0; film.setAttribute("aria-label", "Pause or play"); q(".st").append(film); let now = 0, list = cards;
  async function look(i) {
    now = (i + list.length) % list.length; const c = list[now]; q("header span").textContent = `${now + 1} of ${list.length}`; q("footer b").textContent = `${name(c)} ${c.dataset.id}`; q("footer p").textContent = c.dataset.use; q(".more").textContent = [c.dataset.avoid && "Keep in mind: " + c.dataset.avoid, c.dataset.sound && "Sound: " + c.dataset.sound, "flash" in c.dataset && "This one flashes. Press the picture to play it once."].filter(Boolean).join(" "); q(".snd").hidden = !("loud" in c.dataset); q(".add").setAttribute("aria-pressed", kept.includes(c.dataset.id)); q(".add").textContent = kept.includes(c.dataset.id) ? "Shortlisted" : "Shortlist";
    try { const src = await clip(c); if (list[now] !== c || !box.open) return; film.src = src; film.loop = !("flash" in c.dataset); if (!still.matches && film.loop) await film.play(); clip(list[(now + 1) % list.length]).catch(() => { }); } catch (e) { if (e && e.name !== "AbortError" && list[now] === c) q("header span").textContent = "This clip did not load. Try again."; }
  }
  cards.forEach(c => c.addEventListener("click", () => { rest(); list = cards.filter(x => x.offsetParent); box.showModal(); look(list.indexOf(c)); }));
  q(".snd").onclick = e => { film.muted = !film.muted; e.currentTarget.setAttribute("aria-pressed", !film.muted); e.currentTarget.textContent = film.muted ? "Sound" : "Sound on"; film.currentTime = 0; film.play(); };
  q(".x").onclick = () => box.close(); q(".prev").onclick = () => look(now - 1); q(".next1").onclick = () => look(now + 1);
  const add = () => { const id = list[now].dataset.id; kept = kept.includes(id) ? kept.filter(x => x !== id) : [...kept, id]; paint(); q(".add").setAttribute("aria-pressed", kept.includes(id)); q(".add").textContent = kept.includes(id) ? "Shortlisted" : "Shortlist"; }; q(".add").onclick = add;
  film.onclick = () => (film.paused ? film.play() : film.pause());
  box.addEventListener("keydown", e => { if (e.key === "ArrowRight") look(now + 1); else if (e.key === "ArrowLeft") look(now - 1); else if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); film.onclick(); } });
  box.addEventListener("close", () => { film.pause(); film.removeAttribute("src"); film.load(); list[now].focus({ preventScroll: false }); });
  /* one film at a time */
  const films = all(".films video"); films.forEach(v => { const b = v.nextElementSibling; b.addEventListener("click", () => { b.hidden = true; v.controls = true; v.play(); v.focus(); }); }); films.forEach(v => v.addEventListener("play", () => films.forEach(o => o !== v && o.pause()))); addEventListener("hashchange", () => { films.forEach(v => v.pause()); rest(); });
  paint();
})();
