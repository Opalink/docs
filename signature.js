/* Fills in the signature from the code block on the same page, shows it, and copies it as formatted text. */
(() => {
  const form = document.getElementById("signature-form"); if (!form) return;
  const code = document.querySelector("#signature .term.html code").textContent.replace(/\n\s*/g, "");
  const view = document.getElementById("signature-view"), say = form.querySelector(".say");
  const safe = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const value = (n, blank) => form.elements[n].value.trim() || (blank ? form.elements[n].placeholder : "");
  const make = blank => code.replaceAll("[Name]", safe(value("person", blank))).replaceAll("[Role]", safe(value("role", blank))).replaceAll("[Email]", safe(value("address", blank)));
  const show = () => { view.innerHTML = make(true).replace("https://docs.opalink.ai/", ""); };
  form.addEventListener("input", () => { say.textContent = ""; show(); });
  view.addEventListener("click", e => e.preventDefault());
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const html = make(false), text = [value("person"), value("role"), value("address"), "www.opalink.ai"].join("\n"); let ok = false;
    const put = ev => { ev.clipboardData.setData("text/html", html); ev.clipboardData.setData("text/plain", text); ev.preventDefault(); };
    document.addEventListener("copy", put); const range = document.createRange(), sel = getSelection();
    range.selectNodeContents(view); sel.removeAllRanges(); sel.addRange(range);
    try { ok = document.execCommand("copy"); } catch {}
    document.removeEventListener("copy", put); sel.removeAllRanges();
    if (!ok) try { await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([text], { type: "text/plain" }) })]); ok = true; } catch {}
    say.textContent = ok ? "Copied. Paste it into your signature settings." : "Your browser blocked the copy. Try another browser.";
  });
  show();
})();
