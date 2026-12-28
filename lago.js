// Lago da capa: a foto vira água de verdade (ondas simuladas), com boia e vara em 3D.
import { T, boia } from "./objetos3d.js";

export function criarLago(canvas, aoTravar) {
  const r = new T.WebGLRenderer({ canvas, antialias: true });
  r.toneMapping = T.ACESFilmicToneMapping; r.autoClear = false;
  const TAN = .42, ALT = 1.5, HORIZ = .375, PA = 1.5, LADO = 14, N = 512; // campo de visão, altura do olho, horizonte da foto
  const cam = new T.PerspectiveCamera(50, 1, .05, 60); cam.position.y = ALT;
  let asp = 1, yh = 0, sx = 1, sy = 1, cx = .5, cy = .5;

  // ----- simulação das ondas -----
  const alvo = () => new T.WebGLRenderTarget(N, N, { type: T.HalfFloatType, format: T.RGBAFormat, depthBuffer: false });
  let A = alvo(), B = alvo(); const fila = [];
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; const cq = new T.Scene(); cq.add(quad); const co = new T.Camera();
  const vert = "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";
  const mSim = new T.ShaderMaterial({ vertexShader: vert, depthTest: false, uniforms: { h: { value: null }, g: { value: new T.Vector4() } }, fragmentShader: `
    varying vec2 v;uniform sampler2D h;uniform vec4 g;void main(){vec2 e=vec2(1./${N}.,0.);vec2 c=texture2D(h,v).rg;
    float s=texture2D(h,v+e.xy).r+texture2D(h,v-e.xy).r+texture2D(h,v+e.yx).r+texture2D(h,v-e.yx).r;
    float n=(s*.5-c.g)*.988;n+=g.w*exp(-dot(v-g.xy,v-g.xy)/(g.z*g.z));vec2 b=smoothstep(0.,.04,v)*smoothstep(0.,.04,1.-v);gl_FragColor=vec4(n*b.x*b.y,c.r,0.,1.);}` });
  // ----- água + foto -----
  const foto = new T.TextureLoader().load("img/fotos/lago.webp", () => pedir()); foto.colorSpace = T.NoColorSpace;
  const RT = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 });
  const mAgua = new T.ShaderMaterial({ vertexShader: vert, depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: { foto: { value: foto }, h: { value: null }, refl: { value: RT.texture }, asp: { value: 1 }, yh: { value: 0 }, cv: { value: new T.Vector4() }, t: { value: 0 }, amb: { value: MOV ? 1 : .25 } }, fragmentShader: `
    varying vec2 v;uniform sampler2D foto,h,refl;uniform float asp,yh,t,amb;uniform vec4 cv;
    vec3 f(vec2 n){return texture2D(foto,clamp(cv.xy+n*.5*cv.zw,.001,.999)).rgb;}
    void main(){vec2 n=v*2.-1.;float y=yh-n.y;
      if(y<=.004){gl_FragColor=vec4(f(n),1.);return;}
      float d=${ALT.toFixed(2)}/(y*${TAN.toFixed(2)});vec2 w=vec2(n.x*${TAN.toFixed(2)}*asp*d,d);
      vec2 u=vec2(w.x/${LADO}.+.5,w.y/${LADO}.);vec2 e=vec2(1.5/${N}.,0.);
      vec2 g=vec2(texture2D(h,u+e.xy).r-texture2D(h,u-e.xy).r,texture2D(h,u+e.yx).r-texture2D(h,u-e.yx).r)*step(u.y,1.);
      vec2 o=vec2(cos(w.x*2.1+w.y*1.3+t*.9)+.6*cos(w.x*4.7-w.y*3.1-t*1.5),cos(w.y*3.4-w.x*.7+t*1.1)+.7*sin(w.y*7.3+w.x*2.2+t*1.7))*.010*amb;
      float p=1./(1.+d*.16);vec2 q=(g*1.5+o)*p;
      vec3 c=f(n+vec2(q.x*.8,-abs(q.y)*.3+q.y*1.1));
      vec4 k=texture2D(refl,v+q*vec2(.35,.55));k.rgb=pow(max(k.rgb,0.),vec3(.4545));
      c=mix(c,k.rgb*.8,clamp(k.a,0.,1.)*.62);
      float b=clamp(g.y*7.+g.x*2.5,-1.,1.);c+=vec3(1.,.78,.45)*max(b,0.)*.34*(.35+dot(c,vec3(.4)))+c*min(b,0.)*.45;
      gl_FragColor=vec4(c,1.);}` });
  // ----- cena 3D -----
  const cena = new T.Scene();
  new T.TextureLoader().load("img/fotos/lago.webp", (t) => { t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.SRGBColorSpace; const p = new T.PMREMGenerator(r); cena.environment = p.fromEquirectangular(t).texture; cena.environmentIntensity = 1.5; p.dispose(); t.dispose(); pedir(); });
  const sol = new T.DirectionalLight("#ffc27a", 4.2); sol.position.set(-4, 2.2, -5); const ceu = new T.DirectionalLight("#a9c8ee", 1.5); ceu.position.set(1.5, 5, 6); cena.add(sol, ceu);
  const b3 = new T.Group(), corpo = boia(); corpo.scale.setScalar(.135); b3.add(corpo); cena.add(b3);
  // vara
  const SEG = 72, RAD = 12, gv = new T.BufferGeometry(), pv = new Float32Array((SEG + 1) * (RAD + 1) * 3), nv = new Float32Array(pv.length), cv = new Float32Array(pv.length), idx = [];
  for (let i = 0; i < SEG; i++) for (let j = 0; j < RAD; j++) { const a = i * (RAD + 1) + j, c = a + RAD + 1; idx.push(a, c, a + 1, c, c + 1, a + 1); }
  gv.setAttribute("position", new T.BufferAttribute(pv, 3)); gv.setAttribute("normal", new T.BufferAttribute(nv, 3)); gv.setAttribute("color", new T.BufferAttribute(cv, 3)); gv.setIndex(idx);
  const GU = [.2, .4, .57, .71, .83, .93], perto = (u, l) => GU.some((g) => Math.abs(u - g) < l);
  const carbono = new T.Color("#10141c"), linhaCor = new T.Color("#8e1420"), ouro = new T.Color("#c79a3c");
  const raio = (u) => (.021 * (1 - u) ** 1.15 + .0032) * (perto(u, .017) ? 1.22 : 1);
  for (let i = 0; i <= SEG; i++) { const u = i / SEG, c = perto(u, .013) ? linhaCor : perto(u, .022) ? ouro : carbono; for (let j = 0; j <= RAD; j++) c.toArray(cv, (i * (RAD + 1) + j) * 3); }
  const vara = new T.Mesh(gv, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .3, metalness: .25, clearcoat: 1, clearcoatRoughness: .12, side: T.DoubleSide })); vara.frustumCulled = false; cena.add(vara);
  const aco = new T.MeshStandardMaterial({ color: "#b9bec8", metalness: 1, roughness: .2 }), aneis = [...GU, 1].map((u) => { const R = .008 + (1 - u) * .042, m = new T.Mesh(new T.TorusGeometry(R, R * .13 + .0012, 12, 30), aco); m.userData = { u, R }; cena.add(m); return m; });
  const NL = 60, gl = new T.BufferGeometry(); gl.setAttribute("position", new T.BufferAttribute(new Float32Array((NL + GU.length + 3) * 3), 3));
  const fio = new T.Line(gl, new T.LineBasicMaterial({ color: "#fff1d0", transparent: true, opacity: .62 })); fio.frustumCulled = false; cena.add(fio);

  const V = (x, y, z) => new T.Vector3(x, y, z), P = (nx, ny, d) => V(nx * TAN * asp * d, ALT + (ny - yh) * TAN * d, -d);
  const flex = .12; let base, topo;
  function dobrarVara(t) {
    const m = asp < .9, puxa = b3.position.clone().sub(topo).normalize();
    const tip = topo.clone().addScaledVector(puxa, flex * .75);
    const c1 = base.clone().lerp(topo, .45).add(V(m ? .05 : .12, .16, 0)), c2 = base.clone().lerp(topo, .8).add(V(.02, .12 + flex * .1, 0)).addScaledVector(puxa, flex * .16);
    const cur = new T.CubicBezierCurve3(base, c1, c2, tip), fr = V(0, 0, 0), up = V(0, 1, 0), n = V(0, 0, 0), bi = V(0, 0, 0), p = V(0, 0, 0);
    for (let i = 0; i <= SEG; i++) {
      const u = i / SEG; cur.getPoint(u, p); cur.getTangent(u, fr); bi.crossVectors(fr, up).normalize(); n.crossVectors(bi, fr); const R = raio(u);
      for (let j = 0; j <= RAD; j++) { const a = j / RAD * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), k = (i * (RAD + 1) + j) * 3; for (let q = 0; q < 3; q++) { const e = bi.getComponent(q) * x + n.getComponent(q) * y; nv[k + q] = e; pv[k + q] = p.getComponent(q) + e * R; } }
    }
    gv.attributes.position.needsUpdate = gv.attributes.normal.needsUpdate = true;
    const L = gl.attributes.position; let o = 0; cur.getPoint(0, p); L.setXYZ(o++, p.x, p.y - .06, p.z);
    for (const a of aneis) { const { u, R } = a.userData; cur.getPoint(u, p); cur.getTangent(u, fr); bi.crossVectors(fr, up).normalize(); n.crossVectors(bi, fr); a.position.copy(p).addScaledVector(n, -R - raio(u)); a.quaternion.setFromUnitVectors(V(0, 0, 1), fr); L.setXYZ(o++, a.position.x, a.position.y, a.position.z); }
    const ini = aneis[aneis.length - 1].position, fim = V(0, .235, 0).applyQuaternion(b3.quaternion).add(b3.position), barr = .34;
    for (let i = 0; o < L.count; i++, o++) { const k = i / (NL - 2 + 0), q = Math.min(1, k); L.setXYZ(o, ini.x + (fim.x - ini.x) * q, ini.y + (fim.y - ini.y) * q - Math.sin(q * Math.PI) * barr * (1 - .3 * q), ini.z + (fim.z - ini.z) * q); }
    L.needsUpdate = true;
  }

  // ----- movimento -----
  let prox = 0, id = 0, ant = 0, vis = true, acorda = 0;
  const onda = (x, z, raioO, f) => fila.push([x / LADO + .5, -z / LADO, raioO / LADO, f]);
  // Mede os quadros seguidos: se ficar lento, primeiro baixa a resolução e depois avisa para trocar pela foto
  let quadros = 0, soma = 0, nitidez = 1.75, fim = false;
  function medirRitmo(ms) {
    if (document.hidden || ms > 400 || ms <= 0) return;
    if (++quadros <= 25) return; soma += ms;
    if (quadros < 85) return;
    const media = soma / 60; quadros = soma = 0;
    if (media > 42) { if (nitidez > 1) { nitidez = 1; medir(); } else { fim = true; aoTravar(); } }
  }
  function passo(agora) {
    id = 0; if (fim) return; medirRitmo(agora - ant); const s = agora / 1000; ant = agora;
    if (MOV) {
      if (agora > prox) { onda(b3.position.x, b3.position.z, .12, .1); prox = agora + 1700; }
      b3.position.y = .02 + Math.sin(s * 1.7) * .012; b3.rotation.z = Math.sin(s * 1.1) * .08; b3.rotation.x = b3.rotation.z * .5;
    }
    dobrarVara(s);
    // ondas (duas etapas por quadro)
    for (let i = 0; i < 2; i++) { const g = fila.shift(); g ? mSim.uniforms.g.value.set(...g) : mSim.uniforms.g.value.set(0, 0, 1, 0); mSim.uniforms.h.value = A.texture; quad.material = mSim; r.setRenderTarget(B); r.render(cq, co); [A, B] = [B, A]; }
    // reflexo: a mesma cena espelhada na água
    r.setRenderTarget(RT); r.setClearColor(0, 0); r.clear(); r.clippingPlanes = [new T.Plane(V(0, -1, 0), 0)]; cena.scale.y = -1; r.render(cena, cam); cena.scale.y = 1;
    r.setRenderTarget(null); r.clippingPlanes = []; r.clear();
    const u = mAgua.uniforms; u.h.value = A.texture; u.t.value = MOV ? s % 1000 : 3; quad.material = mAgua; r.render(cq, co);
    r.clippingPlanes = [new T.Plane(V(0, 1, 0), 0)]; r.clearDepth(); r.render(cena, cam); r.clippingPlanes = [];
    if (vis && (MOV || agora < acorda || fila.length)) pedir();
  }
  const pedir = () => { if (!id && vis && !fim) id = requestAnimationFrame(passo); };
  function medir() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; const pr = Math.min(devicePixelRatio, nitidez);
    r.setPixelRatio(pr); r.setSize(w, h, false); RT.setSize(w * pr / 2 | 0, h * pr / 2 | 0); asp = w / h;
    if (asp > PA) { sx = 1; sy = PA / asp; } else { sy = 1; sx = asp / PA; }
    if (asp <= PA) { sx *= .94; sy *= .94; }
    cx = limitar(asp < .9 ? .4 : .5, sx / 2, 1 - sx / 2); cy = limitar(HORIZ + .02, sy / 2, 1 - sy / 2); yh = (HORIZ - cy) / (.5 * sy);
    mAgua.uniforms.asp.value = asp; mAgua.uniforms.yh.value = yh; mAgua.uniforms.cv.value.set(cx, cy, sx, sy);
    const f = 1 / TAN, n = .05, fr = 60; cam.projectionMatrix.set(f / asp, 0, 0, 0, 0, f, -yh, 0, 0, 0, -(fr + n) / (fr - n), -2 * fr * n / (fr - n), 0, 0, -1, 0); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    const m = asp < .9; base = P(m ? 1.25 : 1.12, -1.12, 1.35); topo = P(m ? .5 : .42, yh + (m ? .2 : .42), 3.3);
    { const d = ALT / ((m ? .3 : .52) * TAN); b3.position.set((m ? -.2 : .08) * TAN * asp * d, .02, -d); }
    pedir();
  }
  let ult = 0;
  const mexer = (e) => {
    const q = canvas.getBoundingClientRect(), nx = (e.clientX - q.left) / q.width * 2 - 1, y = yh - (1 - (e.clientY - q.top) / q.height * 2), ag = performance.now();
    if (y < .08 || ag - ult < 34) return; ult = ag; const d = ALT / (y * TAN); if (d < LADO) { onda(nx * TAN * asp * d, -d, .1 + d * .012, e.type === "pointerdown" ? .5 : .13); acorda = ag + 3500; pedir(); }
  };
  for (const ev of ["pointermove", "pointerdown"]) canvas.parentElement.addEventListener(ev, mexer);
  new ResizeObserver(medir).observe(canvas);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; pedir(); }).observe(canvas);
}
