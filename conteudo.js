// Tudo o que aparece no site está aqui. Troque os textos e as imagens.
// Para usar uma foto: salve em portfolio-moda/fotos/ e escreva imagem: "fotos/nome.jpg".
// Enquanto imagem estiver vazia, o site mostra uma amostra de tecido na cor da coleção.
window.CONTEUDO = {
  nome: "Melissa",
  titulo: "Assistente de estilo · Produção de vestuário",
  chamada: "Roupa que ocupa espaço.",
  resumo: "Coleções autorais, estudos de cor e peças com presença.",

  // Foto grande da capa (modelo 5). Ex.: "fotos/capa.jpg"
  fotoCapa: "",

  colecoes: [
    {
      nome: "Maré Alta", ano: "2026", cor: "#0d3b4f", texto: "#f6f0e4",
      descricao: "Volumes fluidos e azuis profundos. Escreva aqui a inspiração da coleção.",
      materiais: "Organza, cetim, malha canelada",
      pecas: [
        { nome: "Vestido onda", imagem: "" },
        { nome: "Capa espuma", imagem: "" },
        { nome: "Saia corrente", imagem: "" }
      ]
    },
    {
      nome: "Pimenta Rosa", ano: "2025", cor: "#d4a64a", texto: "#1c1418",
      descricao: "Alfaiataria em tons quentes. Conte o problema, a ideia e o resultado.",
      materiais: "Linho, sarja, botões forrados",
      pecas: [
        { nome: "Blazer ombro largo", imagem: "" },
        { nome: "Calça pantalona", imagem: "" },
        { nome: "Vestido coluna", imagem: "" }
      ]
    },
    {
      nome: "Quintal", ano: "2025", cor: "#0b4f3c", texto: "#f6f0e4",
      descricao: "Reaproveitamento de tecidos e cores de feira. Descreva o processo.",
      materiais: "Retalhos de algodão, crochê",
      pecas: [
        { nome: "Saia retalhos", imagem: "" },
        { nome: "Top crochê", imagem: "" },
        { nome: "Calça cargo", imagem: "" }
      ]
    }
  ],

  processo: [
    { passo: "Pesquisa", texto: "Referências, moodboard e cartela de cores." },
    { passo: "Croqui", texto: "Silhuetas, proporções e detalhes." },
    { passo: "Modelagem", texto: "Moldes, protótipos e provas." },
    { passo: "Editorial", texto: "Styling, fotos e lançamento." }
  ],

  sobre: "Tenho formação de Assistente de Estilo pelo SENAI e de Tecnologia em Produção de Vestuário pela Faculdade de Tecnologia SENAI Antoine Skaf. Próximo passo: Técnico em Modelagem pelo Senac.",

  // Deixe vazio o que não quiser mostrar.
  contato: {
    email: "melissalopesm@outlook.com",
    instagram: "",   // só o usuário, sem @
    whatsapp: "5511976229142"     // com DDI e DDD, só números: 5511999999999
  }
};
