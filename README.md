# Portfólio de moda

## Abrir em casa

```powershell
gh repo clone Melissalopesm/portfolio-moda
cd portfolio-moda
python -m http.server 5188 --bind 127.0.0.1
```

Depois acesse http://localhost:5188

## O que é cada arquivo

- `index.html`: o site atual (o mesmo que `moderno.html`).
- `conteudo.js`: textos, coleções e contatos. As três coleções ainda são exemplos.
- `admin.html`: administração com login. Só funciona depois de ligar o Supabase.
- `config.js`: URL e chave pública do Supabase.
- `modelo-*.html`, `fita-*.html`, `opcao-*.html`, `menus*.html`: rascunhos de design, podem ser apagados depois.

## Falta fazer

- [ ] Criar conta e projeto em supabase.com (`portfolio-melissa`, região São Paulo, plano gratuito).
- [ ] No SQL Editor, rodar `supabase/001_admin.sql`.
- [ ] Em Authentication > Users, criar o seu usuário (marcar Auto Confirm User).
- [ ] No SQL Editor, rodar (com o e-mail do usuário criado):
  ```sql
  insert into public.admins (user_id)
  select id from auth.users where email = 'SEU-EMAIL';
  ```
- [ ] Em Authentication > Sign In / Providers, desligar "Allow new users to sign up".
- [ ] Preencher `config.js` com a Project URL e a Publishable key. Nunca a chave `secret`.
- [ ] Testar login, envio de foto e salvar em `admin.html` (ainda não testados).
- [ ] Reunir fotos: capa e trabalhos, com nome, ano e materiais.
- [ ] Publicar o site. O e-mail e o telefone ficarão visíveis para qualquer visitante.
