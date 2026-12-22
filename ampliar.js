// Abre as imagens por cima da própria página, sem nova aba.
(() => {
  const estilo = document.createElement("style");
  estilo.textContent = `
.ampliada { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: rgb(20 8 12 / .94); overflow: auto; overscroll-behavior: contain; }
.ampliada[open] { display: flex; }
.ampliada::backdrop { background: transparent; }
.ampliada img { display: block; margin: auto; max-width: calc(100% - 24px); max-height: calc(100% - 100px); background: #fff; cursor: zoom-in; }
.ampliada.perto img { max-width: none; max-height: none; width: max(200%, 900px); margin: 72px auto auto 0; cursor: zoom-out; }
.ampliada button { position: fixed; top: 12px; right: 12px; min-height: 48px; padding: 0 22px; border: 0; border-radius: 24px; background: #f5f7ed; color: #87003a; font: 600 16px "Inter Tight", Arial, sans-serif; cursor: pointer; }
html:has(.ampliada[open]) { overflow: hidden; }`;
  const janela = document.createElement("dialog"), img = document.createElement("img"), fechar = document.createElement("button");
  janela.className = "ampliada"; janela.setAttribute("aria-label", "Imagem ampliada");
  fechar.type = "button"; fechar.textContent = "Fechar ✕";
  janela.append(fechar, img);
  document.head.append(estilo); document.body.append(janela);
  fechar.onclick = () => janela.close();
  img.onclick = () => janela.classList.toggle("perto");
  janela.onclick = e => { if (e.target === janela) janela.close(); };
  document.addEventListener("click", e => {
    const link = e.target.closest("a"), foto = link && link.querySelector(":scope > img");
    if (!foto || e.ctrlKey || e.metaKey || e.shiftKey || !/\.(jpe?g|png|webp|svg)(\?|$)/i.test(link.href)) return;
    e.preventDefault();
    img.src = link.href; img.alt = foto.alt;
    janela.classList.remove("perto"); janela.showModal(); janela.scrollTo(0, 0);
  });
})();
