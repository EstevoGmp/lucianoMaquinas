/* =====================================================
   DADOS DO SITE: edite aqui e todas as páginas mudam
   ===================================================== */
window.SITE = {
  nome: "Luciano Máquinas",
  logoLinha1: "LUCIANO",
  logoLinha2: "MÁQUINAS",
  logoImagem: "img/cropped-logo.png", // logo para fundo claro (vazio usa o símbolo padrão)
  logoImagemClara: "img/logo-branco.png", // logo para fundo escuro / rodapé
  cnpj: "54.348.914/0001-77",
  endereco: ["Rua Joaquim Tavares, 40", "Bairro Universitário", "Ubá / MG"],
  whatsappNumero: "5532999501972", // só números, com 55 + DDD
  whatsappTexto: "(32) 99950-1972",
  mensagemWhatsapp: "Olá! Vim pelo site e gostaria de mais informações.",
  mapaBusca: "Rua Joaquim Tavares, 40, Ubá, MG, Brasil", // local que aparece no mapa do Contato
  email: "contato@lucianomaquinas.com.br",
  creditos: "Desenvolvido por Estevão Marques",

  // Vídeos: volume inicial (0 = mudo, 1 = máximo) e pausa automática ao sair da tela
  volumeInicial: 0.3,
  pausarAoRolar: true,

  // Menu: para criar página nova, copie uma linha e crie o .html
  menu: [
    { id: "inicio", texto: "Início", pagina: "index.html" },
    { id: "sobre", texto: "Sobre nós", pagina: "sobre.html" },
    { id: "linha-usada", texto: "Linha usada", pagina: "linha-usada.html" },
    { id: "servicos", texto: "Serviços", pagina: "servicos.html" },
    { id: "contato", texto: "Contato", pagina: "contato.html" },
    { id: "evento", texto: "Evento", pagina: "evento.html" },
  ],

  // Vídeos do YouTube: cole o LINK inteiro ou só o ID.
  // Exemplos: "https://www.youtube.com/watch?v=AbC123xyz"  ou  "AbC123xyz"
  // Vídeo GRAVADO (arquivo seu): coloque o .mp4 na pasta videos/ e escreva o caminho.
  // Exemplo: lrtech: "videos/lrtech.mp4"   (o formato vertical é detectado sozinho)
  // Links de Shorts (youtube.com/shorts/...) são reconhecidos sozinhos e abrem na vertical.
  videos: {
    esprinter1: "fkOJkB91CBA",
    esprinter2: "g3R2IwscO00",
    lrtech: "videos/MostragemLrtech.mp4",
    polo: "rZl2ZybFEog",
    sprinter: "videos/sprinterpara4p.mp4",
  },

  // Capas personalizadas opcionais para vídeos (ex.: lrtech: "img/capa-lrtech.jpg")
  capas: {},

  // Se você colou só o ID de um Short do YouTube, coloque o nome dele aqui para abrir na vertical.
  // Nomes: esprinter1, esprinter2, lrtech, polo, sprinter
  shorts: [],
};
