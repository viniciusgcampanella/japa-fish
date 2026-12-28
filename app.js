const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const TODOS = [...ISCAS.map((i) => ({ ...i, isca: true, fotos: [i.foto, i.detalhe].filter(Boolean) })), ...PRODUTOS];
const achar = (nome) => TODOS.find((p) => p.nome === nome);
const link = (t) => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(t)}`;
const limpo = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const preco = (p) => p.preco || "Consulte o preço";

// ----- Vitrine -----
const cartao = (p) => `<article class="cartao">
  <button class="foto" data-ver="${p.nome}" aria-label="Ver ${p.nome}"><img src="${p.isca && p.detalhe ? p.detalhe : p.fotos[0]}" alt="" loading="lazy">${p.isca && p.detalhe ? `<img class="pote" src="${p.foto}" alt="" loading="lazy">` : ""}</button>
  <h3>${p.nome}</h3><p class="preco">${preco(p)}</p>
  <button class="botao" data-add="${p.nome}" aria-label="Adicionar ${p.nome}">Adicionar</button></article>`;
$("#gradeIscas").innerHTML = TODOS.filter((p) => p.isca).map(cartao).join("");
$("#categorias").innerHTML = CATEGORIAS.map((c, i) => `<a href="#${i ? "equipamentos" : "iscas"}" ${i ? `data-tipo="${c.nome}"` : ""}><img src="${c.foto}" alt="">${c.nome}</a>`).join("");
$("#filtros").innerHTML = ["Todos", ...CATEGORIAS.slice(1).map((c) => c.nome)].map((t) => `<button data-tipo="${t}">${t}</button>`).join("");

let tipo = "Todos";
function listar() {
  const q = limpo($("#busca").value), radical = q.length > 4 ? q.replace(/s$/, "") : q;
  const bate = (p) => limpo(`${p.nome} ${p.tipo || "Iscas Japa Fish"}`).includes(radical);
  // Na busca, as iscas da casa entram junto com os equipamentos
  const r = q ? TODOS.filter(bate) : PRODUTOS.filter((p) => tipo === "Todos" || p.tipo === tipo);
  $("#equipamentos h2").textContent = q ? `Resultados para "${$("#busca").value.trim()}"` : "Equipamentos";
  $("#grade").innerHTML = r.map(cartao).join("");
  $("#vazio").hidden = !!r.length;
  $("#perguntar").href = link(`Olá, ${LOJA.nome}! Vocês têm ${$("#busca").value.trim()}?`);
  $$("#filtros button").forEach((b) => b.setAttribute("aria-pressed", !q && b.dataset.tipo === tipo));
}
$("#busca").addEventListener("input", listar);
$("#formBusca").addEventListener("submit", (e) => { e.preventDefault(); listar(); $("#busca").blur(); $("#equipamentos").scrollIntoView(); });

// ----- Pedido, salvo no aparelho -----
let pedido = new Map();
try { pedido = new Map(JSON.parse(localStorage.getItem("pedido3") || "[]").filter(([n, q]) => achar(n) && q > 0)); } catch {}
function pintar() {
  const total = [...pedido.values()].reduce((a, b) => a + b, 0);
  $("#conta").textContent = total;
  $("#lista").innerHTML = [...pedido].map(([n, q]) => `<li><img src="${achar(n).fotos[0]}" alt=""><span>${n}</span><span class="qtd"><button data-n="${n}" data-d="-1" aria-label="Diminuir ${n}">−</button><b>${q}</b><button data-n="${n}" data-d="1" aria-label="Aumentar ${n}">+</button></span></li>`).join("");
  $("#lista").hidden = $("#enviar").hidden = !total;
  $("#semItens").hidden = !!total;
  $("#enviar").href = link(`Olá, ${LOJA.nome}! Quero fazer este pedido:\n\n${[...pedido].map(([n, q]) => `${q}x ${n}`).join("\n")}\n\nPode me passar o valor e a entrega?`);
}
function mudar(nome, d) {
  const q = (pedido.get(nome) || 0) + d;
  q > 0 ? pedido.set(nome, q) : pedido.delete(nome);
  try { localStorage.setItem("pedido3", JSON.stringify([...pedido])); } catch {}
  pintar();
}
let relogio;
function adicionar(nome) {
  mudar(nome, 1);
  $("#aviso").innerHTML = `<span>${nome} no pedido</span><button data-abrir>Ver pedido</button>`;
  $("#aviso").classList.add("on");
  clearTimeout(relogio); relogio = setTimeout(() => $("#aviso").classList.remove("on"), 4000);
}

// ----- Janela do produto -----
let aberto;
function verFoto(i) {
  $("#fFoto").src = aberto.fotos[i]; $("#fFoto").alt = aberto.nome;
  $$("#fMini button").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
}
function ver(nome) {
  aberto = achar(nome);
  $("#fMini").innerHTML = aberto.fotos.length > 1 ? aberto.fotos.map((f, i) => `<button data-foto="${i}" aria-label="Foto ${i + 1}"><img src="${f}" alt=""></button>`).join("") : "";
  verFoto(0);
  $("#fNome").textContent = nome; $("#fTexto").textContent = aberto.texto; $("#fPreco").textContent = preco(aberto);
  $("#ficha").showModal();
}
$("#fAdd").onclick = () => { $("#ficha").close(); adicionar(aberto.nome); };
$("#abrir").onclick = () => $("#pedido").showModal();

document.addEventListener("click", (e) => {
  const b = e.target.closest("button,a");
  if (e.target.matches("dialog")) return e.target.close();
  if (!b) return;
  const d = b.dataset;
  if (d.add) adicionar(d.add);
  if (d.ver) ver(d.ver);
  if (d.foto) verFoto(+d.foto);
  if (d.tipo) { tipo = d.tipo; $("#busca").value = ""; listar(); }
  if (d.n) { const { n, d: passo } = d; mudar(n, +passo); ($(`#lista [data-n="${n}"][data-d="${passo}"]`) || $("#pedido .fechar")).focus(); }
  if ("fecha" in d) b.closest("dialog").close();
  if ("abrir" in d) $("#pedido").showModal();
});

$("#zap").href = link(`Olá, ${LOJA.nome}! Vim pelo site.`);
$("#contato").innerHTML = [
  `WhatsApp <a href="${$("#zap").href}" target="_blank" rel="noopener">${LOJA.whatsapp.replace(/^55(\d\d)(\d{5})(\d{4})$/, "($1) $2-$3")}</a>`,
  `Instagram <a href="https://instagram.com/${LOJA.instagram}" target="_blank" rel="noopener">@${LOJA.instagram}</a>`,
  LOJA.cidade, LOJA.horario].filter(Boolean).map((x) => `<span>${x}</span>`).join("");
listar(); pintar();
