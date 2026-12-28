// ===== EDITE AQUI: dados da loja e produtos =====
const LOJA = {
  // Só números, com 55 + DDD. Ex.: "5511999999999".
  // Vazio: o WhatsApp abre e deixa escolher o contato (bom para demonstração).
  whatsapp: "",
  instagram: "",  // só o usuário, sem @
  cidade: "",     // ex.: "Campinas, SP"
  horario: "",    // ex.: "Segunda a sábado, 9h às 18h"
};

// Cores de exemplo do beijinho. "hex" é a cor mostrada na tela.
const CORES = [
  { nome: "Amarelo", hex: "#ffd21f" },
  { nome: "Laranja", hex: "#ff7a1a" },
  { nome: "Vermelho", hex: "#df2b2b" },
  { nome: "Rosa", hex: "#ff7fb0" },
  { nome: "Branco", hex: "#ffffff" },
  { nome: "Verde", hex: "#5fbf3a" },
];

// preco: "" mostra "Preço no WhatsApp". Com valor, ex.: "R$ 12,00".
// foto: "" usa o desenho. Com foto, ex.: "img/boia.webp".
// desenho: massa | anteninha | boia | anzol | linha | alicate
const PRODUTOS = [
  { id: "massa", nome: "Massa para pesca", tipo: "Iscas", desenho: "massa", preco: "", foto: "" },
  { id: "anteninha", nome: "Anteninha", tipo: "Iscas", desenho: "anteninha", preco: "", foto: "" },
  { id: "boia", nome: "Boia", tipo: "Montagem", desenho: "boia", preco: "", foto: "" },
  { id: "anzol", nome: "Anzol", tipo: "Montagem", desenho: "anzol", preco: "", foto: "" },
  { id: "linha", nome: "Linha de pesca", tipo: "Montagem", desenho: "linha", preco: "", foto: "" },
  { id: "alicate", nome: "Alicate de pesca", tipo: "Acessórios", desenho: "alicate", preco: "", foto: "" },
];
