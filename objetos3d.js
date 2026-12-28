// Objetos 3D: boia e anteninhas.
import * as T from "./lib/three.module.min.js";
import { RoomEnvironment } from "./lib/RoomEnvironment.js";
export { T };

const tela = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; };
let grao;
export function graos() { // relevo de EVA / massa de coco
  if (grao) return grao;
  grao = new T.CanvasTexture(tela(256, 256, (c, w, h) => {
    c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { const v = 60 + Math.random() * 150 | 0; c.fillStyle = `rgba(${v},${v},${v},.55)`; c.beginPath(); c.arc(Math.random() * w, Math.random() * h, .8 + Math.random() * 2.2, 0, 7); c.fill(); }
  }));
  grao.wrapS = grao.wrapT = T.RepeatWrapping; grao.repeat.set(3, 2);
  return grao;
}
export function ambiente(r) { const p = new T.PMREMGenerator(r), e = p.fromScene(new RoomEnvironment(), .04).texture; p.dispose(); return e; }
const metal = (cor = "#c9ced6", rough = .22) => new T.MeshStandardMaterial({ color: cor, metalness: 1, roughness: rough });
const lathe = (pts, mat, seg = 64) => new T.Mesh(new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), seg), mat);
const cilindro = (a, b, r, mat) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 12), mat); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };

// Boia de arremesso: corpo vermelho e amarelo, haste branca e ponta preta. A água fica em y = 0.
export function boia() {
  const g = new T.Group();
  const p = (cor) => new T.MeshPhysicalMaterial({ color: cor, roughness: .42, clearcoat: .6, clearcoatRoughness: .25 });
  const verm = p("#f01c10"), amar = p("#e6f000"), preto = p("#141416"), haste = p("#f1efe8");
  g.add(lathe([[.3, -1.75], [.44, -1.3], [.66, -.5], [.8, .2], [.84, .5]], amar));
  g.add(lathe([[.17, -2.5], [.26, -1.75], [.3, -1.72]], preto, 32));
  g.add(lathe([[.84, .72], [.82, 1.05], [.7, 1.6], [.52, 2.15], [.4, 2.42], [.3, 2.52], [.13, 2.56]], verm));
  g.add(lathe([[.84, .5], [.855, .51], [.855, .57], [.84, .58]], preto), lathe([[.84, .58], [.84, .64]], amar), lathe([[.84, .64], [.855, .65], [.855, .71], [.84, .72]], preto));
  g.add(lathe([[.12, 2.5], [.12, 4.75], [.08, 4.8], [0, 4.8]], haste, 24));
  g.add(lathe([[.12, 3.2], [.25, 3.24], [.3, 3.34], [.3, 4.16], [.25, 4.26], [.12, 4.3]], verm, 32));
  const a = new T.Mesh(new T.TorusGeometry(.09, .025, 10, 24), metal()); a.position.y = 4.87; g.add(a);
  return g;
}

// Gomos escuros da miçanga, multiplicados pela cor
let _gomos;
function gomos() {
  if (_gomos) return _gomos;
  const c = document.createElement("canvas"); c.width = 512; c.height = 8; const x = c.getContext("2d");
  for (let i = 0; i < 512; i++) { const l = Math.round(255 * (.22 + .78 * Math.min(1, Math.abs(Math.sin(i / 512 * Math.PI * 16)) * 1.7))); x.fillStyle = `rgb(${l},${l},${l})`; x.fillRect(i, 0, 1, 8); }
  _gomos = new T.CanvasTexture(c); _gomos.colorSpace = T.SRGBColorSpace; return _gomos;
}
// Anteninha: anzol + miçangas + EVA. g.pintar(cor) muda o EVA; g.pintarMicanga(cor), a miçanga da ponta.
export function anteninha(tipo, cor, corMicanga) {
  const g = new T.Group(), aco = metal("#8f959e", .28), V = (x, y, z = 0) => new T.Vector3(x, y, z);
  const eva = new T.MeshStandardMaterial({ color: cor, roughness: .95, bumpMap: graos(), bumpScale: 3 });
  const curva = [V(0, 1.15), V(0, .7), V(0, .25), V(.02, -.1)];
  for (let i = 1; i <= 8; i++) { const a = Math.PI + Math.PI * i / 8; curva.push(V(.42 + Math.cos(a) * .4, -.18 + Math.sin(a) * .42)); }
  curva.push(V(.8, .02), V(.76, .16));
  const c = new T.CatmullRomCurve3(curva);
  g.add(new T.Mesh(new T.TubeGeometry(c, 120, .035, 14), aco));
  const ponta = new T.Mesh(new T.ConeGeometry(.036, .2, 14), aco); ponta.position.set(.742, .25, 0); ponta.rotation.z = .2; g.add(ponta);
  const farpa = new T.Mesh(new T.ConeGeometry(.02, .15, 10), aco); farpa.position.set(.7, .1, 0); farpa.rotation.z = 2.6; g.add(farpa);
  const olho = new T.Mesh(new T.TorusGeometry(.085, .03, 12, 28), aco); olho.position.y = 1.24; g.add(olho);
  const bola = (p, r, ey = 1) => { const m = new T.Mesh(new T.SphereGeometry(r, 48, 36), eva); m.position.copy(p); m.scale.y = ey; m.rotation.set(Math.random(), Math.random() * 6, 0); if (ey !== 1) m.rotation.set(0, 0, 0); g.add(m); };
  const micanga = (y, r = .13) => { const m = new T.Mesh(new T.TorusGeometry(r * .62, r * .45, 18, 32), new T.MeshPhysicalMaterial({ color: "#3a4a22", metalness: .5, roughness: .2, clearcoat: 1, iridescence: 1 })); m.rotation.x = Math.PI / 2; m.position.y = y; g.add(m); };
  const conta = new T.Mesh(new T.SphereGeometry(.18, 48, 36), new T.MeshPhysicalMaterial({ color: corMicanga, map: gomos(), bumpMap: gomos(), bumpScale: 2, roughness: .35, clearcoat: .8, clearcoatRoughness: .2 }));
  conta.position.set(.785, .06, 0); conta.rotation.z = .2; g.add(conta);
  if (tipo === "explosao") { bola(V(0, .62), .36, 1.25); micanga(.06); }
  if (tipo === "v") { bola(V(0, .92), .2); bola(V(0, .55), .2); micanga(.2, .16); for (const s of [-1, 1]) { g.add(cilindro(V(0, .2), V(-.32, -.02, s * .6), .02, aco)); bola(V(-.32, -.02, s * .62), .2); } }
  if (tipo === "x") { bola(V(0, .5), .19); micanga(.14); for (const s of [-1, 1]) for (const k of [-1, 1]) { const f = V(-.12, .5 + s * .34, k * .44); g.add(cilindro(V(0, .5), f, .018, aco)); bola(f, .19); } }
  g.pintar = (h) => eva.color.set(h); g.pintarMicanga = (h) => conta.material.color.set(h);
  return g;
}

// Visor giratório de um objeto: arrastar roda, trocar anima
export function visorAnteninha(canvas, { escuro = false } = {}) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = escuro ? 1.1 : 1.25;
  const s = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 30); cam.position.set(0, .4, 6.4); cam.lookAt(0, .35, 0);
  s.environment = ambiente(r); s.environmentIntensity = .55;
  const luz = new T.DirectionalLight("#fff3dc", 2.1); luz.position.set(3, 4, 4); s.add(luz);
  let obj, rot = -.6, vel = 0, inc = .1, arr = null, esc = 0, id = 0, ant = 0, vis = false, cor = CORES_EVA[1].cor, mic = CORES_MICANGA[1].cor;
  const quadro = (t) => {
    id = 0; const dt = Math.min(.05, (t - ant) / 1000 || .016); ant = t;
    if (!arr) { vel *= Math.exp(-2.2 * dt); rot += (vel + .35) * dt; }
    esc += (1 - esc) * Math.min(1, dt * 9);
    if (obj) { obj.rotation.set(inc, rot + (1 - esc) * 4, 0); obj.scale.setScalar(Math.max(.01, esc)); }
    r.render(s, cam);
    if (vis) pedir();
  };
  const pedir = () => { if (!id && vis) id = requestAnimationFrame(quadro); };
  const medir = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < h ? 5.6 * Math.min(1.5, h / w) : 5.6; cam.updateProjectionMatrix(); pedir(); };
  canvas.style.touchAction = "pan-y"; canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", (e) => { arr = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); pedir(); });
  canvas.addEventListener("pointermove", (e) => { if (!arr) return; const dx = e.clientX - arr.x; rot += dx * .011; vel = dx * .5; inc = limitar(inc + (e.clientY - arr.y) * .006, -.7, .9); arr = { x: e.clientX, y: e.clientY }; pedir(); });
  for (const ev of ["pointerup", "pointercancel"]) canvas.addEventListener(ev, () => { arr = null; pedir(); });
  new ResizeObserver(medir).observe(canvas);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; pedir(); }).observe(canvas);
  return { r, s, cam, quadro,
    modelo(t) { if (obj) s.remove(obj); obj = anteninha(t, cor, mic); s.add(obj); esc = 0; pedir(); },
    cor(c) { cor = c; obj?.pintar(c); vel += 4; pedir(); },
    micanga(c) { mic = c; obj?.pintarMicanga(c); vel += 4; pedir(); } };
}
// Liga o visor aos botões de modelo e cor
export function montarAnteninha(raiz, opts) {
  const v = visorAnteninha($("canvas", raiz), opts); let m = ANTENINHAS[1], c = CORES_EVA[1], z = CORES_MICANGA[1];
  $("[data-modelos]", raiz).innerHTML = ANTENINHAS.map((a) => `<button>${a.nome}</button>`).join("");
  $("[data-cores]", raiz).innerHTML = CORES_EVA.map((a) => `<button style="--c:${a.cor}" aria-label="${a.nome}" title="${a.nome}"></button>`).join("");
  $("[data-micangas]", raiz).innerHTML = CORES_MICANGA.map((a) => `<button style="--c:${a.cor}" aria-label="${a.nome}" title="${a.nome}"></button>`).join("");
  const pinta = () => {
    $$("[data-modelos] button", raiz).forEach((b, i) => b.setAttribute("aria-pressed", ANTENINHAS[i] === m));
    $$("[data-cores] button", raiz).forEach((b, i) => b.setAttribute("aria-pressed", CORES_EVA[i] === c));
    $$("[data-micangas] button", raiz).forEach((b, i) => b.setAttribute("aria-pressed", CORES_MICANGA[i] === z));
    $("[data-escolha]", raiz).textContent = `${m.nome}, cor ${c.nome.toLowerCase()}, miçanga ${z.nome.toLowerCase()}`;
  };
  $$("[data-modelos] button", raiz).forEach((b, i) => (b.onclick = () => { m = ANTENINHAS[i]; v.modelo(m.id); pinta(); }));
  $$("[data-cores] button", raiz).forEach((b, i) => (b.onclick = () => { c = CORES_EVA[i]; v.cor(c.cor); pinta(); }));
  $$("[data-micangas] button", raiz).forEach((b, i) => (b.onclick = () => { z = CORES_MICANGA[i]; v.micanga(z.cor); pinta(); }));
  $("[data-addant]", raiz).onclick = () => adicionar(`Anteninha ${$("[data-escolha]", raiz).textContent} (sob encomenda)`);
  v.modelo(m.id); pinta(); return v;
}
