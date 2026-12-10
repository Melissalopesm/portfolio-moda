const C = window.CONTEUDO;

function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto) e.textContent = texto;
  return e;
}

// Sem foto, a peça aparece como uma amostra de tecido na cor da coleção.
function visual(peca) {
  if (peca.imagem) {
    const img = el("img");
    img.src = peca.imagem;
    img.alt = peca.nome;
    img.loading = "lazy";
    return img;
  }
  const amostra = el("div", "amostra");
  amostra.setAttribute("aria-hidden", "true");
  return amostra;
}

document.querySelectorAll("[data-texto]").forEach(e => e.textContent = C[e.dataset.texto]);
document.title = C.nome + " · " + C.titulo;
document.getElementById("ano").textContent = new Date().getFullYear();

const lupa = document.getElementById("lupa");
lupa.querySelector(".fechar").addEventListener("click", () => lupa.close());
lupa.addEventListener("click", e => { if (e.target === lupa) lupa.close(); });

function ampliar(peca, colecao, miniatura) {
  lupa.style.setProperty("--cor", colecao.cor);
  lupa.style.setProperty("--tinta", colecao.texto);
  lupa.querySelector(".quadro").replaceChildren(visual(peca));
  const amostra = lupa.querySelector(".amostra");
  if (amostra) {
    const estilo = getComputedStyle(miniatura);
    amostra.style.backgroundImage = estilo.backgroundImage;
    amostra.style.backgroundColor = estilo.backgroundColor;
  }
  lupa.querySelector("figcaption").textContent = peca.nome + " · " + colecao.nome;
  lupa.showModal();
}

for (const colecao of C.colecoes) {
  const secao = el("section", "colecao");
  secao.style.setProperty("--cor", colecao.cor);
  secao.style.setProperty("--tinta", colecao.texto);

  const cabeca = el("div", "cabeca");
  cabeca.append(
    el("p", "kicker", colecao.ano),
    el("h2", "", colecao.nome),
    el("p", "", colecao.descricao),
    el("p", "materiais", colecao.materiais)
  );

  const grade = el("div", "grade");
  for (const peca of colecao.pecas) {
    const botao = el("button", "peca");
    botao.type = "button";
    botao.append(visual(peca), el("span", "", peca.nome));
    botao.addEventListener("click", () => ampliar(peca, colecao, botao.firstChild));
    grade.append(botao);
  }

  secao.append(cabeca, grade);
  document.getElementById("colecoes").append(secao);
}

for (const p of C.processo) {
  const li = el("li");
  li.append(el("h3", "", p.passo), el("p", "", p.texto));
  document.getElementById("passos").append(li);
}

const { email, instagram, whatsapp } = C.contato;
const links = [
  email && ["E-mail", "mailto:" + email],
  instagram && ["Instagram", "https://instagram.com/" + instagram],
  whatsapp && ["WhatsApp", "https://wa.me/" + whatsapp]
].filter(Boolean);
const caixa = document.getElementById("links");
if (!links.length) caixa.append(el("p", "", "Preencha seus contatos em conteudo.js."));
for (const [nome, url] of links) {
  const a = el("a", "botao", nome);
  a.href = url;
  a.rel = "noopener";
  caixa.append(a);
}
