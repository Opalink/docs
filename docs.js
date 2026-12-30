(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
  const pages = $("main > article"), menu = document.getElementById("menu");
  const close = () => { root.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); menu.textContent = "Menu"; };
  function show(first) {
    const id = decodeURIComponent(location.hash.slice(1)) || "start", el = document.getElementById(id);
    const page = el && el.closest("main > article") || (first ? pages[0] : null);
    if (!page) return;
    pages.forEach(p => (p.hidden = p !== page));
    $("#nav a").forEach(a => a.getAttribute("href") === "#" + page.id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    document.title = (page.id === "start" || page.id === "enterprise" ? "" : page.querySelector("h1").textContent + " | ") + (page.id.startsWith("ent") ? "Opalink Enterprise" : "Opalink brand system");
    close();
    if (el && el !== page) el.scrollIntoView({ block: "center" }); else scrollTo(0, 0);
    window.OpalinkGradient && OpalinkGradient.scan(page);
  }
  addEventListener("hashchange", () => show());
  menu.onclick = () => { const o = root.classList.toggle("open"); menu.setAttribute("aria-expanded", o); menu.textContent = o ? "Close" : "Menu"; };
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  document.addEventListener("click", async e => {
    const b = e.target.closest(".copy,[data-copy]"); if (!b) return;
    const text = b.dataset.copy || b.parentElement.querySelector("pre").textContent, label = b.dataset.copy ? b.querySelector("code") : b, was = b.dataset.copy || "Copy";
    let ok = true; try { await navigator.clipboard.writeText(text); } catch { ok = false; }
    label.textContent = ok ? "Copied" : "Press and hold to copy"; setTimeout(() => (label.textContent = was), 1400);
  });
  show(true);
})();
