// Pescaria do topo: segurar carrega a força, soltar arremessa, puxar na hora certa fisga um sabor.
(() => {
  const tela = $("agua"), c = tela.getContext("2d"), botao = $("arremesso"), hero = $("inicio");
  let L, A, estado = "parado", t0 = 0, forca = 0, alvo, ondas = [], visivel = true, quadro = 0, espera = 0, proxima = 0;

  function medir() {
    const d = Math.min(devicePixelRatio || 1, 2);
    L = hero.clientWidth; A = hero.clientHeight;
    tela.width = L * d; tela.height = A * d;
    c.setTransform(d, 0, 0, d, 0, 0);
    pedirQuadro();
  }
  const dizer = (rotulo, dica) => { $("rotulo").textContent = rotulo; if (dica) $("dica").textContent = dica; };
  const ir = (e) => { estado = e; t0 = performance.now(); botao.classList.toggle("puxa", e === "fisgando"); pedirQuadro(); };
  const onda = (x, y, r = 70) => ondas.push({ x, y, r, t: performance.now() });

  function fisgou() {
    const s = SABORES[Math.floor(Math.random() * SABORES.length)];
    escolher(s);
    dizer("Arremessar de novo");
    $("dica").innerHTML = `Fisgou com ${s.nome.toLowerCase()}! <button>Adicionar ao pedido</button>`;
    $("dica").querySelector("button").onclick = (e) => { adicionar(s.nome, 1, e.target); $("dica").textContent = `${s.nome} está no seu pedido.`; };
  }
  function apertar() {
    if (estado === "parado") {
      dizer("Solte!"); ir("carregando");
    } else if (estado === "fisgando") {
      onda(alvo.x, alvo.y, 130); fisgou(); ir("voltando");
    } else if (estado === "esperando") {
      dizer("Segure para arremessar", "Puxou cedo demais. Espere a boia afundar."); ir("voltando");
    }
  }
  function soltar() {
    if (estado !== "carregando") return;
    alvo = { x: L * (.66 - forca * .5), y: A * (.79 - forca * .05) };
    dizer("Espere a boia afundar", "Quando ela afundar, puxe!"); ir("voando");
  }

  function desenhar(agora) {
    quadro = 0;
    const t = (agora - t0) / 1000;
    c.clearRect(0, 0, L, A);
    ondas = ondas.filter((o) => agora - o.t < 1800);
    for (const o of ondas) for (const atraso of [0, .22]) {
      const k = (agora - o.t) / 1800 - atraso;
      if (k <= 0) continue;
      c.strokeStyle = `rgba(255,255,255,${.6 * (1 - k)})`; c.lineWidth = 2;
      c.beginPath(); c.ellipse(o.x, o.y, o.r * k, o.r * k * .28, 0, 0, 7); c.stroke();
    }
    if (estado === "carregando") forca = Math.abs(((t / 1.1 + 1) % 2) - 1);
    $("forca").style.transform = `scaleX(${estado === "carregando" ? forca : 0})`;

    // Vara: curva para trás ao carregar e para a água na fisgada
    const curva = estado === "carregando" ? forca * 70 : estado === "fisgando" ? -50 + Math.sin(t * 40) * 6 : estado === "voando" ? -40 * Math.exp(-t * 4) : 0;
    const base = { x: L + 10, y: A * .97 }, ponta = { x: L - Math.min(230, L * .36) + curva, y: A * .6 + Math.abs(curva) * .35 };
    const meio = { x: L - Math.min(80, L * .12), y: A * .74 };
    const ponto = (k) => ({ x: (1 - k) ** 2 * base.x + 2 * k * (1 - k) * meio.x + k * k * ponta.x, y: (1 - k) ** 2 * base.y + 2 * k * (1 - k) * meio.y + k * k * ponta.y });
    c.lineCap = "round"; c.strokeStyle = "#0a0f2b";
    for (let i = 0; i < 24; i++) { const a = ponto(i / 24), b = ponto((i + 1) / 24); c.lineWidth = 9 - i * .32; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }

    // Boia
    const repouso = { x: ponta.x, y: ponta.y + 56 + (calmo ? 0 : Math.sin(agora / 600) * 3) };
    let b = repouso, folga = 0, afunda = 0;
    if (estado === "voando") {
      const k = Math.min(1, t / .75);
      b = { x: ponta.x + (alvo.x - ponta.x) * k, y: ponta.y + (alvo.y - ponta.y) * k - Math.sin(k * Math.PI) * A * .22 };
      if (k === 1) { onda(alvo.x, alvo.y); espera = 1.3 + Math.random() * 2; proxima = agora + 900; ir("esperando"); }
    } else if (estado === "esperando") {
      b = { x: alvo.x, y: alvo.y + Math.sin(agora / 350) * 3 }; folga = 34;
      if (agora > proxima) { onda(alvo.x, alvo.y, 32); proxima = agora + 900; }
      if (t > espera) { onda(alvo.x, alvo.y, 110); dizer("Puxe agora!", "Tá na linha! Puxe!"); ir("fisgando"); }
    } else if (estado === "fisgando") {
      afunda = 12; b = { x: alvo.x + Math.sin(t * 30) * 5, y: alvo.y + afunda };
      if (agora > proxima) { onda(alvo.x, alvo.y, 80); proxima = agora + 250; }
      if (t > 2) { dizer("Segure para arremessar", "Escapou! Tente mais uma vez."); ir("voltando"); }
    } else if (estado === "voltando") {
      const k = Math.min(1, t / .6);
      b = { x: alvo.x + (repouso.x - alvo.x) * k, y: alvo.y + (repouso.y - alvo.y) * k - Math.sin(k * Math.PI) * 60 };
      if (k === 1) ir("parado");
    }
    c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(ponta.x, ponta.y); c.quadraticCurveTo((ponta.x + b.x) / 2, (ponta.y + b.y) / 2 + folga, b.x, b.y - 12); c.stroke();
    c.globalAlpha = afunda ? .55 : 1;
    c.fillStyle = "#fff"; c.beginPath(); c.arc(b.x, b.y, 11, 0, Math.PI); c.fill();
    c.fillStyle = "#e32b2b"; c.beginPath(); c.arc(b.x, b.y, 11, Math.PI, 0); c.fill();
    c.fillRect(b.x - 2, b.y - 17, 4, 7);
    c.globalAlpha = 1;
    // Com "reduzir movimento" ligado, só anima enquanto a pessoa joga
    if (!calmo || estado !== "parado" || ondas.length) pedirQuadro();
  }
  function pedirQuadro() { if (visivel && !quadro) quadro = requestAnimationFrame(desenhar); }

  botao.addEventListener("pointerdown", (e) => { if (e.button) return; try { botao.setPointerCapture(e.pointerId); } catch {} apertar(); });
  botao.addEventListener("pointerup", soltar);
  botao.addEventListener("pointercancel", soltar);
  botao.addEventListener("contextmenu", (e) => e.preventDefault());
  botao.addEventListener("keydown", (e) => { if ([" ", "Enter"].includes(e.key)) { e.preventDefault(); if (!e.repeat) apertar(); } });
  botao.addEventListener("keyup", (e) => { if ([" ", "Enter"].includes(e.key)) soltar(); });
  botao.addEventListener("blur", soltar);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; pedirQuadro(); }).observe(hero);
  new ResizeObserver(medir).observe(hero);
})();
