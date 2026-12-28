// ===== EDITE AQUI: dados da loja e produtos =====
const LOJA = {
  nome: "Japa Fish",
  // Só números, com 55 + DDD. Ex.: "5511999999999".
  // Vazio: o WhatsApp abre e deixa escolher o contato (bom para demonstração).
  whatsapp: "5514991424281",
  instagram: "japafishsm",  // só o usuário, sem @
  cidade: "",     // ex.: "Atibaia, SP"
  horario: "",    // ex.: "Segunda a sábado, 9h às 18h"
};

// Iscas da marca. "foto" é a foto real da embalagem; "detalhe" é a foto do ingrediente ("" = sem);
// "cor" é o fundo da tela quando o sabor é escolhido.
const LINHAS = [
  { linha: "Beijinho", foto: "img/fotos/beijinho-pote.webp", nota: "Isca pronta para todos os tipos de peixe. Imprópria para consumo humano.", sabores: [
    { sabor: "Tradicional", nome: "Beijinho tradicional", detalhe: "", cor: "#0b62a8" },
    { sabor: "Banana e mel", nome: "Beijinho de banana e mel", detalhe: "img/fotos/banana.webp", cor: "#7d4a05" },
    { sabor: "Bacon", nome: "Beijinho de bacon", detalhe: "img/fotos/bacon.webp", cor: "#7a2b1d" },
    { sabor: "Morango", nome: "Beijinho de morango", detalhe: "img/fotos/morango.webp", cor: "#a01f3a" },
  ] },
  // Acrescente aqui os outros sabores da geleia
  { linha: "Geleia de mocotó", foto: "img/fotos/geleia-coco.webp", nota: "Em barra. Imprópria para consumo humano.", sabores: [
    { sabor: "Coco", nome: "Geleia de mocotó sabor coco", detalhe: "img/fotos/coco.webp", cor: "#0b1a5e" },
  ] },
];

// preco: "" mostra "Consulte o preço". Com valor, ex.: "R$ 12,00".
// foto: "" mostra um desenho com "Foto em breve".
const PRODUTOS = [
  { nome: "Carretilha", tipo: "Carretilhas e molinetes", foto: "img/fotos/carretilha.webp", preco: "", texto: "Para arremessos precisos e briga com peixe grande. Diga no pedido se você puxa com a mão direita ou esquerda." },
  { nome: "Anteninha", tipo: "Iscas", foto: "", preco: "", texto: "Montagem pronta no anzol para pesqueiro. Conte no pedido a cor e o tamanho que prefere." },
  { nome: "Molinete", tipo: "Carretilhas e molinetes", foto: "img/fotos/molinete.webp", preco: "", texto: "Fácil de usar, bom para quem está começando e para iscas leves." },
  { nome: "Vara de pesca", tipo: "Varas", foto: "img/fotos/vara.webp", preco: "", texto: "Modelos para carretilha ou molinete. Diga qual peixe você procura para receber a indicação certa." },
  { nome: "Boia", tipo: "Montagem", foto: "img/fotos/boia.webp", preco: "", texto: "Mostra a hora da fisgada e mantém a isca na altura certa." },
  { nome: "Anzol", tipo: "Montagem", foto: "img/fotos/anzol.webp", preco: "", texto: "Vários tamanhos. Informe o número ou o peixe que você quer pescar." },
  { nome: "Linha de pesca", tipo: "Montagem", foto: "img/fotos/linha.webp", preco: "", texto: "Monofilamento ou multifilamento. Informe a espessura no pedido." },
  { nome: "Isca artificial", tipo: "Iscas", foto: "img/fotos/isca.webp", preco: "", texto: "Modelos e cores variados para peixes predadores." },
  { nome: "Caixa de pesca", tipo: "Acessórios", foto: "img/fotos/caixa.webp", preco: "", texto: "Para levar iscas, boias e anzóis sem bagunça." },
];
