// Capa: frase em duas linhas, foto (fotoCapa) e fita métrica.
const titulo = document.querySelector(".capa h1");
const palavras = C.chamada.split(" ");
const meio = Math.ceil(palavras.length / 2);
titulo.replaceChildren(el("span", "", palavras.slice(0, meio).join(" ")), " ", el("span", "", palavras.slice(meio).join(" ")));

if (C.fotoCapa) {
  const img = el("img");
  img.src = C.fotoCapa;
  img.alt = "Foto de capa";
  document.querySelector(".foto").replaceChildren(img);
}

// Duas voltas iguais para o movimento não ter emenda.
for (let volta = 0; volta < 2; volta++) {
  for (let n = 1; n <= 40; n++) document.querySelector(".trilho").append(el("div", "cm", String(n)));
}

// As amostras provisórias alternam entre os tons da marca.
const tons = ["#436436", "#c84c09", "#6b8f2e"];
document.querySelectorAll(".colecao").forEach((s, i) => s.style.setProperty("--cor", tons[i % tons.length]));
