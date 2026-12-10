// Menu: nome à esquerda e botão que abre as opções em letras grandes.
(() => {
  const barra = document.querySelector(".topo");
  const marca = barra.querySelector(".marca");
  marca.textContent = C.nome;

  const botao = el("button", "abre");
  botao.type = "button";
  botao.setAttribute("aria-controls", "painel");
  const rotulo = el("span", "", "Menu");
  botao.append(icone("tesoura"), rotulo);

  const painel = el("div", "painel");
  painel.id = "painel";
  painel.hidden = true;
  const lista = el("nav");
  [["Coleções", "#colecoes"], ["Processo", "#processo"], ["Sobre", "#sobre"], ["Contato", "#contato"]].forEach(([nome, alvo]) => {
    const a = el("a", "", nome);
    a.href = alvo;
    a.addEventListener("click", () => abrir(false));
    lista.append(a);
  });
  painel.append(lista);

  function abrir(sim) {
    painel.hidden = !sim;
    botao.setAttribute("aria-expanded", sim);
    rotulo.textContent = sim ? "Fechar" : "Menu";
    document.body.classList.toggle("menu-aberto", sim);
  }
  botao.addEventListener("click", () => abrir(painel.hidden));
  marca.addEventListener("click", () => abrir(false));
  addEventListener("keydown", e => { if (e.key === "Escape") abrir(false); });

  barra.querySelector("nav").remove();
  barra.querySelector(".chamar").remove();
  barra.append(botao);
  barra.after(painel);
  abrir(false);
})();
