// Elementos de costura do modelo moderno (desenhos em linha, feitos aqui mesmo).
const DESENHOS = {
  tesoura: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.8 21 18M8.5 16.2 21 6"/>',
  cabide: '<path d="M12 8V7a2 2 0 1 0-2-2M12 8l9 8a1.5 1.5 0 0 1-1 2.6H4A1.5 1.5 0 0 1 3 16z"/>',
  lapis: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
  molde: '<path d="M8 3h8l1 5 3 2-2 11H6L4 10l3-2zM12 6v12M10 16l2 2 2-2"/>',
  agulha: '<path d="M4 20 17 7M17 7a2.2 2.2 0 1 0 3-3 2.2 2.2 0 0 0-3 3M19 5c4 6-3 8-5 11s2 5 6 3"/>',
  lavar: '<path d="M3 7l2 12h14l2-12M3 11c3-2 6 2 9 0s6 2 9 0"/>',
  passar: '<path d="M3 18h18v-6c0-3-3-5-7-5H8M3 18c0-4 4-6 8-6h10"/>',
  secar: '<rect x="4" y="4" width="16" height="16"/><circle cx="12" cy="12" r="6"/>'
};
function icone(nome, classe) {
  const caixa = document.createElement("div");
  caixa.innerHTML = '<svg class="ic ' + (classe || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + DESENHOS[nome] + "</svg>";
  return caixa.firstChild;
}
function botaozinho(classe) {
  const b = el("span", "botaozinho " + (classe || ""));
  b.setAttribute("aria-hidden", "true");
  b.append(el("i"), el("i"), el("i"), el("i"));
  return b;
}

// Topo
const topo = document.querySelector(".topo");
const marca = topo.querySelector(".marca");
const nome = el("span", "", C.nome);
nome.append(el("small", "", "estilo & moda"));
marca.replaceChildren(botaozinho(), nome);
const iconesMenu = ["cabide", "tesoura", "agulha"];
topo.querySelectorAll("nav a").forEach((a, i) => { if (iconesMenu[i]) a.prepend(icone(iconesMenu[i])); });
topo.querySelector('nav a[href="#contato"]').remove();
const chamar = el("a", "chamar", "Fale comigo");
chamar.href = "#contato";
const progresso = el("div", "progresso");
const barra = el("i");
progresso.append(barra);
topo.append(chamar, progresso);
addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  barra.style.transform = "scaleX(" + (total > 0 ? scrollY / total : 0) + ")";
}, { passive: true });

// Capa: fio com agulha, botões soltos e etiqueta na foto
const capa = document.querySelector(".capa");
const fio = document.createElement("div");
fio.innerHTML = '<svg class="fio" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M-10 210C150 40 260 330 430 190S640 20 760 140s160 90 260-60"/></svg>';
capa.prepend(fio.firstChild);
capa.append(botaozinho("solto um"), botaozinho("solto dois"));
const foto = capa.querySelector(".foto");
const moldura = el("div", "moldura");
foto.before(moldura);
const etiqueta = el("div", "etiqueta", "Formação SENAI");
etiqueta.prepend(icone("agulha"));
moldura.append(foto, etiqueta);

// Linhas de corte
[["#processo", "corte aqui"], ["#sobre", "dobra do tecido"]].forEach(([alvo, texto]) => {
  const linha = el("div", "corte");
  linha.setAttribute("aria-hidden", "true");
  linha.append(icone("tesoura"), texto);
  document.querySelector(alvo).before(linha);
});

// Ícones do processo, cabide e símbolos de etiqueta no rodapé
const etapas = ["lapis", "agulha", "molde", "cabide"];
document.querySelectorAll(".passos li").forEach((li, i) => li.prepend(icone(etapas[i % etapas.length])));
document.querySelector(".sobre").append(icone("cabide", "cabide"));
const cuidados = el("div", "cuidados");
cuidados.append(icone("lavar"), icone("passar"), icone("secar"), icone("tesoura"));
document.querySelector("footer").append(cuidados);
