// Coloca a foto de capa (fotoCapa em conteudo.js) no espaço reservado.
if (C.fotoCapa) {
  const img = el("img");
  img.src = C.fotoCapa;
  img.alt = "Foto de capa";
  document.querySelector(".capa .foto").replaceChildren(img);
}
