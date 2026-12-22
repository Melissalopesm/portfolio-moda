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
  const todos = PROJETOS.visiveis(C);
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
  document.body.dataset.tema = PROJETOS.chave(p);

  // Abertura: toldo, gavetas de botões ou cena desenhada, título e assinatura.
  const cena = document.body.dataset.tema === "drama-domestico";
  const arte = el("div", "arte"); arte.setAttribute("aria-hidden", "true");
  const abre = el("div", "w abre"), texto = el("div"), assina = el("div", "assina");
  assina.append(el("p", "", PROJETOS.frase(p)), el("p", "", C.nome + "\nProjeto autoral"));
  texto.append(el("h1", "", p.titulo), assina); abre.append(texto);
  if (p.capa && !cena) { const im = el("img"); im.src = p.capa; im.alt = "Capa de " + p.titulo; abre.classList.add("com-foto"); abre.append(im); }
  // Fita métrica numerada.
  const fita = el("div", "fita"); fita.setAttribute("aria-hidden", "true");
  for (let v = 0; v < 2; v++) for (let n = 1; n <= 40; n++) fita.append(el("span", "", String(n)));
  if (cena && p.capa) { const im = el("img", "cena"); im.src = p.capa; im.alt = ""; main.append(im); }
  else main.append(arte);
  main.append(abre, fita);

  const banda = (classe, nome, ...filhos) => {
    const s = el("section", "banda" + (classe ? " " + classe : "")), w = el("div", "w");
    if (nome) w.append(el("h2", "", nome));
    w.append(...filhos); s.append(w); main.append(s);
  };
  // Legenda no formato "Título | linha | linha".
  const grade = (lista, classe, formato, numerar) => {
    const g = el("div", "g " + classe);
    lista.forEach((url, i) => {
      const [nome, ...resto] = String((p.legendas || {})[url] || (lista === p.final && tem(p.looks) && p.looks[i] ? "Look " + (i + 1) + "|" + p.looks[i] : "")).split("|").map(x => x.trim());
      const fig = el("figure"), a = el("a", "foto " + formato), im = el("img");
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.title = "Abrir em tamanho real";
      im.src = url; im.alt = nome || p.titulo + " " + (i + 1); im.loading = "lazy";
      a.append(im); fig.append(a);
      if (nome) {
        const c = el("figcaption");
        c.append(el("b", "", (numerar ? i + 1 + ". " : "") + nome), ...resto.map(t => el("span", "", t)));
        fig.append(c);
      }
      g.append(fig);
    });
    return g;
  };
  const tem = l => l && l.length > 0;
  // Seção de fotos: sem foto, não aparece.
  const fotos = (nome, lista, classe, formato, fundo, numerar) => {
    if (tem(lista)) banda(fundo, nome, grade(lista, classe, formato, numerar));
  };

  if (p.destaque || p.briefing || p.publico) {
    const duo = el("div", "duo"), col = el("div");
    // Sem frase de destaque, Conceito e Para quem ficam lado a lado.
    if (p.destaque) duo.append(el("h2", "", p.destaque));
    [["Conceito", p.briefing], ["Para quem", p.publico]].forEach(([nome, t]) => {
      if (!t) return;
      const d = el("div"); d.append(el("h3", "", nome), el("p", "", t)); (p.destaque ? col : duo).append(d);
    });
    if (p.destaque) duo.append(col);
    banda("escura", "", duo);
  }
  fotos("Moodboard", p.moodboard, "mosaico", "q");

  const cores = [...String(p.cores || "").matchAll(/([^#,;\n]*)#([0-9a-f]{6})\b/gi)];
  if (cores.length || p.tecidosTexto || tem(p.tecidos)) {
    const partes = [], carretel = document.body.dataset.tema === "armarinho";
    if (cores.length) {
      const faixa = el("div", carretel ? "carreteis" : "cores");
      cores.forEach(([, nome, hex]) => {
        const q = el("div"), [r, g, b] = [0, 2, 4].map(i => parseInt(hex.substr(i, 2), 16));
        if (carretel) { const i = el("i"); i.style.setProperty("--cor", "#" + hex); q.append(i); }
        else { q.style.background = "#" + hex; q.style.color = r * .299 + g * .587 + b * .114 > 140 ? "#2b1d14" : "#fff"; }
        if (nome.trim()) q.append(el("b", "", nome.trim()));
        q.append(el("span", "", "#" + hex.toUpperCase()));
        faixa.append(q);
      });
      partes.push(faixa);
    }
    if (p.tecidosTexto) partes.push(el("h3", "", "Tecidos"), el("p", "", p.tecidosTexto));
    if (tem(p.tecidos)) { const g = grade(p.tecidos, "c4", "q"); g.style.marginTop = "30px"; partes.push(g); }
    banda("branca", carretel ? "Cores e materiais" : "Cores e tecidos", ...partes);
  }

  // Sem foto dos looks, ficam só os nomes, numerados.
  if (!tem(p.final) && tem(p.looks)) {
    const l = el("ol", "looks");
    p.looks.forEach((nome, i) => { const li = el("li"); li.append(el("b", "", "Look " + (i + 1)), el("span", "", nome)); l.append(li); });
    banda("", "Looks", l);
  }
  // Na cena desenhada, as estampas aparecem repetidas, como tecido.
  if (cena && tem(p.estampa)) {
    const g = el("div", "g tres");
    p.estampa.forEach((url, i) => {
      const nome = (p.legendas || {})[url] || "Estampa " + (i + 1);
      const fig = el("figure"), a = el("a", "ladrilho"), im = el("img");
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.title = "Abrir em tamanho real";
      a.style.backgroundImage = 'url("' + url + '")';
      if (!/\.svg$/i.test(url)) a.style.backgroundSize = "280px auto";
      im.src = url; im.alt = "Estampa " + nome;
      a.append(im); fig.append(a, el("figcaption", "", nome)); g.append(fig);
    });
    banda("", p.estampaNome || "Estampas", ...(p.estampaTexto ? [el("p", "antes", p.estampaTexto)] : []), g);
  } else if (tem(p.estampa)) {
    const g = grade(p.estampa, p.estampa.length === 3 ? "tres" : "c1", "inteira");
    banda("", p.estampaNome || "Estampa", ...(p.estampaTexto ? [el("p", "antes", p.estampaTexto)] : []), g);
  }
  fotos("Croquis", p.croquis, p.croquis && p.croquis.length === 4 ? "c4" : "", "d");
  fotos("Looks", p.final, p.final && p.final.length === 4 ? "c4" : "", "", "branca");
  fotos("Mapa de coleção", p.mapa, "c5", "d");
  fotos("Desenho técnico", p.desenho, "c2", "d");

  if (tem(p.ficha)) {
    const caixa = el("div", "ficha"), lado = el("div");
    lado.append(el("h2", "", "Ficha técnica"), el("p", "", p.fichaTexto || ""));
    caixa.append(lado, grade(p.ficha, "c1", "inteira"));
    banda("escura", "", caixa);
  }
  fotos("Mapa de aviamentos", p.aviamentos, "", "q", "branca");
  if (tem(p.provas)) {
    banda("", "Do risco à peça piloto", ...(p.ajustes ? [el("p", "", p.ajustes)] : []), grade(p.provas, "c4", "", true));
  }

  // Rodapé com o nome, os outros projetos e o e-mail.
  const linha = el("div", "linha"); linha.append(...[...rodape.querySelectorAll("a")]);
  rodape.replaceChildren(el("h2", "", C.nome), linha, el("p", "", C.titulo || ""));
}
