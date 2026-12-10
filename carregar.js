// Busca o conteúdo salvo pela administração e só então monta o site.
(async () => {
  const { supabaseUrl, supabaseKey } = window.CONFIG;
  if (supabaseUrl) {
    try {
      const r = await fetch(supabaseUrl + "/rest/v1/conteudo?id=eq.1&select=dados", {
        headers: { apikey: supabaseKey },
        signal: AbortSignal.timeout(5000)
      });
      const linhas = r.ok ? await r.json() : [];
      if (linhas[0]) Object.assign(window.CONTEUDO, linhas[0].dados);
    } catch (e) {
      console.warn("Não foi possível buscar o conteúdo salvo.", e);
    }
  }
  for (const nome of ["app.js", "moderno.js", "costura.js", "menu.js"]) {
    const s = document.createElement("script");
    s.src = nome;
    s.async = false;
    document.body.append(s);
  }
})();
