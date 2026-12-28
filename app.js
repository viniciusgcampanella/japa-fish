const $ = (id) => document.getElementById(id);
const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;
// Cada sabor vira um item do pedido, com a foto da embalagem da sua linha
const SABORES = LINHAS.flatMap((l) => l.sabores.map((s) => ({ ...s, foto: l.foto, linha: l })));
const TODOS = [...SABORES, ...PRODUTOS];
const achar = (nome) => TODOS.find((p) => p.nome === nome);

// Desenho usado enquanto não há foto
const DESENHO = `<svg viewBox="0 0 400 300" aria-hidden="true"><path d="M200 0v92" stroke="#0b1a5e" stroke-width="3"/>
<path d="M200 92v92a38 38 0 0 1-76 0v-14l20 20" fill="none" stroke="#0b1a5e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<g stroke="#0b1a5e" stroke-width="5"><path d="M200 118l62-34M200 118l62 40"/><g fill="#ffd21f"><circle cx="200" cy="118" r="24"/><circle cx="270" cy="80" r="24"/><circle cx="270" cy="162" r="24"/></g></g></svg>`;
const foto = (p, selo) => p.foto ? `<img src="${p.foto}" alt="${p.nome}" loading="lazy">` : DESENHO + (selo ? "<small>Foto em breve</small>" : "");

// ----- Pedido (fica salvo no aparelho) -----
let pedido = new Map();
try { pedido = new Map(JSON.parse(localStorage.getItem("pedido") || "[]").filter(([n]) => achar(n))); } catch {}
const link = (texto) => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(texto)}`;

function mudar(nome, delta) {
  const q = (pedido.get(nome) || 0) + delta;
  q > 0 ? pedido.set(nome, q) : pedido.delete(nome);
  try { localStorage.setItem("pedido", JSON.stringify([...pedido])); } catch {}
  atualizar();
}
function atualizar() {
  const total = [...pedido.values()].reduce((a, b) => a + b, 0);
  $("conta").textContent = total;
  $("lista").innerHTML = [...pedido].map(([n, q]) => `<li><span class="figura">${foto(achar(n))}</span><span>${n}</span><span class="qtd">
    <button data-nome="${n}" data-d="-1" aria-label="Diminuir ${n}">−</button><b>${q}</b>
    <button data-nome="${n}" data-d="1" aria-label="Aumentar ${n}">+</button></span></li>`).join("");
  $("lista").hidden = $("enviar").hidden = !total;
  $("semItens").hidden = !!total;
  $("enviar").href = link(`Olá, ${LOJA.nome}! Quero fazer este pedido:\n\n${[...pedido].map(([n, q]) => `${q}x ${n}`).join("\n")}\n\nPode me passar o valor e a entrega?`);
}
// Adiciona e faz a foto voar até o botão do pedido
function adicionar(nome, q, origem) {
  mudar(nome, q);
  const p = achar(nome), b = $("abrir");
  const pular = () => { b.classList.remove("pulo"); void b.offsetWidth; b.classList.add("pulo"); };
  if (calmo || !origem) return pular();
  const a = origem.getBoundingClientRect(), z = b.getBoundingClientRect();
  const v = document.createElement(p.foto ? "img" : "i");
  if (p.foto) v.src = p.foto;
  v.className = "voa";
  document.body.append(v);
  const x0 = a.left + a.width / 2 - 36, y0 = a.top + a.height / 2 - 36, x1 = z.right - 56, y1 = z.top - 14;
  v.animate([{ transform: `translate(${x0}px,${y0}px)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 40}px) scale(.8)`, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(.25)` }],
    { duration: 650, easing: "ease-in-out", fill: "both" }).onfinish = () => { v.remove(); pular(); };
  v.style.left = v.style.top = 0;
}

// ----- Sabores -----
let sabor, qtd = 1;
$("palco").innerHTML = LINHAS.map((l) => `<img class="pacote" src="${l.foto}" alt="${l.linha} Japa Fish">`).join("") +
  SABORES.map((s) => s.detalhe ? `<img class="detalhe" src="${s.detalhe}" alt="">` : "<i></i>").join("");
$("linhas").innerHTML = LINHAS.map((l) => `<button>${l.linha}</button>`).join("");
[...$("linhas").children].forEach((b, i) => (b.onclick = () => escolher(SABORES.find((s) => s.linha === LINHAS[i]))));
function escolher(s) {
  const l = s.linha, n = LINHAS.length;
  if (!sabor || sabor.linha !== l) {
    const daLinha = SABORES.filter((x) => x.linha === l);
    $("sabores").innerHTML = daLinha.map((x) => `<button>${x.sabor}</button>`).join("");
    [...$("sabores").children].forEach((b, i) => (b.onclick = () => escolher(daLinha[i])));
    $("notaLinha").textContent = l.nota;
    $("outros").href = link(`Olá, ${LOJA.nome}! Quais sabores de ${l.linha.toLowerCase()} vocês têm hoje?`);
  }
  sabor = s;
  [...$("palco").children].forEach((el, i) => {
    const on = i < n ? LINHAS[i] === l : SABORES[i - n] === s;
    el.classList.toggle("on", on); el.setAttribute("aria-hidden", !on);
  });
  [...$("linhas").children].forEach((b, i) => b.setAttribute("aria-pressed", LINHAS[i] === l));
  [...$("sabores").children].forEach((b) => b.setAttribute("aria-pressed", b.textContent === s.sabor));
  $("beijinhos").style.setProperty("--sabor", s.cor);
  mudarQtd(1);
}
function mudarQtd(n) {
  qtd = Math.max(1, n);
  $("qtd").textContent = qtd;
  $("addSabor").textContent = `Adicionar ${qtd} ao pedido`;
}
$("mais").onclick = () => mudarQtd(qtd + 1);
$("menos").onclick = () => mudarQtd(qtd - 1);
$("addSabor").onclick = () => { adicionar(sabor.nome, qtd, $("palco")); mudarQtd(1); };

// ----- Catálogo -----
let tipo = "Todos";
const limpo = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function mostrar() {
  const t = limpo($("busca").value.trim());
  const achados = PRODUTOS.filter((p) => (tipo === "Todos" || p.tipo === tipo) && limpo(p.nome + " " + p.tipo + " " + p.texto).includes(t));
  $("grade").innerHTML = achados.map((p) => `<article class="item" style="view-transition-name:p${PRODUTOS.indexOf(p)}">
    <button class="figura" data-ver="${p.nome}" aria-label="Ver detalhes: ${p.nome}">${foto(p, true)}</button>
    <h3>${p.nome}</h3><div class="linha"><span>${p.preco || "Consulte o preço"}</span>
    <button class="add" data-add="${p.nome}" aria-label="Adicionar ${p.nome}">Adicionar</button></div></article>`).join("");
  $("vazio").hidden = achados.length > 0;
  $("perguntar").href = link(`Olá, ${LOJA.nome}! Vocês têm ${$("busca").value.trim()}?`);
  [...$("filtros").children].forEach((b) => b.setAttribute("aria-pressed", b.textContent === tipo));
}
const trocar = () => (document.startViewTransition && !calmo ? document.startViewTransition(mostrar) : mostrar());
$("filtros").innerHTML = ["Todos", ...new Set(PRODUTOS.map((p) => p.tipo))].map((t) => `<button>${t}</button>`).join("");
$("filtros").onclick = (e) => { if (e.target.matches("button")) { tipo = e.target.textContent; trocar(); } };
$("busca").oninput = () => { tipo = "Todos"; mostrar(); };

let aberto;
$("grade").onclick = (e) => {
  const add = e.target.closest("[data-add]"), ver = e.target.closest("[data-ver]");
  if (add) adicionar(add.dataset.add, 1, add.closest(".item").querySelector(".figura"));
  if (ver) {
    aberto = achar(ver.dataset.ver);
    $("fFoto").innerHTML = foto(aberto, true);
    $("fNome").textContent = aberto.nome;
    $("fTexto").textContent = aberto.texto;
    $("fPreco").textContent = aberto.preco || "Consulte o preço pelo WhatsApp";
    $("ficha").showModal();
  }
};
$("fAdd").onclick = () => { const r = $("fAdd"); adicionar(aberto.nome, 1, r); $("ficha").close(); };

// ----- Janelas, links e topo -----
$("abrir").onclick = () => $("pedido").showModal();
$("lista").onclick = (e) => { const b = e.target.closest("[data-d]"); if (b) mudar(b.dataset.nome, +b.dataset.d); };
document.querySelectorAll("dialog").forEach((d) => (d.onclick = (e) => { if (e.target === d || e.target.closest("[data-fecha]")) d.close(); }));
$("avisos").href = link(`Olá, ${LOJA.nome}! Quero receber avisos de promoções e novidades.`);
$("flutua").href = link(`Olá, ${LOJA.nome}! Vim pelo site e quero tirar uma dúvida.`);
$("contato").innerHTML = [LOJA.cidade, LOJA.horario, LOJA.instagram && `<a href="https://instagram.com/${LOJA.instagram}">@${LOJA.instagram}</a>`].filter(Boolean).join(" · ");

function rolar() {
  $("topo").classList.toggle("solido", scrollY > 40);
  $("flutua").classList.toggle("some", scrollY < (innerWidth < 800 ? $("produtos").offsetTop - 80 : innerHeight * .6));
  if (!calmo && scrollY < innerHeight) $("cena").style.transform = `translateY(${scrollY * .25}px)`;
}
addEventListener("scroll", rolar, { passive: true });
if (!calmo && matchMedia("(hover:hover)").matches) $("inicio").onpointermove = (e) => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  $("logo").style.transform = `perspective(700px) rotateY(${x * 28}deg) rotateX(${-y * 20}deg)`;
};
escolher(SABORES[0]); mostrar(); atualizar(); rolar();
