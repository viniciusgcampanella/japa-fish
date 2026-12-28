// ===== EDITE AQUI: dados da loja e produtos =====
const LOJA = {
  nome: "Japa Fish",
  whatsapp: "5514991424281", // só números, com 55 + DDD
  instagram: "japafishsm",   // só o usuário, sem @
  cidade: "",                // ex.: "São Manuel, SP"
  horario: "",               // ex.: "Segunda a sábado, 9h às 18h"
};

// Iscas da marca. foto = embalagem real; detalhe = ingrediente; cor = fundo do painel.
const ISCAS = [
  { nome: "Beijinho tradicional de coco", curto: "Coco", cor: "#0b62a8", foto: "img/fotos/beijinho-pote.webp", detalhe: "img/fotos/coco.webp", preco: "", texto: "Isca pronta, para todos os tipos de peixe." },
  { nome: "Beijinho de maracujá", curto: "Maracujá", cor: "#a14f00", foto: "img/fotos/beijinho-pote.webp", detalhe: "img/fotos/maracuja.webp", preco: "", texto: "Cheiro de fruta madura na ponta do anzol." },
  { nome: "Beijinho de bacon", curto: "Bacon", cor: "#7d2a1a", foto: "img/fotos/beijinho-pote.webp", detalhe: "img/fotos/bacon.webp", preco: "", texto: "Doce com um toque salgado." },
  { nome: "Geleia de mocotó", curto: "Mocotó", cor: "#0b1a5e", foto: "img/fotos/geleia.webp", detalhe: "", preco: "", texto: "Em barra, sabor coco. Corte no tamanho do seu anzol." },
];

// Equipamentos: sempre duas fotos. preco: "" mostra "Consulte o preço"; com valor, ex.: "R$ 12,00".
const PRODUTOS = [
  { nome: "Carretilha Maruri", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/maruri-1.webp", "img/fotos/maruri-2.webp"], preco: "", texto: "Diga no pedido se você puxa com a mão direita ou esquerda e receba os modelos disponíveis." },
  { nome: "Carretilha Lumis", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/lumis-1.webp", "img/fotos/lumis-2.webp"], preco: "", texto: "Conte qual peixe você procura para receber a indicação do modelo." },
  { nome: "Molinete", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/molinete-1.webp", "img/fotos/molinete-2.webp"], preco: "", texto: "Fácil de usar, bom para quem está começando." },
  { nome: "Vara de pesca", tipo: "Varas e linhas", fotos: ["img/fotos/vara-1.webp", "img/fotos/vara-2.webp"], preco: "", texto: "Para carretilha ou molinete. Diga qual é o seu." },
  { nome: "Anteninha", tipo: "Anzóis e boias", fotos: ["img/fotos/anteninha-1.webp", "img/fotos/anteninha-2.webp"], preco: "", texto: "Anzol montado com EVA. Diga no pedido o modelo e a cor." },
  { nome: "Boia", tipo: "Anzóis e boias", fotos: ["img/fotos/boia-1.webp", "img/fotos/boia-2.webp"], preco: "", texto: "Mostra a hora da fisgada e segura a isca na altura certa." },
  { nome: "Anzol", tipo: "Anzóis e boias", fotos: ["img/fotos/anzol-1.webp", "img/fotos/anzol-2.webp"], preco: "", texto: "Informe o número ou o peixe que você quer pescar." },
  { nome: "Linha de pesca", tipo: "Varas e linhas", fotos: ["img/fotos/linha-1.webp", "img/fotos/linha-2.webp"], preco: "", texto: "Informe a espessura no pedido." },
  { nome: "Isca artificial", tipo: "Iscas artificiais", fotos: ["img/fotos/isca-1.webp", "img/fotos/isca-2.webp"], preco: "", texto: "Modelos e cores variados para peixes predadores." },
  { nome: "Caixa de pesca", tipo: "Caixas", fotos: ["img/fotos/caixa-1.webp", "img/fotos/caixa-2.webp"], preco: "", texto: "Iscas, boias e anzóis sem bagunça." },
];

// Montador de anteninha (id = desenho em 3D)
const ANTENINHAS = [{ id: "explosao", nome: "Explosão" }, { id: "v", nome: "Em V" }, { id: "x", nome: "Em X" }];
const CORES_EVA = [{ nome: "Ração", cor: "#8a5526" }, { nome: "Amarela", cor: "#f5d90f" }, { nome: "Laranja", cor: "#f0701a" }, { nome: "Branca", cor: "#f1efe6" }];

// Categorias: foto que aparece no círculo
const CATEGORIAS = [
  { nome: "Iscas Japa Fish", foto: "img/fotos/beijinho-pote.webp" },
  { nome: "Carretilhas e molinetes", foto: "img/fotos/maruri-1.webp" },
  { nome: "Varas e linhas", foto: "img/fotos/vara-1.webp" },
  { nome: "Anzóis e boias", foto: "img/fotos/boia-1.webp" },
  { nome: "Iscas artificiais", foto: "img/fotos/isca-1.webp" },
  { nome: "Caixas", foto: "img/fotos/caixa-1.webp" },
];
