// Monta a página de um projeto com o que está salvo no painel.
(async () => {
  const { supabaseUrl, supabaseKey } = window.CONFIG;
  if (supabaseUrl) {
    try {
      const r = await fetch(supabaseUrl + "/rest/v1/conteudo?id=eq.1&select=dados", { headers: { apikey: supabaseKey }, signal: AbortSignal.timeout(8000) });
      const linhas = r.ok ? await r.json() : [];
      if (linhas[0]) Object.assign(window.CONTEUDO, linhas[0].dados);
    } catch (e) { console.warn("Não foi possível buscar o conteúdo salvo.", e); }
  }
  montarPagina(window.CONTEUDO, document.body.dataset.projeto || new URLSearchParams(location.search).get("p"));
})();

function montarPagina(C, chave) {
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const main = document.querySelector("main"), rodape = document.querySelector("footer .w");
  const todos = (C.projetos || []).filter(p => p.titulo);
  const p = todos.find(x => PROJETOS.chave(x) === chave);
  document.querySelectorAll("[data-nome]").forEach(e => e.textContent = C.nome);
  main.replaceChildren();

  const botao = (texto, href, classe) => { const a = el("a", "bt" + (classe ? " " + classe : ""), texto); a.href = href; return a; };
  const titulo = el("h2", "", "Vamos criar?");
  const email = C.contato && C.contato.email;
  rodape.replaceChildren(titulo,
    ...todos.filter(x => x !== p).map(x => botao("Ver " + x.titulo, PROJETOS.endereco(x), "a")),
    ...(email ? [botao(email, "mailto:" + email)] : []),
    botao("Voltar às coleções", "./#colecoes"));

  if (!p) {
    const s = el("section", "w"), f = el("div", "folha m");
    f.append(el("h2", "", "Projeto não encontrado"), el("p", "", "Não foi possível carregar este projeto agora."));
    s.append(f); main.append(s); return;
  }
  document.title = p.titulo + " · " + C.nome;
  document.querySelector('meta[name="description"]').content = PROJETOS.frase(p);

  // Capa
  const w = el("div", "w"), pasta = el("div", "pasta"), capa = el("div", "capa"), texto = el("div");
  texto.append(el("h1", "", p.titulo), el("p", "", PROJETOS.frase(p)));
  capa.append(texto);
  if (p.capa) { const im = el("img"); im.src = p.capa; im.alt = "Capa de " + p.titulo; capa.classList.add("com-foto"); capa.append(im); }
  pasta.append(el("span", "aba", "Projeto autoral"), capa); w.append(pasta);
  const fita = el("div", "fita"); fita.setAttribute("aria-hidden", "true");
  main.append(w, fita);

  // Cada folha alterna a cor, como na referência.
  let n = 0;
  const folha = (nome, ...filhos) => {
    const s = el("section", "w"), f = el("div", "folha" + (n++ % 2 ? "" : " m"));
    if (nome) f.append(el("h2", "", nome));
    f.append(...filhos); s.append(f); main.append(s);
  };
  const grade = (lista, colunas, formato) => {
    const g = el("div", "g g" + colunas);
    lista.forEach((url, i) => {
      // Legenda no formato "Título | descrição".
      const [nome, ...resto] = String((p.legendas || {})[url] || "").split("|").map(x => x.trim());
      const fig = el("figure"), a = el("a", "foto " + formato), im = el("img");
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.title = "Abrir em tamanho real";
      im.src = url; im.alt = (nome || p.titulo + " " + (i + 1)); im.loading = "lazy";
      a.append(im); fig.append(a);
      if (nome || resto.length) { const c = el("figcaption"); if (nome) c.append(el("b", "", nome)); c.append(resto.join(" | ")); fig.append(c); }
      g.append(fig);
    });
    return g;
  };
  const colunas = l => l.length === 4 ? 4 : 3;
  // Seção de fotos: sem foto, não aparece.
  const fotos = (nome, lista, formato, cols, texto) => {
    if (!lista || !lista.length) return;
    folha(nome, ...(texto ? [el("p", "", texto)] : []), grade(lista, cols || colunas(lista), formato));
  };

  if (p.briefing || p.publico) {
    const duo = el("div", "duo");
    [["Conceito", p.briefing], ["Para quem", p.publico]].forEach(([nome, t]) => {
      if (!t) return;
      const d = el("div"); d.append(el("h3", "", nome), el("p", "", t)); duo.append(d);
    });
    folha("", duo);
  }
  fotos("Pesquisa", p.moodboard, "h", 3);

  const cores = [...String(p.cores || "").matchAll(/([^#,;\n]*)#([0-9a-f]{6})\b/gi)];
  if (cores.length || p.tecidosTexto || (p.tecidos || []).length) {
    const partes = [];
    if (cores.length) {
      const faixa = el("div", "cores");
      cores.forEach(([, nome, hex]) => {
        const q = el("div"), [r, g, b] = [0, 2, 4].map(i => parseInt(hex.substr(i, 2), 16));
        q.style.background = "#" + hex;
        q.style.color = r * .299 + g * .587 + b * .114 > 140 ? "#2b1d14" : "#fff";
        if (nome.trim()) q.append(el("span", "", nome.trim()));
        q.append(el("span", "", "#" + hex.toUpperCase()));
        faixa.append(q);
      });
      partes.push(faixa);
    }
    if (p.tecidosTexto) partes.push(el("h3", "", "Tecidos"), el("p", "", p.tecidosTexto));
    if ((p.tecidos || []).length) partes.push(grade(p.tecidos, colunas(p.tecidos), "q"));
    folha("Cores e tecidos", ...partes);
  }

  fotos("Croquis", p.croquis, "d");
  fotos("Looks", p.final, "");
  fotos("Desenho técnico", p.desenho, "q d", 3);
  fotos("Ficha técnica", p.ficha, "inteira", 1);
  fotos("Mapa de aviamentos", p.aviamentos, "q", 3);
  fotos("Do risco à peça piloto", p.provas, "q", colunas(p.provas || []), p.ajustes);
}
