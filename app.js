const $ = (id) => document.getElementById(id);
const DESENHOS = {
  massa: '<path class="c" d="M25 22h50l6 66H19z"/><path class="b" d="M29 44h42v26H29z"/><path d="M25 32h50"/>',
  anteninha: '<path d="M50 8v30M50 66v26"/><circle class="a" cx="50" cy="52" r="14"/><circle class="c" cx="50" cy="12" r="5"/>',
  boia: '<path d="M50 6v18M50 80v14"/><ellipse class="b" cx="50" cy="52" rx="24" ry="28"/><path class="a" d="M26 52a24 28 0 0 1 48 0z"/>',
  anzol: '<circle cx="62" cy="14" r="7"/><path d="M62 21v42a20 20 0 0 1-40 0V50l12 12"/>',
  linha: '<path class="c" d="M28 24h44v52H28z"/><path d="M28 37h44M28 50h44M28 63h44"/><path class="b" d="M20 14h60v10H20zM20 76h60v10H20z"/><path d="M72 58q18 4 16 34"/>',
  alicate: '<path class="b" d="M46 46 38 10q-12 12-4 36zM54 46l8-36q12 12 4 36z"/><path class="c" d="M44 52q-22 14-18 40h10q0-22 18-34zM56 52q22 14 18 40H64q0-22-18-34z"/><circle class="a" cx="50" cy="50" r="7"/>',
};
const pedido = new Map(); // nome -> quantidade

const link = (texto) => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(texto)}`;
const nomeCor = (c) => `Beijinho ${c.nome.toLowerCase()}`;

function mudar(nome, delta) {
  const q = (pedido.get(nome) || 0) + delta;
  q > 0 ? pedido.set(nome, q) : pedido.delete(nome);
  atualizar();
}

function atualizar() {
  const total = [...pedido.values()].reduce((a, b) => a + b, 0);
  $("barra").hidden = !total;
  $("barra").textContent = `Ver pedido (${total} ${total === 1 ? "item" : "itens"})`;
  document.querySelectorAll(".cor").forEach((b) => {
    const q = pedido.get(b.dataset.nome);
    b.setAttribute("aria-pressed", !!q);
    b.querySelector("small").textContent = q ? `${q} no pedido` : "Adicionar";
  });
  document.querySelectorAll(".add").forEach((b) => {
    const q = pedido.get(b.dataset.nome);
    b.textContent = q ? `Adicionar (${q})` : "Adicionar";
  });
  $("lista").innerHTML = [...pedido].map(([n, q]) => `<li><span>${n}</span><span class="qtd">
    <button data-nome="${n}" data-d="-1" aria-label="Diminuir ${n}">−</button><b>${q}</b>
    <button data-nome="${n}" data-d="1" aria-label="Aumentar ${n}">+</button></span></li>`).join("");
  $("enviar").href = link(`Olá, Japa Fish! Quero fazer este pedido:\n\n${[...pedido].map(([n, q]) => `${q}x ${n}`).join("\n")}\n\nPode me passar o valor e a entrega?`);
  if (!total && $("pedido").open) $("pedido").close();
}

function mostrar(tipo) {
  $("grade").innerHTML = PRODUTOS.filter((p) => tipo === "Todos" || p.tipo === tipo).map((p) => `<article class="item">
    <div class="figura">${p.foto ? `<img src="${p.foto}" alt="${p.nome}" loading="lazy">` : `<svg viewBox="0 0 100 100" aria-hidden="true">${DESENHOS[p.desenho]}</svg>`}</div>
    <h3>${p.nome}</h3><div class="linha"><span>${p.preco || "Preço no WhatsApp"}</span>
    <button class="add" data-nome="${p.nome}" aria-label="Adicionar ${p.nome}">Adicionar</button></div></article>`).join("");
  document.querySelectorAll("#filtros button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === tipo));
  atualizar();
}

$("cores").innerHTML = CORES.map((c) => `<button class="cor" data-nome="${nomeCor(c)}" style="--c:${c.hex}"><i></i>${c.nome}<small></small></button>`).join("");
$("filtros").innerHTML = ["Todos", ...new Set(PRODUTOS.map((p) => p.tipo))].map((t) => `<button>${t}</button>`).join("");
$("avisos").href = link("Olá, Japa Fish! Quero receber avisos de promoções e novidades.");
$("contato").innerHTML = [LOJA.cidade, LOJA.horario, LOJA.instagram && `<a href="https://instagram.com/${LOJA.instagram}">@${LOJA.instagram}</a>`].filter(Boolean).join(" · ");

$("cores").onclick = $("grade").onclick = (e) => { const b = e.target.closest("[data-nome]"); if (b) mudar(b.dataset.nome, 1); };
$("filtros").onclick = (e) => { if (e.target.matches("button")) mostrar(e.target.textContent); };
$("lista").onclick = (e) => { const b = e.target.closest("[data-d]"); if (b) mudar(b.dataset.nome, +b.dataset.d); };
$("barra").onclick = () => $("pedido").showModal();
$("fechar").onclick = () => $("pedido").close();
$("pedido").onclick = (e) => { if (e.target === $("pedido")) $("pedido").close(); };
mostrar("Todos");
