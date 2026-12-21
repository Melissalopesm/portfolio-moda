// Tudo o que aparece no site está aqui. Troque os textos e as imagens.
// Para usar uma foto: salve em portfolio-moda/fotos/ e escreva imagem: "fotos/nome.jpg".
// Enquanto imagem estiver vazia, o site mostra uma amostra de tecido na cor da coleção.
// composicao: texto curto que aparece como etiqueta de roupa embaixo de cada peça.
window.CONTEUDO = {
  nome: "Melissa Lopes",
  titulo: "Assistente de estilo · Produção de vestuário",
  chamada: "Roupa que ocupa espaço.",
  resumo: "Experiência prática no fluxo produtivo da confecção: estilo, PCP, fichas técnicas e relacionamento com oficinas e fornecedores.",

  // Foto grande da capa (modelo 5). Ex.: "fotos/capa.jpg"
  fotoCapa: "",

  // Projetos do portfólio. Em cada peça: nome, composicao (subtítulo curto) e imagem (ex.: "fotos/vestido.jpg").
  colecoes: [
    {
      nome: "Desenvolvimento de produto", ano: "Estilo", cor: "#0d3b4f", texto: "#f6f0e4",
      descricao: "Propostas de peças e coleções de verão: pesquisa, desenho técnico, modelagem, detalhes e funcionalidade.",
      materiais: "Pesquisa · desenho técnico · modelagem",
      pecas: [
        { nome: "Vestido", composicao: "Proposta para coleção de verão", imagem: "" },
        { nome: "Blusa", composicao: "Proposta visual e desenho técnico", imagem: "" },
        { nome: "Conjunto", composicao: "Desenvolvimento de coleção", imagem: "" },
        { nome: "Conjunto feminino", composicao: "Estudo de formas e detalhes", imagem: "" }
      ]
    },
    {
      nome: "Bastidores e produção", ano: "Produção", cor: "#0b4f3c", texto: "#f6f0e4",
      descricao: "Pesquisa conceitual, backstage de desfile autoral e controle do fluxo produtivo e das fichas técnicas.",
      materiais: "Moodboard · backstage · fichas técnicas",
      pecas: [
        { nome: "Moodboard", composicao: "Pesquisa e conceito", imagem: "" },
        { nome: "Backstage", composicao: "Desfile autoral", imagem: "" },
        { nome: "Fluxo produtivo", composicao: "Controle e acompanhamento", imagem: "" },
        { nome: "Fichas técnicas", composicao: "Cadastro em sistema", imagem: "" }
      ]
    }
  ],

  processo: [
    { passo: "Pesquisa", texto: "Tendências, pesquisa de campo, moodboard e cartela de cores." },
    { passo: "Desenho técnico", texto: "Croquis e fichas técnicas no Illustrator e no CorelDRAW." },
    { passo: "Protótipo", texto: "Seleção de tecidos e aviamentos, modelagem, corte e provas de roupa." },
    { passo: "Styling", texto: "Looks, figurinos e produção editorial, do backstage à imagem final." }
  ],

  experiencias: [
    { cargo: "Assistente de Estilo", empresa: "Metas Trading · Emili Modas", periodo: "Out/2026 – atual",
      itens: ["Fichas de produto e cadastro de informações no sistema interno", "Compra e controle de aviamentos; contato com fornecedores", "Acompanhamento de provas de roupa e dos modelos até a aprovação"] },
    { cargo: "Auxiliar de Expedição", empresa: "Metas Trading · Emili Modas", periodo: "Fev/2026 – Out/2026",
      itens: ["Fluxo de envio e recebimento com as oficinas parceiras", "Colantes com QR Code para rastreabilidade das peças", "Inspeção de peças com defeito e ordens de saída para conserto"] },
    { cargo: "Auxiliar de Aviamentos e Estilo", empresa: "Metas Trading · Emili Modas", periodo: "Set/2025 – Fev/2026",
      itens: ["Modelagem e corte de tecidos; seleção de tecidos e aviamentos", "Fichas técnicas no CorelDRAW e etiquetas de composição", "Pesquisa de campo de tendências, tecidos e aviamentos"] },
    { cargo: "Designer Gráfico", empresa: "Melissa Lopes", periodo: "Jan/2021 – Ago/2025",
      itens: ["Materiais para redes sociais, apresentações e institucionais", "Catálogo de coleções para varejo de moda", "Moodboards e interpretação de briefing"] },
    { cargo: "Assistente de backstage (freelance)", empresa: "Casa de Criadores · estilista Jorge Feitosa", periodo: "2019 – 2024",
      itens: ["Desfiles CDC52, reTRATOS, DEZemCAPSULAR e VER(E)A DOR", "Trocas rápidas de looks e organização de figurinos", "Assistência a modelos e produções editoriais"] },
    { cargo: "Estágio em Desenvolvimento de Produto Masculino", empresa: "Fabrico Jorge Feitosa", periodo: "Jun – Set/2019",
      itens: ["Materiais e aviamentos, da compra à adequação", "Pesquisa de tendências e protótipos com a modelagem", "Castings, styling e suporte em desfiles"] },
    { cargo: "Auxiliar de costura", empresa: "Deise Maria de Souza ME", periodo: "Ago/2013 – Fev/2014",
      itens: ["Máquinas industriais: reta, overloque e galoneira", "Modinhas, figurinos e uniformes com acabamento profissional"] }
  ],

  formacoes: [
    { curso: "Assistente de Estilo", escola: "SENAI Francisco Matarazzo", periodo: "2020", nivel: "Técnico" },
    { curso: "Tecnologia em Produção de Vestuário", escola: "Faculdade SENAI Antoine Skaf", periodo: "2018 – 2020", nivel: "Graduação" },
    { curso: "Costureiro de Máquina Reta e Overloque", escola: "SENAI", periodo: "2013", nivel: "Curso" }
  ],

  complementar: "Adobe Illustrator para Design de Moda (Domestika) · Artbook de Moda (Domestika) · Design de Estampária, Mila Petry (Domestika) · Excel do básico ao avançado (Udemy) · Inglês intermediário, EF SET 52/100 (B2) · Drawing Club, Renata Estefan (em andamento) · Moda Digital Pro 3.0, Estilista na Real (em andamento)",

  habilidades: ["Inglês", "Espanhol intermediário", "Corel Draw", "Illustrator", "Photoshop", "Canva", "Excel", "Pacote Office", "Lark", "Affinity", "Inkscape"],

  fotoSobre: "fotos/retrato.jpg",
  sobre: "Assistente de Estilo com experiência prática no fluxo produtivo da confecção, atuando no apoio ao estilo, PCP e operações, desenvolvimento de fichas e desenhos técnicos, pesquisa de tendências, seleção de tecidos e aviamentos e relacionamento com oficinas e fornecedores. Formada em Assistente de Estilo (SENAI) e Tecnologia em Produção de Vestuário (SENAI Antoine Skaf). Próximo passo: Técnico em Modelagem pelo Senac.",

  // Deixe vazio o que não quiser mostrar.
  contato: {
    email: "melissalopesm@outlook.com",
    instagram: "melissalopesm",   // só o usuário, sem @
    linkedin: "melissalopesm",    // o final do endereço linkedin.com/in/...
    cv: "curriculo-melissa-lopes.pdf",   // deixe vazio para esconder o botão
    disponibilidade: "Disponível para trabalhar no Rio de Janeiro (RJ) e em São Paulo (SP)",
    whatsapp: "5511976229142"     // com DDI e DDD, só números: 5511999999999
  }
};
