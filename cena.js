// Parte animada: logo que gira, lago da capa e anteninha em 3D. O pedido funciona sem este arquivo.
// ----- Logo em moeda 3D: passar o mouse dá impulso, arrastar gira, soltar deixa rodando -----
{
  const m = $("#moeda");
  const beira = Array.from({ length: 13 }, (_, i) => `<i style="transform:translateZ(calc(var(--e)*${(i - 6) / 6}))"></i>`).join("");
  m.innerHTML = `<span class="disco">${beira}<img src="img/logo.webp" alt="Japa Fish, iscas e artigos para pesca"><img class="verso" src="img/logo.webp" alt=""></span>`;
  const d = $(".disco", m);
  let ang = 0, vel = 0, inc = 0, incAlvo = 0, preso = null, rodando = false, antes = 0;
  const passo = (t) => {
    const dt = Math.min(.04, (t - antes) / 1000 || .016); antes = t;
    if (!preso) {
      vel *= Math.exp(-1.1 * dt);
      const alvo = Math.round((ang + vel * .25) / 360) * 360; // assenta sempre de frente
      if (Math.abs(vel) < 260) vel += ((alvo - ang) * 26 - vel * 5) * dt;
      ang += vel * dt;
    }
    inc += (incAlvo - inc) * Math.min(1, dt * 9);
    d.style.transform = `rotateX(${inc}deg) rotateY(${ang}deg)`;
    if (preso || Math.abs(vel) > 1 || Math.abs(inc - incAlvo) > .1 || Math.abs(ang - Math.round(ang / 360) * 360) > .2) requestAnimationFrame(passo); else rodando = false;
  };
  const ligar = () => { if (!rodando) { rodando = true; antes = performance.now(); requestAnimationFrame(passo); } };
  m.girar = (v) => { vel += v; ligar(); };
  m.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { const r = m.getBoundingClientRect(); m.girar(e.clientX < r.left + r.width / 2 ? 900 : -900); } });
  m.addEventListener("pointermove", (e) => {
    const r = m.getBoundingClientRect(); incAlvo = -((e.clientY - r.top) / r.height - .5) * 26;
    if (preso) { const dx = e.clientX - preso.x, ag = performance.now(); ang += dx * .9; vel = dx * .9 / Math.max(.008, (ag - preso.t) / 1000); preso = { x: e.clientX, t: ag, foi: preso.foi + Math.abs(dx) }; }
    ligar();
  });
  m.addEventListener("pointerdown", (e) => { preso = { x: e.clientX, t: performance.now(), foi: 0 }; m.setPointerCapture(e.pointerId); vel = 0; ligar(); });
  const soltar = () => { if (preso && preso.foi < 4) vel = 1000; preso = null; };
  m.addEventListener("pointerup", soltar); m.addEventListener("pointercancel", soltar);
  m.addEventListener("pointerleave", () => { incAlvo = 0; ligar(); });
  m.addEventListener("click", (e) => { if (e.detail === 0) m.girar(1000); }); // teclado
}

// Aparelho fraco, internet lenta ou economia de dados: sem 3D (?leve=1 força, ?leve=0 desliga)
const LEVE = (() => {
  const q = new URLSearchParams(location.search).get("leve"); if (q) return q === "1";
  const c = navigator.connection || {};
  if (c.saveData || /2g|3g/.test(c.effectiveType || "") || (navigator.deviceMemory || 8) <= 2) return true;
  try { if (sessionStorage.getItem("leve")) return true; return !document.createElement("canvas").getContext("webgl2"); } catch { return false; }
})();

// Versão leve: a foto entra no lugar do 3D e a biblioteca 3D nem é baixada
const ficarLeve = () => document.documentElement.classList.add("leve");
// 3D só quando o aparelho aguenta
function anteninhaSimples() {
  const r = $("#anteninha"), pintar = (g, i) => $$(`[${g}] button`, r).forEach((b, n) => b.setAttribute("aria-pressed", n === i)); let m = 1, c = 1, z = 1;
  const tudo = () => { pintar("data-modelos", m); pintar("data-cores", c); pintar("data-micangas", z); $("[data-escolha]", r).textContent = `${ANTENINHAS[m].nome}, cor ${CORES_EVA[c].nome.toLowerCase()}, miçanga ${CORES_MICANGA[z].nome.toLowerCase()}`; };
  $("[data-modelos]", r).innerHTML = ANTENINHAS.map((a) => `<button>${a.nome}</button>`).join("");
  $("[data-cores]", r).innerHTML = CORES_EVA.map((a) => `<button style="--c:${a.cor}" aria-label="${a.nome}"></button>`).join("");
  $("[data-micangas]", r).innerHTML = CORES_MICANGA.map((a) => `<button style="--c:${a.cor}" aria-label="${a.nome}" title="${a.nome}"></button>`).join("");
  $$("[data-micangas] button", r).forEach((b, i) => (b.onclick = () => { z = i; tudo(); }));
  $$("[data-modelos] button", r).forEach((b, i) => (b.onclick = () => { m = i; tudo(); }));
  $$("[data-cores] button", r).forEach((b, i) => (b.onclick = () => { c = i; tudo(); }));
  $("[data-addant]", r).onclick = () => adicionar(`Anteninha ${$("[data-escolha]", r).textContent} (sob encomenda)`); tudo();
}
if (LEVE) { ficarLeve(); anteninhaSimples(); }
else try {
  const [{ montarAnteninha }, { criarLago }] = await Promise.all([import("./objetos3d.js"), import("./lago.js")]);
  criarLago($("#agua"), () => { try { sessionStorage.setItem("leve", "1"); } catch {} ficarLeve(); });
  montarAnteninha($("#anteninha"));
} catch { ficarLeve(); anteninhaSimples(); }
