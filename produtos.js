// ===== EDITE AQUI: dados da loja e produtos =====
const LOJA = {
  nome: "Japa Fish",
  whatsapp: "5514991424281", // só números, com 55 + DDD
  instagram: "japafishsm",   // só o usuário, sem @
  cidade: "",                // ex.: "São Manuel, SP"
  horario: "",               // ex.: "Segunda a sábado, 9h às 18h"
  cnpj: "35.231.541/0001-05",
};

// Iscas da marca. linha = fileira em que aparece; foto = embalagem; cor = fundo do painel.
const ISCAS = [
  { linha: "Beijinho", nome: "Beijinho de goiaba", curto: "Goiaba", cor: "#9c2440", foto: "img/fotos/pote-goiaba.webp", preco: "", texto: "Isca pronta, para todos os tipos de peixe. Pote com 20 unidades." },
  { linha: "Beijinho", nome: "Beijinho de Ninho", curto: "Ninho", cor: "#0b62a8", foto: "img/fotos/pote-ninho.webp", preco: "", texto: "Isca pronta, para todos os tipos de peixe. Pote com 20 unidades." },
  { linha: "Beijinho", nome: "Beijinho de banana e mel", curto: "Banana e mel", cor: "#7a4a00", foto: "img/fotos/pote-banana-mel.webp", preco: "", texto: "Isca pronta, para todos os tipos de peixe. Pote com 20 unidades." },
  { linha: "Beijinho", nome: "Beijinho de maracujá", curto: "Maracujá", cor: "#a14f00", foto: "img/fotos/pote-maracuja.webp", preco: "", texto: "Isca pronta, para todos os tipos de peixe. Pote com 20 unidades." },
  { linha: "Beijinho Turbinado e geleia", nome: "Beijinho Turbinado de maracujá", curto: "Turbinado Maracujá", cor: "#9a5b00", foto: "img/fotos/pote-maracuja.webp", preco: "", texto: "Isca pronta, para todos os tipos de peixe. Pote com 14 unidades." },
  { linha: "Beijinho Turbinado e geleia", nome: "Beijinho Turbinado de coco", curto: "Turbinado Coco", cor: "#4a1470", foto: "img/fotos/pote-coco.webp", preco: "", texto: "Isca pronta, para todos os tipos de peixe. Pote com 14 unidades." },
  { linha: "Beijinho Turbinado e geleia", nome: "Geleia de mocotó", curto: "Mocotó", cor: "#0b1a5e", foto: "img/fotos/geleia.webp", preco: "", texto: "Coco, leite condensado ou canela: escreva o sabor na observação do pedido." },
];

// Equipamentos. fotos: uma ou duas. Sem foto (fotos: []), o cartão mostra a marca e o link do site oficial.
// preco: "" mostra "Consulte o preço"; com valor, ex.: "R$ 12,00".
const PRODUTOS = [
  { nome: "Carretilha Maruri Bronx BK", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/bronx-1.webp", "img/fotos/bronx-2.webp"], preco: "", texto: "Perfil baixo. Diga no pedido se quer a manivela do lado direito ou esquerdo." },
  { nome: "Carretilha Albatroz Blade Tamba", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/blade-tamba-1.webp", "img/fotos/blade-tamba-2.webp"], preco: "", texto: "Perfil baixo. Diga no pedido se quer a manivela do lado direito ou esquerdo." },
  { nome: "Carretilha Maruri Loki", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/loki-1.webp", "img/fotos/loki-2.webp"], preco: "", texto: "Diga no pedido se quer a manivela do lado direito ou esquerdo." },
  { nome: "Molinete Maruri Venera", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/venera-molinete-1.webp", "img/fotos/venera-molinete-2.webp"], preco: "", texto: "Diga qual peixe você procura para receber a indicação do tamanho." },
  { nome: "Molinete Albatroz Belga", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/belga-1.webp", "img/fotos/belga-2.webp"], preco: "", texto: "Quatro tamanhos e três cores. Diga qual peixe você procura para receber a indicação." },
  { nome: "Molinete Maruri Contest", tipo: "Carretilhas e molinetes", fotos: ["img/fotos/contest-1.webp", "img/fotos/contest-2.webp"], preco: "", texto: "Diga qual peixe você procura para receber a indicação do tamanho." },
  { nome: "Vara Maruri Hyperion Tamba", tipo: "Varas e linhas", fotos: ["img/fotos/hyperion-1.webp", "img/fotos/hyperion-2.webp"], preco: "", texto: "Em cores fortes, como rosa, verde e laranja. Diga a cor no pedido." },
  { nome: "Vara Albatroz Comander", tipo: "Varas e linhas", fotos: ["img/fotos/comander-1.webp", "img/fotos/comander-2.webp"], preco: "", texto: "Carbono maciço, com ponteira que evita a linha enrolar. Diga se é para carretilha ou molinete." },
  { nome: "Vara Maruri Venera", tipo: "Varas e linhas", fotos: ["img/fotos/venera-vara-1.webp", "img/fotos/venera-vara-2.webp"], preco: "", texto: "Diga se é para carretilha ou molinete." },
  { nome: "Linha Maruri Power Zone 8X", tipo: "Varas e linhas", fotos: ["img/fotos/power-zone-1.webp", "img/fotos/power-zone-2.webp"], preco: "", texto: "Multifilamento. Informe a espessura no pedido." },
  { nome: "Anteninha Barão", tipo: "Anzóis e boias", fotos: ["img/fotos/anteninha-barao-1.webp", "img/fotos/anteninha-barao-2.webp"], preco: "", texto: "Anzol montado com EVA de 9 mm. Diga no pedido o modelo e a cor." },
  { nome: "Boia de arremesso Barão", tipo: "Anzóis e boias", fotos: ["img/fotos/arremesso-1.webp", "img/fotos/arremesso-2.webp"], preco: "", texto: "Para lançar a isca mais longe. Vários tamanhos e pesos." },
  { nome: "Boia cevadeira Barão", tipo: "Anzóis e boias", fotos: ["img/fotos/cevadeira-1.webp", "img/fotos/cevadeira-2.webp"], preco: "", texto: "Leva a ração junto e solta perto da isca. Com copo transparente." },
  { nome: "Boia para tilápia Barão", tipo: "Anzóis e boias", fotos: ["img/fotos/tilapia-1.webp", "img/fotos/tilapia-2.webp"], preco: "", texto: "Boia plástica fina. Embalagem com 10 unidades." },
  { nome: "Anzol Pinnacle Maruseigo", tipo: "Anzóis e boias", fotos: ["img/fotos/maruseigo-1.webp", "img/fotos/maruseigo-2.webp"], preco: "", texto: "Informe o número ou o peixe que você quer pescar." },
  { nome: "Isca artificial Maruri Jimmy", tipo: "Iscas artificiais", fotos: ["img/fotos/jimmy-1.webp", "img/fotos/jimmy-2.webp"], preco: "", texto: "Isca de meia água, em várias cores." },
  { nome: "Caixa de pesca Albatroz", tipo: "Caixas", fotos: ["img/fotos/caixa-1.webp", "img/fotos/caixa-2.webp"], preco: "", texto: "Com bandejas que giram e divisórias para iscas, boias e anzóis." },
];

// Montador de anteninha (id = desenho em 3D)
const ANTENINHAS = [{ id: "explosao", nome: "Explosão" }, { id: "v", nome: "Em V" }, { id: "x", nome: "Em X" }];
const CORES_EVA = [{ nome: "Ração", cor: "#8a5526" }, { nome: "Amarela", cor: "#f5d90f" }, { nome: "Laranja", cor: "#f0701a" }, { nome: "Branca", cor: "#f1efe6" }];
// Miçanga da ponta do anzol
const CORES_MICANGA = [{ nome: "Amadeirada", cor: "#c98a48" }, { nome: "Vermelha", cor: "#c4141c" }, { nome: "Preta", cor: "#2a1c17" }, { nome: "Branca", cor: "#f4f1ea" }];

// Categorias: foto que aparece no círculo
const CATEGORIAS = [
  { nome: "Iscas Japa Fish", foto: "img/fotos/pote-coco.webp" },
  { nome: "Carretilhas e molinetes", foto: "img/fotos/bronx-1.webp" },
  { nome: "Varas e linhas", foto: "img/fotos/hyperion-1.webp" },
  { nome: "Anzóis e boias", foto: "img/fotos/arremesso-1.webp" },
  { nome: "Iscas artificiais", foto: "img/fotos/jimmy-1.webp" },
  { nome: "Caixas", foto: "img/fotos/caixa-1.webp" },
];
