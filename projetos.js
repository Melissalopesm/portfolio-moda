// Projetos completos, estudo de caso, estamparia e backstage.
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

  window.montarProjetos = C => {
    (C.projetos || []).forEach((p, i) => secao("Projeto " + String(i + 1).padStart(2, "0"), p.titulo, c => {
      bloco(c, "Briefing e público", [p.briefing, p.publico && "Público: " + p.publico].filter(Boolean).join("\n\n"));
      bloco(c, "Moodboard", "", p.moodboard);
      const cores = String(p.cores || "").match(/#[0-9a-f]{6}\b/gi) || [];
      if (cores.length || tem(p.tecidos) || tem(p.tecidosTexto)) {
        bloco(c, "Cartela de cores e tecidos", p.tecidosTexto || " ", p.tecidos);
        const faixa = el("div", "p-cores");
        cores.forEach(cor => { const q = el("span", "", cor.toUpperCase()); q.style.setProperty("--amostra", cor); faixa.append(q); });
        if (cores.length) c.lastChild.querySelector("h3").after(faixa);
      }
      bloco(c, "Croquis", "", p.croquis);
      bloco(c, "Desenho técnico · frente e costas", "", p.desenho, "inteira");
      bloco(c, "Ficha técnica", "", p.ficha, "ficha");
      bloco(c, "Protótipo, provas e ajustes", p.ajustes, p.provas);
      bloco(c, "Peça final", "", p.final);
    }));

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
