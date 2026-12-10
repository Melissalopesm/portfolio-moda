// Extras da capa: foto e atalhos para as coleções.
const moldura = document.querySelector(".foto");
if (C.fotoCapa) {
  const foto = el("img");
  foto.src = C.fotoCapa;
  foto.alt = "Foto de capa";
  moldura.replaceChildren(foto);
}
const cores = ["var(--t1, #8fb82e)", "var(--t2, #a45fbe)", "var(--t3, #f07a52)"];
document.querySelectorAll(".colecao").forEach((secao, i) => {
  secao.id = "colecao-" + (i + 1);
  const a = el("a");
  a.href = "#" + secao.id;
  const bola = el("i");
  bola.style.setProperty("--c", cores[i % cores.length]);
  a.append(bola, C.colecoes[i].nome);
  document.querySelector(".atalhos").append(a);
});
