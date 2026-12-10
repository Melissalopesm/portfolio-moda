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

function botao(texto, acao) {
  const b = el("button", "claro", texto);
  b.type = "button";
  b.addEventListener("click", acao);
  return b;
}

// Reduz a foto antes de enviar. Redesenhar também remove a localização gravada pelo celular.
async function reduzir(arquivo) {
  const imagem = await createImageBitmap(arquivo, { imageOrientation: "from-image" });
  const escala = Math.min(1, 1600 / Math.max(imagem.width, imagem.height));
  const tela = el("canvas");
  tela.width = Math.round(imagem.width * escala);
  tela.height = Math.round(imagem.height * escala);
  tela.getContext("2d").drawImage(imagem, 0, 0, tela.width, tela.height);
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

function grupo(titulo, ...filhos) {
  const g = el("fieldset");
  g.append(el("legend", "", titulo), ...filhos);
  return g;
}

function desenhar() {
  dados.contato ||= {};
  const colecoes = dados.colecoes.map((c, i) => grupo("Coleção " + (i + 1),
    campo("Nome", c, "nome"), campo("Ano", c, "ano"),
    campo("Descrição", c, "descricao", true), campo("Materiais", c, "materiais"),
    ...c.pecas.map((p, j) => grupo("Peça " + (j + 1),
      campo("Nome da peça", p, "nome"), campoFoto("Foto", p, "imagem"),
      botao("Remover peça", () => { c.pecas.splice(j, 1); desenhar(); }))),
    botao("+ Peça", () => { c.pecas.push({ nome: "", imagem: "" }); desenhar(); }),
    botao("Remover coleção", () => {
      if (confirm("Remover a coleção “" + c.nome + "”?")) { dados.colecoes.splice(i, 1); desenhar(); }
    })));

  $("campos").replaceChildren(
    grupo("Capa", campoFoto("Foto da capa", dados, "fotoCapa"), campo("Seu nome", dados, "nome"),
      campo("Profissão", dados, "titulo"), campo("Frase grande", dados, "chamada"), campo("Resumo", dados, "resumo", true)),
    ...colecoes,
    botao("+ Coleção", () => {
      dados.colecoes.push({ nome: "", ano: String(new Date().getFullYear()), descricao: "", materiais: "", pecas: [] });
      desenhar();
    }),
    grupo("Sobre", campo("Texto", dados, "sobre", true)),
    grupo("Contato (fica visível para todos)", campo("E-mail", dados.contato, "email"),
      campo("Instagram (sem @)", dados.contato, "instagram"),
      campo("WhatsApp (55 + DDD + número)", dados.contato, "whatsapp")));
}

const fotosDe = d => [d.fotoCapa, ...d.colecoes.flatMap(c => c.pecas.map(p => p.imagem))].filter(Boolean);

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
