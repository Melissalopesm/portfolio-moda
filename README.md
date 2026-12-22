# Portfólio de moda · Melissa Lopes

Site de portfólio de assistente de estilo e produção de vestuário. No ar em **https://melissalopes.pages.dev/**.

Feito com HTML, CSS e JavaScript, sem instalação nem etapa de compilação. A cada envio para a branch `main` do GitHub, o Cloudflare Pages publica o site sozinho em cerca de 1 minuto.

## Como editar

Entre em **/admin.html** com o seu e-mail e senha para trocar fotos e textos sem mexer no código. O que for salvo ali passa a valer no lugar do `conteudo.js`.

Quase tudo está em `conteudo.js`: nome, resumo, projetos, experiência, formação, cursos, habilidades, texto do Sobre e contatos (e-mail, WhatsApp, Instagram, LinkedIn, disponibilidade). Deixe vazio o que não quiser mostrar.

Para usar uma foto, salve em `fotos/` e escreva o caminho no campo `imagem` da peça, por exemplo `imagem: "fotos/vestido.jpg"`. Sem foto, o site mostra uma estampa.

Para ver o site no computador, rode `python -m http.server 5188` nesta pasta e abra `http://localhost:5188`.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Site completo (visual, fita métrica, estampas e montagem das seções) |
| `conteudo.js` | Todos os textos, projetos, experiência e contatos |
| `curriculo.html` | Currículo para imprimir; o PDF é gerado a partir dele |
| `curriculo-melissa-lopes.pdf` | Arquivo do botão "Baixar currículo" |
| `favicon.svg`, `og.png` | Ícone da aba e imagem de prévia do link |
| `projetos.js`, `projetos.css` | Cartões dos projetos, estudo de caso, estamparia e backstage na página inicial |
| `feira-de-domingo.html`, `armarinho.html`, `projeto.html` | Página de cada projeto (`projeto.js`, `projeto.css`, `projetos-comum.js`) |
| `fotos/` | Fotos usadas via `conteudo.js` |
| `admin.html`, `admin.css`, `admin.js` | Administração com login |
| `config.js` | Endereço e chave pública do Supabase |
| `supabase/001_admin.sql` | Tabelas e regras de acesso |

Para gerar o PDF de novo depois de mudar o `curriculo.html`, imprima a página em PDF no Chrome (tamanho A4, sem cabeçalho e rodapé).

## Pendências

- [ ] Enviar as fotos dos projetos, da capa e do retrato do Sobre
- [ ] Trocar os textos de exemplo do Processo criativo

Publique apenas fotos suas ou que você tenha permissão para usar. O e-mail e o WhatsApp ficam visíveis para qualquer visitante.
