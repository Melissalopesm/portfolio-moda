// Foto de capa (fotoCapa em conteudo.js) no primeiro espaço de destaque.
if (C.fotoCapa) {
  const fotos = document.querySelectorAll(".capa .foto");
  const alvo = fotos.length === 3 ? fotos[1] : fotos[0];
  const img = el("img");
  img.src = C.fotoCapa;
  img.alt = "Foto de capa";
  alvo.replaceChildren(img);
}
