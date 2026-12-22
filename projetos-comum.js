// Regras usadas pela página inicial, pelas páginas de projeto e pelo painel.
window.PROJETOS = {
  slug: t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  chave: p => p.slug || window.PROJETOS.slug(p.titulo),
  // Projetos com página de endereço próprio; os demais abrem em projeto.html?p=nome.
  endereco: p => {
    const s = window.PROJETOS.chave(p);
    return ["feira-de-domingo", "drama-domestico", "armarinho"].includes(s) ? s + ".html" : "projeto.html?p=" + encodeURIComponent(s);
  },
  // Com "Mostrar no site" desmarcado no painel, o projeto some para os visitantes.
  visiveis: C => (C.projetos || []).filter(p => p.titulo && p.mostrar !== false),
  frase: p => p.frase || (String(p.briefing || "").match(/^.*?[.!?](\s|$)/) || [p.briefing || ""])[0].trim()
};
