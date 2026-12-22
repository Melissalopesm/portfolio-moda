// Cartões dos projetos, estudo de caso, estamparia e backstage.
// Cada parte só aparece no site quando tem conteúdo. Tudo é preenchido em admin.html.
(() => {
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const tem = v => Array.isArray(v) ? v.length > 0 : !!v;

  function fotos(lista, nome, classe) {
    const g = el("div", "p-fotos" + (classe ? " " + classe : ""));
    lista.forEach((url, i) => {
      const a = el("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.title = "Abrir em tamanho real";
      const im = el("img"); im.src = url; im.alt = nome + " " + (i + 1); im.loading = "lazy";
      a.append(im); g.append(a);
    });
    return g;
  }

  // Um bloco (título + texto e/ou fotos) só entra se tiver alguma coisa.
  function bloco(alvo, titulo, texto, lista, classe) {
    if (!tem(texto) && !tem(lista)) return;
    const b = el("div", "p-bloco");
    b.append(el("h3", "", titulo));
    if (texto) b.append(el("p", "", texto));
    if (tem(lista)) b.append(fotos(lista, titulo, classe));
    alvo.append(b);
  }

  function secao(etiqueta, titulo, montar) {
    const s = el("section", "projeto"), corpo = el("div");
    montar(corpo);
    if (!corpo.children.length) return;
    s.append(el("span", "p-etiqueta", etiqueta), el("h2", "", titulo || etiqueta), corpo);
    document.getElementById("projetos").append(s);
  }

  // Um cartão por projeto, no começo de "Coleções".
  function cartoes(C) {
    const todos = PROJETOS.visiveis(C);
    if (!todos.length) return;
    const caixa = el("div", "cartoes"), grade = el("div", "cartoes-grade");
    todos.forEach(p => {
      const a = el("a", "cartao"); a.href = PROJETOS.endereco(p);
      const imagem = p.cartao || p.capa;
      if (imagem) { const im = el("img"); im.src = imagem; im.alt = ""; im.loading = "lazy"; a.append(im); }
      a.append(el("strong", "", p.titulo), el("span", "", PROJETOS.frase(p)));
      grade.append(a);
    });
    caixa.append(el("h2", "", "Projetos autorais"), grade);
    document.getElementById("colecoes").prepend(caixa);
    if (location.hash === "#colecoes") document.getElementById("colecoes").scrollIntoView();
  }

  window.montarProjetos = C => {
    cartoes(C);

    const e = C.estudo || {};
    secao("Estudo de caso", e.titulo, c => {
      bloco(c, "O problema", e.problema);
      bloco(c, "O que eu fiz", e.acao);
      bloco(c, "O que mudou", e.resultado);
      bloco(c, "Registros", "", e.fotos);
    });

    secao("Estamparia", "Estampas autorais", c => (C.estampas || []).forEach(x => {
      bloco(c, x.nome || "Estampa", x.texto, [...(x.rapport || []), ...(x.variacoes || [])]);
    }));

    const b = C.backstage || {};
    secao("Backstage", "Bastidores de desfile", c => {
      if (tem(b.fotos)) bloco(c, "Fotos", b.creditos, b.fotos);
    });
  };
})();
