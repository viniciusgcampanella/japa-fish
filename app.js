const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const TODOS = [...ISCAS.map((i) => ({ ...i, isca: true, fotos: [i.foto] })), ...PRODUTOS];
// "Anteninha Em V, cor amarela, miçanga vermelha (sob encomenda)" (montada no site) usa a foto e os dados de "Anteninha Barão"
const achar = (nome) => TODOS.find((p) => p.nome === nome) || (/^Anteninha .+, cor /.test(nome) ? achar("Anteninha Barão") : undefined);
const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Modo claro e escuro
const pintarTema = () => {
  const escuro = document.documentElement.dataset.tema === "escuro";
  $("#tema").title = escuro ? "Usar modo claro" : "Usar modo escuro"; $("#tema").setAttribute("aria-label", $("#tema").title);
  $("meta[name=theme-color]").content = escuro ? "#0a1124" : "#ffffff";
};
$("#tema").onclick = () => {
  const t = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
  document.documentElement.dataset.tema = t; try { localStorage.setItem("tema", t); } catch {} pintarTema();
};
pintarTema();
const link = (t) => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(t)}`;
const limpo = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const preco = (p) => p.preco || "Consulte o preço";

// ----- Vitrine -----
const semFoto = (p) => `<span class="sem-foto"><b>${p.marca || LOJA.nome}</b></span>`;
const cartao = (p) => `<article class="cartao">
  <button class="foto" data-ver="${p.nome}" aria-label="Ver ${p.nome}">${p.fotos[0] ? `<img src="${p.fotos[0]}" alt="" loading="lazy">` : semFoto(p)}${p.fotos[1] ? `<img class="outra" src="${p.fotos[1]}" alt="" loading="lazy">` : ""}</button>
  <h3>${p.nome}</h3><p class="preco">${preco(p)}</p>
  <button class="botao" data-add="${p.nome}" aria-label="Adicionar ${p.nome}">Adicionar</button></article>`;
const painel = (i) => `<article class="painel" style="--cor:${i.cor}"><img class="ing" src="${i.foto}" alt="Embalagem: ${i.nome}">
  <button class="abre" aria-label="Mostrar ${i.nome}"></button><div class="conteudo"><h3>${i.curto}</h3><div class="mais"><div><p>${i.nome}. ${i.texto}</p><p class="valor">${preco(i)}</p><button class="botao" data-add="${i.nome}">Adicionar</button></div></div></div></article>`;
$("#linhas").innerHTML = [...new Set(ISCAS.map((i) => i.linha))].map((l) => `<h3 class="linha">${l}</h3><div class="paineis">${ISCAS.filter((i) => i.linha === l).map(painel).join("")}</div>`).join("");
// Em cada fileira, um painel fica aberto
$$(".paineis").forEach((fileira) => {
const paineis = [...fileira.children], abrirPainel = (n) => paineis.forEach((p, i) => { p.classList.toggle("on", i === n); $(".abre", p).setAttribute("aria-expanded", i === n); });
paineis.forEach((p, i) => { $(".abre", p).onclick = () => abrirPainel(i); p.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") abrirPainel(i); }); });
abrirPainel(0);
});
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
  $$("#grade .cartao").forEach((c, i) => c.style.viewTransitionName = `c${TODOS.indexOf(r[i])}`);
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
  $("#lista").innerHTML = [...pedido].map(([n, q]) => `<li>${achar(n).fotos[0] ? `<img src="${achar(n).fotos[0]}" alt="">` : semFoto(achar(n))}<span>${n}</span><span class="qtd"><button data-n="${n}" data-d="-1" aria-label="Diminuir ${n}">−</button><b>${q}</b><button data-n="${n}" data-d="1" aria-label="Aumentar ${n}">+</button></span></li>`).join("");
  $("#lista").hidden = $("#campoObs").hidden = $("#enviar").hidden = !total;
  $("#semItens").hidden = !!total;
  const obs = $("#obs").value.trim();
  $("#enviar").href = link(`Olá, ${LOJA.nome}! Quero fazer este pedido:\n\n${[...pedido].map(([n, q]) => `${q}x ${n}`).join("\n")}${obs ? `\n\nObservação: ${obs}` : ""}\n\nPode me passar o valor e a entrega?`);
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
  $("#aviso").innerHTML = `<span>Adicionado: ${nome}</span><button data-abrir>Ver pedido</button>`;
  $("#aviso").classList.add("on");
  $("#conta").animate([{ scale: 1 }, { scale: 1.6 }, { scale: 1 }], 350);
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
  $("#fFoto").hidden = !aberto.fotos.length; $("#fMarca").innerHTML = aberto.fotos.length ? "" : semFoto(aberto);
  if (aberto.fotos.length) verFoto(0);
  $("#fSite").hidden = !aberto.site; $("#fSite").href = aberto.site || "#"; $("#fSite").textContent = `Ver fotos no site da ${aberto.marca}`;
  $("#fNome").textContent = nome; $("#fTexto").textContent = aberto.texto; $("#fPreco").textContent = preco(aberto);
  $("#ficha").showModal();
}
$("#fAdd").onclick = () => { $("#ficha").close(); adicionar(aberto.nome); };
$("#obs").addEventListener("input", pintar);
$("#verProdutos").onclick = () => $("#iscas").scrollIntoView();
$("#abrir").onclick = () => $("#pedido").showModal();

document.addEventListener("click", (e) => {
  const b = e.target.closest("button,a");
  if (e.target.matches("dialog")) return e.target.close();
  if (!b) return;
  const d = b.dataset;
  if (d.add) adicionar(d.add);
  if (d.ver) ver(d.ver);
  if (d.foto) verFoto(+d.foto);
  if (d.tipo) { tipo = d.tipo; $("#busca").value = ""; document.startViewTransition ? document.startViewTransition(listar) : listar(); }
  if (d.n) { const { n, d: passo } = d; mudar(n, +passo); ($(`#lista [data-n="${n}"][data-d="${passo}"]`) || $("#pedido .fechar")).focus(); }
  if ("fecha" in d) b.closest("dialog").close();
  if ("abrir" in d) $("#pedido").showModal();
});

$("#instaCapa").href = `https://instagram.com/${LOJA.instagram}`;
$("#zap").href = $("#zapCapa").href = link(`Olá, ${LOJA.nome}! Vim pelo site.`);
$("#contato").innerHTML = [
  `WhatsApp <a href="${$("#zap").href}" target="_blank" rel="noopener">${LOJA.whatsapp.replace(/^55(\d\d)(\d{5})(\d{4})$/, "($1) $2-$3")}</a>`,
  `Instagram <a href="https://instagram.com/${LOJA.instagram}" target="_blank" rel="noopener">@${LOJA.instagram}</a>`,
  LOJA.cidade, LOJA.horario, LOJA.cnpj && `CNPJ ${LOJA.cnpj}`].filter(Boolean).map((x) => `<span>${x}</span>`).join("");
listar(); pintar();
