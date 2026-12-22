const $ = id => document.getElementById(id);
let banco, dados, publicadas = [];

function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto) e.textContent = texto;
  return e;
}
const avisar = texto => { $("aviso").textContent = texto; };

function campo(rotulo, objeto, chave, longo) {
  const caixa = el("label", "", rotulo);
  const entrada = el(longo ? "textarea" : "input");
  entrada.value = objeto[chave] || "";
  entrada.addEventListener("input", () => { objeto[chave] = entrada.value.trim(); });
  caixa.append(entrada);
  return caixa;
}

// Caixa de marcar; sem nada salvo, começa marcada.
function marcar(rotulo, objeto, chave) {
  const caixa = el("label", "marcar"), entrada = el("input");
  entrada.type = "checkbox";
  entrada.checked = objeto[chave] !== false;
  entrada.addEventListener("change", () => { objeto[chave] = entrada.checked; });
  caixa.append(entrada, rotulo);
  return caixa;
}

function botao(texto, acao) {
  const b = el("button", "claro", texto);
  b.type = "button";
  b.addEventListener("click", acao);
  return b;
}

// Reduz a foto antes de enviar. Redesenhar também remove a localização gravada pelo celular.
async function reduzir(arquivo, maximo = 1600) {
  const imagem = await createImageBitmap(arquivo, { imageOrientation: "from-image" });
  const escala = Math.min(1, maximo / Math.max(imagem.width, imagem.height));
  const tela = el("canvas");
  tela.width = Math.round(imagem.width * escala);
  tela.height = Math.round(imagem.height * escala);
  const pincel = tela.getContext("2d");
  pincel.fillStyle = "#fff";
  pincel.fillRect(0, 0, tela.width, tela.height);
  pincel.drawImage(imagem, 0, 0, tela.width, tela.height);
  return new Promise(ok => tela.toBlob(ok, "image/jpeg", 0.85));
}

function campoFoto(rotulo, objeto, chave) {
  const caixa = el("div", "foto");
  const previa = el("img");
  previa.alt = "";
  const mostrar = () => { previa.hidden = !objeto[chave]; previa.src = objeto[chave] || ""; };
  const entrada = el("input");
  entrada.type = "file";
  entrada.accept = "image/*";
  entrada.addEventListener("change", async () => {
    if (!entrada.files[0]) return;
    avisar("Enviando foto…");
    try {
      const nome = crypto.randomUUID() + ".jpg";
      const { error } = await banco.storage.from("fotos")
        .upload(nome, await reduzir(entrada.files[0]), { contentType: "image/jpeg" });
      if (error) throw error;
      objeto[chave] = banco.storage.from("fotos").getPublicUrl(nome).data.publicUrl;
      mostrar();
      avisar("Foto enviada. Clique em “Salvar no site” para publicar.");
    } catch (e) {
      avisar("Não consegui enviar a foto. Use JPG ou PNG e tente de novo. (" + e.message + ")");
    }
  });
  const rot = el("label", "", rotulo);
  rot.append(entrada);
  caixa.append(previa, rot, botao("Tirar foto", () => { objeto[chave] = ""; entrada.value = ""; mostrar(); }));
  mostrar();
  return caixa;
}

// Várias fotos no mesmo campo.
function campoFotos(rotulo, objeto, chave, maximo, legendas) {
  objeto[chave] ||= [];
  const caixa = el("div", "foto"), lista = el("div", "miniaturas");
  const mostrar = () => lista.replaceChildren(...objeto[chave].map((url, i) => {
    const item = el("div"), im = el("img");
    im.src = url; im.alt = "";
    item.append(im);
    if (legendas) {
      const legenda = el("input");
      legenda.value = legendas[url] || "";
      legenda.placeholder = "Título | descrição";
      legenda.setAttribute("aria-label", "Legenda da foto " + (i + 1));
      legenda.addEventListener("input", () => {
        if (legenda.value.trim()) legendas[url] = legenda.value.trim(); else delete legendas[url];
      });
      item.append(legenda);
    }
    item.append(botao("Tirar", () => { objeto[chave].splice(i, 1); if (legendas) delete legendas[url]; mostrar(); }));
    return item;
  }));
  const entrada = el("input");
  entrada.type = "file";
  entrada.accept = "image/*";
  entrada.multiple = true;
  entrada.addEventListener("change", async () => {
    try {
      for (const [i, arquivo] of [...entrada.files].entries()) {
        avisar("Enviando foto " + (i + 1) + " de " + entrada.files.length + "…");
        const nome = crypto.randomUUID() + ".jpg";
        const { error } = await banco.storage.from("fotos")
          .upload(nome, await reduzir(arquivo, maximo), { contentType: "image/jpeg" });
        if (error) throw error;
        objeto[chave].push(banco.storage.from("fotos").getPublicUrl(nome).data.publicUrl);
        mostrar();
      }
      avisar("Fotos enviadas. Clique em “Salvar no site” para publicar.");
    } catch (e) {
      avisar("Não consegui enviar a foto. Use JPG ou PNG e tente de novo. (" + e.message + ")");
    }
    entrada.value = "";
  });
  const rot = el("label", "", rotulo);
  rot.append(entrada);
  caixa.append(rot, lista);
  mostrar();
  return caixa;
}

function grupo(titulo, ...filhos) {
  const g = el("details"), miolo = el("div", "miolo");
  miolo.append(...filhos);
  g.append(el("summary", "", titulo), miolo);
  return g;
}

// Identifica cada seção pelo título dela e das seções em volta.
function caminho(secao) {
  const nomes = [];
  for (let s = secao; s; s = s.parentElement.closest("details")) nomes.unshift(s.firstChild.textContent);
  return nomes.join(" / ");
}

// Lista guardada como texto: uma linha (ou vírgula) por item.
function campoLista(rotulo, objeto, chave, separador) {
  const caixa = el("label", "", rotulo);
  const entrada = el("textarea");
  entrada.value = (objeto[chave] || []).join(separador === "," ? ", " : "\n");
  entrada.addEventListener("input", () => { objeto[chave] = entrada.value.split(separador).map(x => x.trim()).filter(Boolean); });
  caixa.append(entrada);
  return caixa;
}

// Bloco repetido (experiência, formação…) com botões para adicionar e remover.
function repetido(titulo, lista, campos, novo) {
  return grupo(titulo,
    ...lista.map((item, i) => grupo(titulo + " " + (i + 1), ...campos(item),
      botao("Remover", () => { if (confirm("Remover este item?")) { lista.splice(i, 1); desenhar(); } }))),
    botao("+ Adicionar", () => { lista.push(novo()); desenhar(); }));
}

function desenhar() {
  for (const chave of ["colecoes", "processo", "experiencias", "formacoes", "habilidades"]) dados[chave] ||= [];
  dados.contato ||= {};
  dados.projetos ||= [];
  dados.estampas ||= [];
  dados.estudo ||= {};
  dados.backstage ||= {};
  // Ao redesenhar, mantém aberto o que estava aberto e abre o que acabou de ser criado.
  const antes = new Map([...document.querySelectorAll("#campos details")].map(s => [caminho(s), s.open]));
  const colecoes = dados.colecoes.map((c, i) => grupo("Projetos " + (i + 1),
    campo("Título", c, "nome"), campo("Etiqueta", c, "ano"),
    campo("Descrição", c, "descricao", true), campo("Materiais", c, "materiais"),
    ...c.pecas.map((p, j) => grupo("Peça " + (j + 1),
      campo("Nome da peça", p, "nome"), campo("Legenda", p, "composicao"), campoFoto("Foto", p, "imagem"),
      botao("Remover peça", () => { c.pecas.splice(j, 1); desenhar(); }))),
    botao("+ Peça", () => { c.pecas.push({ nome: "", composicao: "", imagem: "" }); desenhar(); }),
    botao("Remover grupo", () => {
      if (confirm("Remover o grupo “" + c.nome + "”?")) { dados.colecoes.splice(i, 1); desenhar(); }
    })));

  $("campos").replaceChildren(
    grupo("Sobre", campoFoto("Sua foto", dados, "fotoSobre"), campo("Texto", dados, "sobre", true)),
    grupo("Apresentação", campo("Seu nome", dados, "nome"), campo("Resumo", dados, "resumo", true)),
    ...colecoes,
    botao("+ Grupo de projetos", () => {
      dados.colecoes.push({ nome: "", ano: "", descricao: "", materiais: "", pecas: [] });
      desenhar();
    }),
    repetido("Projeto completo", dados.projetos,
      p => {
        p.legendas ||= {};
        // Guarda o endereço da página para ele não mudar se o nome mudar.
        if (p.titulo) p.slug ||= PROJETOS.slug(p.titulo);
        const fotos = (rotulo, chave, maximo) => campoFotos(rotulo, p, chave, maximo, p.legendas);
        return [campo("Nome do projeto", p, "titulo"), marcar("Mostrar no site", p, "mostrar"), campoFoto("Capa", p, "capa"), campoFoto("Imagem do cartão na página inicial (vazio = usa a capa)", p, "cartao"), campo("Frase de abertura", p, "frase", true), campo("Frase de destaque do conceito", p, "destaque", true),
          campo("Briefing", p, "briefing", true), campo("Público", p, "publico", true),
          fotos("Moodboard / pesquisa", "moodboard"), campo("Cores (ex.: Cru #F3EDDD)", p, "cores"),
          campo("Sobre os tecidos", p, "tecidosTexto", true), fotos("Fotos dos tecidos", "tecidos"),
          campo("Nome da estampa", p, "estampaNome"), campo("Texto da estampa", p, "estampaTexto"), fotos("Estampa (imagens)", "estampa", 2400),
          fotos("Croquis", "croquis"), campoLista("Looks (um por linha)", p, "looks", "\n"), fotos("Peça final / looks", "final"), fotos("Mapa de coleção", "mapa"),
          fotos("Desenho técnico (frente e costas)", "desenho", 2400), campo("Texto ao lado da ficha", p, "fichaTexto", true), fotos("Ficha técnica (imagem legível)", "ficha", 2400),
          fotos("Mapa de aviamentos", "aviamentos"),
          campo("Ajustes feitos nas provas", p, "ajustes", true), fotos("Protótipo e provas", "provas")];
      },
      () => ({ titulo: "" })),
    grupo("Estudo de caso (QR Code)", campo("Título", dados.estudo, "titulo"), campo("O problema", dados.estudo, "problema", true),
      campo("O que eu fiz", dados.estudo, "acao", true), campo("O que mudou", dados.estudo, "resultado", true),
      campoFotos("Registros", dados.estudo, "fotos")),
    repetido("Estampa", dados.estampas,
      x => [campo("Nome", x, "nome"), campo("Texto", x, "texto", true), campoFotos("Rapport", x, "rapport"),
        campoFotos("Variações de cor", x, "variacoes")],
      () => ({ nome: "" })),
    grupo("Backstage", campo("Créditos do desfile e das fotos", dados.backstage, "creditos", true),
      campoFotos("Fotos", dados.backstage, "fotos")),
    repetido("Processo criativo", dados.processo,
      p => [campo("Etapa", p, "passo"), campo("Texto", p, "texto", true)], () => ({ passo: "", texto: "" })),
    repetido("Experiência", dados.experiencias,
      x => [campo("Cargo", x, "cargo"), campo("Empresa", x, "empresa"), campo("Período", x, "periodo"),
        campoLista("Atividades (uma por linha)", x, "itens", "\n")],
      () => ({ cargo: "", empresa: "", periodo: "", itens: [] })),
    repetido("Formação", dados.formacoes,
      f => [campo("Curso", f, "curso"), campo("Escola", f, "escola"), campo("Período", f, "periodo"), campo("Nível", f, "nivel")],
      () => ({ curso: "", escola: "", periodo: "", nivel: "" })),
    grupo("Cursos e habilidades", campo("Cursos", dados, "complementar", true),
      campoLista("Habilidades (separadas por vírgula)", dados, "habilidades", ",")),
    grupo("Contato (fica visível para todos)", campo("E-mail", dados.contato, "email"),
      campo("WhatsApp (55 + DDD + número)", dados.contato, "whatsapp"),
      campo("Instagram (sem @)", dados.contato, "instagram"),
      campo("LinkedIn (final do endereço)", dados.contato, "linkedin"),
      campo("Disponibilidade", dados.contato, "disponibilidade")));

  if (antes.size) document.querySelectorAll("#campos details").forEach(s => { s.open = antes.get(caminho(s)) ?? true; });
}

// Só as fotos enviadas pela administração (as da pasta fotos/ do projeto ficam de fora).
const fotosDe = d => JSON.stringify(d).split('"').filter(u => u.startsWith(window.CONFIG.supabaseUrl + "/storage/"));

async function abrirPainel() {
  const { data: admin, error } = await banco.rpc("is_admin");
  if (error || !admin) {
    await banco.auth.signOut();
    avisar("Esta conta não tem permissão para editar o site.");
    return;
  }
  const salvo = await banco.from("conteudo").select("dados").eq("id", 1).maybeSingle();
  if (salvo.error) { avisar("Não consegui carregar o conteúdo: " + salvo.error.message); return; }
  dados = structuredClone({ ...window.CONTEUDO, ...salvo.data?.dados });
  publicadas = salvo.data ? fotosDe(dados) : [];
  desenhar();
  $("entrar").hidden = true;
  $("painel").hidden = false;
  avisar("");
}

$("entrar").addEventListener("submit", async e => {
  e.preventDefault();
  avisar("Entrando…");
  const { email, senha } = e.target.elements;
  const { error } = await banco.auth.signInWithPassword({ email: email.value, password: senha.value });
  senha.value = "";
  if (error) avisar("E-mail ou senha incorretos.");
  else abrirPainel();
});

$("painel").addEventListener("submit", async e => {
  e.preventDefault();
  avisar("Salvando…");
  const { error } = await banco.from("conteudo")
    .upsert({ id: 1, dados, atualizado_em: new Date().toISOString() });
  if (error) { avisar("Não salvou: " + error.message); return; }
  // Apaga do armazenamento as fotos que saíram do site.
  const atuais = fotosDe(dados);
  const sobras = publicadas.filter(u => !atuais.includes(u)).map(u => u.split("/").pop());
  if (sobras.length) await banco.storage.from("fotos").remove(sobras);
  publicadas = atuais;
  avisar("Salvo! O site já está atualizado.");
});

$("sair").addEventListener("click", async () => {
  await banco.auth.signOut();
  location.reload();
});

(async () => {
  const { supabaseUrl, supabaseKey } = window.CONFIG;
  if (!supabaseUrl || !window.supabase) {
    avisar("A administração ainda não está conectada.");
    return;
  }
  banco = window.supabase.createClient(supabaseUrl, supabaseKey);
  const { data } = await banco.auth.getSession();
  if (data.session) await abrirPainel();
  if ($("painel").hidden) $("entrar").hidden = false;
})();
