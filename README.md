# Portfólio de moda · Melissa

Site de portfólio para assistente de estilo e produção de vestuário, com visual moderno e elementos de costura, e uma página de administração para atualizar fotos e textos.

> **Situação:** o site funciona no computador, mas ainda não está publicado. A administração está escrita, mas não foi ligada nem testada com login. As coleções são exemplos e as fotos são espaços reservados.

## O que o site tem

- Menu com botão que abre as opções em letras grandes
- Capa com foto, etiqueta pendurada e fita métrica em movimento
- Coleções com peças que ampliam ao clicar
- Etapas do processo criativo, "Sobre" e contato (e-mail e WhatsApp)
- Layout para computador e celular

Feito com HTML, CSS e JavaScript, sem etapa de instalação ou compilação. A administração usa o [Supabase](https://supabase.com) (login, banco e fotos). As fontes vêm do Google Fonts.

## Como abrir

Com Git, [GitHub CLI](https://cli.github.com) e Python instalados:

```powershell
gh auth login
```

```powershell
gh repo clone Melissalopesm/portfolio-moda
```

```powershell
cd portfolio-moda
```

```powershell
python -m http.server 5188 --bind 127.0.0.1
```

Acesse http://localhost:5188. Para parar o servidor, use `Ctrl+C`.

Sem instalar nada: no GitHub, **Code → Download ZIP**, extraia e abra `index.html`.

## Como mudar o conteúdo

Antes de ligar o Supabase, edite `conteudo.js`. A foto da capa vai em `fotoCapa` e a de cada peça em `imagem`:

```js
fotoCapa: "fotos/capa.jpg",
```

Use fotos JPG ou PNG, com nomes sem espaço e sem acento. Fotos HEIC não aparecem no navegador.

Depois de ligar o Supabase, use `admin.html`. O conteúdo salvo ali passa a valer no lugar do que está em `conteudo.js`.

## Ligar a administração

1. Crie uma conta em supabase.com e um projeto (`portfolio-melissa`, região São Paulo, plano gratuito).
2. No **SQL Editor**, cole e rode `supabase/001_admin.sql`.
3. Em **Authentication → Users → Add user**, crie o seu usuário e marque **Auto Confirm User**.
4. No **SQL Editor**, dê permissão a esse usuário:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'SEU-EMAIL';
   ```
5. Em **Authentication → Sign In / Providers**, desligue **Allow new users to sign up**.
6. Preencha `config.js` com a **Project URL** e a **Publishable key**.
7. Abra `admin.html`, entre, envie uma foto e clique em **Salvar no site**.

**Segurança:** a chave *publishable* é pública e pode ficar no código. Nunca coloque no projeto a chave `secret`, a `service_role` ou qualquer senha.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Site atual (cópia de `moderno.html`) |
| `conteudo.js` | Textos, coleções e contatos |
| `app.js` | Monta coleções, peças e contatos |
| `moderno.css`, `moderno.js` | Visual, capa e fita métrica |
| `costura.css`, `costura.js` | Elementos de costura |
| `topo.css`, `menu.css`, `menu.js` | Topo e menu |
| `carregar.js`, `config.js` | Busca o conteúdo salvo no Supabase |
| `admin.html`, `admin.css`, `admin.js` | Administração com login |
| `supabase/001_admin.sql` | Tabelas e regras de acesso |
| `fotos/` | Fotos usadas via `conteudo.js` |

Os demais (`modelo-*`, `fita-*`, `opcao-*`, `menus*`, `modelos.html`, `estilos*`, `cores*`, `opcoes*`, `final*`, `temas.css`) são rascunhos de design. O site atual não depende deles, mas `styles.css` é usado pelos rascunhos.

## Próximos passos

- [ ] Ligar o Supabase e testar a administração
- [ ] Enviar a foto da capa e os trabalhos, com nome, ano e materiais
- [ ] Trocar as coleções de exemplo
- [ ] Publicar o site (o e-mail e o telefone ficarão visíveis para qualquer visitante)

Publique apenas fotos suas ou que você tenha permissão para usar.
