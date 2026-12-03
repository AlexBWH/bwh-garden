// The Garden — Brands with Humanity homepage experience.
// Embed: <div id="bwhg" data-base="https://cdn.jsdelivr.net/gh/USER/bwh-garden@REF/"></div>
//        <script type="module" src="https://cdn.jsdelivr.net/gh/USER/bwh-garden@REF/garden.js"></script>
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const root = document.getElementById('bwhg');
if (root && !root.dataset.ready) {
root.dataset.ready = '1';
const BASE = root.dataset.base || new URL('./', import.meta.url).href;
const A = f => BASE + f;

// ---------------------------------------------------------------- markup + scoped styles
if (!document.querySelector('link[data-bwhg-font]')) {
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.bwhgFont = '1';
  l.href = 'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;600&display=swap'; document.head.appendChild(l);
}
const css = `
#bwhg{position:relative;height:1500vh;background:#5a0a96;color:#fff;font-family:'Schibsted Grotesk',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
#bwhg *{box-sizing:border-box}
#bwhg .s{position:sticky;top:0;height:100vh;width:100%;overflow:hidden}
#bwhg canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block}
#bwhg .ui{position:absolute;inset:0;pointer-events:none}
#bwhg .fade{transition:opacity .5s;opacity:0}
#bwhg .walk{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.8);transition:opacity .6s}
#bwhg .walk i{display:block;width:1px;height:38px;background:linear-gradient(180deg,#f8539a,rgba(248,83,154,0))}
#bwhg .band{position:absolute;left:48px;right:48px;top:var(--bwhg-top,112px);text-align:center;font:400 11px/1.6 'Schibsted Grotesk',sans-serif;letter-spacing:.26em;text-transform:uppercase;color:#fff;margin:0}
#bwhg .band span{display:block;color:rgba(255,255,255,.6);min-height:1.6em}
#bwhg .detail{position:absolute;left:48px;width:min(34vw,420px);display:flex;flex-direction:column;justify-content:space-between;gap:24px}
#bwhg .meta{font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:#45e0cf;margin:0}
#bwhg .top{display:flex;flex-direction:column;gap:22px}
#bwhg .hook{margin:0;padding:0;font:600 clamp(28px,2.8vw,40px)/1.1 'Schibsted Grotesk',sans-serif;letter-spacing:-.01em;color:#fff;min-height:2.1em;text-transform:none}
#bwhg .hook .c{display:inline-block;width:2px;height:.85em;background:#f8539a;vertical-align:-.08em;margin-left:3px;animation:bwhg-bl .8s steps(1) infinite}
@keyframes bwhg-bl{50%{opacity:0}}
#bwhg .lines{display:flex;flex-direction:column;gap:8px}
#bwhg .lines p{margin:0;padding:0;font:400 17px/1.5 'Schibsted Grotesk',sans-serif;color:rgba(255,255,255,.8);max-width:34ch;opacity:0;transform:translateY(10px);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1)}
#bwhg .lines p.in{opacity:1;transform:none}
#bwhg .actions{display:flex;gap:28px;align-items:center}
#bwhg .actions a,#bwhg .actions button{pointer-events:auto;background:none;border:0;padding:0;margin:0;color:#fff;font:600 12px/1 'Schibsted Grotesk',sans-serif;letter-spacing:.24em;text-transform:uppercase;text-decoration:none;cursor:pointer;outline:none;box-shadow:none;border-radius:0}
#bwhg .actions a:focus-visible,#bwhg .actions button:focus-visible{box-shadow:0 2px 0 #f8539a}
#bwhg .actions button{color:rgba(255,255,255,.55)}
#bwhg a.win{position:absolute;display:none;pointer-events:auto;cursor:pointer;border-radius:16px;outline:none}
@media (max-width:760px){#bwhg .detail{left:24px;right:24px;width:auto;top:auto!important;bottom:32px;height:auto!important}#bwhg .band{left:24px;right:24px}}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
root.innerHTML = `<div class="s">
 <canvas class="gl"></canvas>
 <div class="ui">
  <div class="walk"><span>walk</span><i></i></div>
  <p class="band fade">Brands need oxygen. Here are a few we helped breathe.<span class="hov"></span></p>
  <div class="detail fade">
   <div class="top"><p class="meta"></p><h2 class="hook"></h2><div class="lines"></div></div>
   <div class="actions"><a class="go" href="#" target="_blank" rel="noopener">Visit website →</a><button class="back" type="button">← Back</button></div>
  </div>
  <a class="win" href="#" target="_blank" rel="noopener" aria-label="Open the live site"></a>
 </div>
</div>`;
const $ = s => root.querySelector(s);
const stageEl = $('.s'), canvas = $('canvas.gl');

// sticky only works if no ancestor is a scroll container: soften any that are
for (let n = root.parentElement; n && n !== document.body; n = n.parentElement) {
  const cs = getComputedStyle(n);
  if (/(hidden|auto|scroll)/.test(cs.overflow + cs.overflowX + cs.overflowY)) n.style.overflow = 'clip';
}
// full-bleed regardless of the column the block sits in
function bleed() {
  root.style.marginLeft = '0px';
  const r = root.parentElement.getBoundingClientRect();
  root.style.width = document.documentElement.clientWidth + 'px';
  root.style.marginLeft = (-r.left) + 'px';
}

// ---------------------------------------------------------------- renderer / scene
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
const scene = new THREE.Scene();
const PURPLE = new THREE.Color('#5a0a96'), HAZE = new THREE.Color('#8a3ad8');
scene.background = PURPLE.clone(); scene.fog = new THREE.Fog(HAZE.clone(), 10, 90);
const camera = new THREE.PerspectiveCamera(55, 1, .1, 400);
const loader = new THREE.TextureLoader(); loader.setCrossOrigin('anonymous');
const tex = p => { const t = loader.load(A(p)); t.colorSpace = THREE.SRGBColorSpace; return t; };
const U = { uMouse: { value: new THREE.Vector2(.5, .5) }, uMouseLag: { value: new THREE.Vector2(.5, .5) }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 } };

const VERT = `varying vec2 vUv;varying float vFogDepth;uniform float uTime,uSway;
void main(){vUv=uv;vec3 p=position;p.x+=sin(uTime*.6+p.y*.8)*uSway*uv.y;p.y+=cos(uTime*.4+p.x*.6)*uSway*.4*uv.y;
vec4 mv=modelViewMatrix*vec4(p,1.);vFogDepth=-mv.z;gl_Position=projectionMatrix*mv;}`;
const FRAG = `precision highp float;varying vec2 vUv;varying float vFogDepth;
uniform sampler2D uMap;uniform float uOpacity,uShape,uSoft,uTime,uRim,uFogMul,uWarp,uDecode;
uniform vec2 uMouse,uMouseLag,uRes;uniform vec3 fogColor,uRimColor;uniform float fogNear,fogFar;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float rrect(vec2 c,vec2 b,float r){vec2 q=abs(c)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec2 uv=vUv;
 vec2 sc=gl_FragCoord.xy/uRes;vec2 asp=vec2(uRes.x/uRes.y,1.);
 vec2 d1=(sc-uMouse)*asp;vec2 d2=(sc-uMouseLag)*asp;
 float r1=exp(-dot(d1,d1)*120.),r2=exp(-dot(d2,d2)*60.);
 uv-=(d1*r1*.9+d2*r2*.5)*uWarp*.08;
 vec3 col=texture2D(uMap,uv).rgb;
 if(uDecode>.5)col=pow(col,vec3(2.2));
 float alpha;float rim=0.;
 if(uShape<.5){float e=noise(vUv*9.+3.)*.08;vec2 cc=vUv-.5;float rx=smoothstep(0.,uSoft,.5-abs(cc.x)-e),ry=smoothstep(0.,uSoft,.5-abs(cc.y)-e);alpha=rx*ry;}
 else {float dd=rrect(vUv-.5,vec2(.5),.07);alpha=1.-smoothstep(-.004,.004,dd);rim=(1.-smoothstep(0.,.006,abs(dd+.006)))*uRim;}
 col=mix(col,uRimColor,rim);alpha*=uOpacity;
 float f=smoothstep(fogNear,fogFar,vFogDepth)*uFogMul;col=mix(col,fogColor,f);
 alpha*=1.-smoothstep(fogFar*.6,fogFar,vFogDepth)*uFogMul;
 if(alpha<.01)discard;gl_FragColor=vec4(col,alpha);
 #include <colorspace_fragment>
}`;
function mat(map, o = {}) {
  return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, fog: true,
    uniforms: Object.assign({ uMap: { value: map }, uOpacity: { value: 1 }, uShape: { value: o.shape || 0 }, uSoft: { value: o.soft ?? .18 }, uSway: { value: o.sway ?? .08 },
      uRim: { value: o.rim || 0 }, uFogMul: { value: o.fogMul ?? 1 }, uWarp: { value: o.warp ?? 1 }, uDecode: { value: o.decode || 0 }, uRimColor: { value: new THREE.Color('#f8539a') },
      fogColor: { value: new THREE.Color() }, fogNear: { value: scene.fog.near }, fogFar: { value: scene.fog.far } }, U) });
}
const layers = [];
function paper(map, w, h, x, y, z, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 24, 24), mat(map, o)); m.position.set(x, y, z); m.userData.w = w; if (o.rot) m.rotation.z = o.rot; scene.add(m); layers.push(m); return m; }

// ---------------------------------------------------------------- the walk
const T = { forest: tex('forest.jpg'), eyes: tex('eyesforest.jpg'), mush: tex('mushrooms.jpg'), butt: tex('butterflies.jpg'), frogs: tex('frogs.jpg') };
const Z_CLEARING = -130;
paper(T.forest, 76, 43, 0, 3, -60, { soft: .35, sway: .03 });
paper(T.eyes, 20, 15, -16, 0, -28, { soft: .3, sway: .1, rot: -.06 });
paper(T.eyes, 20, 15, 17, 1, -44, { soft: .3, sway: .1, rot: .06 });
paper(T.butt, 30, 22.5, 7, 1, -78, { soft: .3, sway: .05 });
paper(T.mush, 26, 19.5, -18, -1, -100, { soft: .32, sway: .06 });
paper(T.frogs, 16, 12, 19, 2, -108, { soft: .3, sway: .05 });
paper(T.eyes, 22, 16.5, -19, 1, -116, { soft: .3, sway: .1, rot: -.05 });
paper(T.eyes, 22, 16.5, 20, 0, -124, { soft: .3, sway: .1, rot: .05 });

{ const N = 360, pos = new Float32Array(N * 3), ph = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - .5) * 44; pos[i * 3 + 1] = (Math.random() - .5) * 16; pos[i * 3 + 2] = Math.random() * (Z_CLEARING - 40) - 5; ph[i] = Math.random() * 6.28; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
  scene.add(new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: U.uTime },
    vertexShader: `attribute float ph;uniform float uTime;varying float vA;void main(){vec3 p=position;p.x+=sin(uTime*.5+ph)*.6;p.y+=cos(uTime*.4+ph*1.3)*.4;vec4 mv=modelViewMatrix*vec4(p,1.);vA=(.3+.7*pow(.5+.5*sin(uTime*1.7+ph*3.),3.))*smoothstep(2.,9.,-mv.z);gl_PointSize=clamp(110./-mv.z,0.,16.);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.8,.95,smoothstep(.5,0.,d)*vA);}` }))); }

function word(lines, z, o = {}) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const g = c.getContext('2d'); const size = o.size || 140;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const draw = () => { g.clearRect(0, 0, 2048, 1024); g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(40,0,70,.5)'; g.shadowBlur = 30;
    const sub = o.sub || .74; const isSub = l => l.startsWith('*') || l.startsWith('-'); const hs = lines.map(l => size * (isSub(l) ? sub : 1) * 1.12); const total = hs.reduce((a, b) => a + b, 0); let y = 512 - total / 2;
    lines.forEach((l, i) => { const fs = size * (isSub(l) ? sub : 1); g.font = `${isSub(l) ? 400 : 600} ${fs}px "Schibsted Grotesk",system-ui,sans-serif`; g.fillStyle = l.startsWith('*') ? (o.accent || '#f8539a') : '#fff'; g.fillText(l.replace(/^[*-]/, ''), 1024, y + hs[i] / 2); y += hs[i]; });
    t.needsUpdate = true; };
  draw(); document.fonts.ready.then(draw); setTimeout(draw, 1500);
  const w = o.w || 22; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false }));
  m.position.set(o.x || 0, o.y || 0, z); m.userData.base = o.y || 0; scene.add(m); return m;
}
const words = [
  word(["Great branding isn't about", "becoming something new.", "*It's about becoming more you."], -24, { size: 104, sub: 1, w: 20 }),
  word(["This isn't branding as usual.", "-It's a return to what's true.", "-To what you really believe in.", "-To what brings you fully alive."], -40, { size: 100, w: 22 }),
  word(["Many brands forget what really matters.", "-They chase growth, speed, attention.", "-And never stop to ask: what's this really for?", "*But things are shifting. The world is listening for meaning."], -66, { size: 84, w: 26 }),
  word(["More and more of us are asking deeper questions,", "-not just about what we do, but why we do it.", "*What are we really here to do?", "*Does our work still feel like us?", "*What future is it making possible?"], -92, { size: 76, sub: .9, w: 27 }),
];

// ---------------------------------------------------------------- the clearing: the work
const CLIENTS = [
  { id: 'thoughtbox', name: 'ThoughtBox Education', year: '2024 — ongoing', url: 'https://thoughtboxeducation.com/', tint: '#07191c',
    lines: ["School was built for a world that's gone.", "ThoughtBox is growing a new way to learn.", "Learning to live well. With ourselves. Each other. The earth.", "We helped them find the words. Then the look. Then the home.", "A community that stays."], reel: 'tour-thoughtbox.mp4' },
  { id: 'gen7', name: 'Generation 7', year: '2025', url: 'https://www.generation7.co.uk/', tint: '#0c0a0a',
    lines: ["Heat is the thing nobody thinks about.", "Generation 7 thinks about nothing else.", "We found their why: so people live well.", "Then we gave it a voice.", "Now heat has a purpose."] },
  { id: 'aoc', name: 'The Art of Connection', year: '2025', url: 'https://www.artofconnection.co.uk/', tint: '#0a2a22',
    lines: ["Most leadership is control.", "This is presence.", "Within us. Between us. Around us.", "We built a place you enter, not read.", "Best with the sound on."] },
  { id: 'cullinan', name: 'Cullinan Studio', year: '2024', url: 'https://www.cullinanstudio.com/', tint: '#122c28',
    lines: ["Sixty years of buildings. Twenty owners. One idea.", "Architecture is a social act.", "They'd been living it since 1965.", "We helped them say it. Out loud. On every page."] },
  { id: 'greenscies', name: 'Green SCIES', year: '2024', url: 'https://greenscies.com/', tint: '#141a3a',
    lines: ["Nobody decarbonises a city alone.", "Green SCIES is the alliance that does it together.", "Many logos. We gave them one voice.", "One world. One front door."] },
];
function video(src, loop = true) {
  const v = document.createElement('video'); v.crossOrigin = 'anonymous'; v.muted = true; v.loop = loop; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
  v.src = A(src); const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; return { v, t };
}
const vids = {}, reels = {};
CLIENTS.forEach(c => { vids[c.id] = video('hero-' + c.id + '.mp4'); if (c.reel) reels[c.id] = video(c.reel); });
const RING_C = new THREE.Vector3(0, .25, Z_CLEARING - 26), R = 8.6;
const panels = CLIENTS.map((c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), mat(vids[c.id].t, { shape: 2, sway: 0, rim: 1, fogMul: 0, warp: 0, decode: 1 }));
  m.userData = { client: c, i, open: 0 }; scene.add(m); return m; });
let ringRot = 0, openIdx = -1; const brandTint = new THREE.Color();

// ---------------------------------------------------------------- UI
const bandEl = $('.band'), detailEl = $('.detail'), walkEl = $('.walk'), hoverEl = $('.hov'), winEl = $('a.win'), linesEl = $('.lines'), hookEl = $('.hook');
const show = (el, on) => { el.style.opacity = on ? 1 : 0; el.style.pointerEvents = on ? 'auto' : 'none'; };
let typeToken = 0;
function typeHook(text, rest) {
  const my = ++typeToken; hookEl.textContent = ''; linesEl.innerHTML = ''; rest.forEach(l => { const p = document.createElement('p'); p.textContent = l; linesEl.appendChild(p); });
  const cur = document.createElement('span'); cur.className = 'c'; let i = 0;
  function step() { if (my !== typeToken) return; hookEl.textContent = text.slice(0, i + 1); hookEl.appendChild(cur); i++;
    if (i < text.length) setTimeout(step, text[i - 1] === '.' ? 140 : 26);
    else setTimeout(() => { if (my !== typeToken) return; cur.remove(); [...linesEl.children].forEach((p, k) => setTimeout(() => p.classList.add('in'), k * 110)); }, 200); }
  setTimeout(step, 350);
}
let tourT = 0, tourTarget = 0, lastWheel = 0;
function openPanel(i) {
  openIdx = i; const c = CLIENTS[i]; $('.meta').textContent = c.name + ' · ' + c.year; typeHook(c.lines[0], c.lines.slice(1));
  $('.go').href = c.url; winEl.href = c.url; brandTint.set(c.tint);
  const r = reels[c.id]; if (r) { panels[i].material.uniforms.uMap.value = r.t; r.v.currentTime = 0; tourT = tourTarget = 0; r.v.play().catch(() => {}); }
  show(detailEl, true); hoverEl.textContent = '';
}
function closePanel() {
  if (openIdx >= 0) { const c = CLIENTS[openIdx]; panels[openIdx].material.uniforms.uMap.value = vids[c.id].t; const r = reels[c.id]; if (r) r.v.pause(); }
  openIdx = -1; typeToken++; show(detailEl, false); winEl.style.display = 'none';
}
$('.back').onclick = closePanel;
winEl.addEventListener('wheel', e => { if (openIdx < 0) return; const r = reels[CLIENTS[openIdx].id]; if (!r) return; e.preventDefault(); const d = r.v.duration || 21; tourTarget = Math.min(Math.max(0, tourTarget + e.deltaY * 0.012), d - .05); lastWheel = performance.now(); }, { passive: false });
let tY = 0; winEl.addEventListener('touchstart', e => { tY = e.touches[0].clientY; }, { passive: true });
winEl.addEventListener('touchmove', e => { if (openIdx < 0) return; const r = reels[CLIENTS[openIdx].id]; if (!r) return; e.preventDefault(); const dy = tY - e.touches[0].clientY; tY = e.touches[0].clientY; const d = r.v.duration || 21; tourTarget = Math.min(Math.max(0, tourTarget + dy * 0.03), d - .05); lastWheel = performance.now(); }, { passive: false });

let W = 1, H = 1;
const corner = new THREE.Vector3();
function placeWin(p) {
  const pts = [[-4, 2.5], [4, 2.5], [4, -2.5], [-4, -2.5]].map(([x, y]) => { corner.set(x, y, 0).applyMatrix4(p.matrixWorld).project(camera); return [(corner.x + 1) / 2 * W, (1 - corner.y) / 2 * H]; });
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]); const l = Math.min(...xs), t = Math.min(...ys), w = Math.max(...xs) - l, h = Math.max(...ys) - t;
  winEl.style.display = 'block'; winEl.style.left = l + 'px'; winEl.style.top = t + 'px'; winEl.style.width = w + 'px'; winEl.style.height = h + 'px';
  if (W > 760) { detailEl.style.top = t + 'px'; detailEl.style.height = h + 'px'; }
}
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let inClearing = false, wasClearing = false;
function local(e) { const r = stageEl.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
function pick(e) { const [x, y] = local(e); ndc.set(x / W * 2 - 1, -(y / H) * 2 + 1); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(panels, false)[0]; return h ? h.object.userData.i : -1; }
stageEl.addEventListener('click', e => { if (!inClearing || e.target.closest('a,button')) return; const i = pick(e); if (i >= 0) { if (openIdx === i) closePanel(); else openPanel(i); } });
stageEl.addEventListener('pointermove', e => { const [x, y] = local(e); U.uMouse.value.set(x / W, 1 - y / H);
  if (!inClearing || openIdx >= 0) { hoverEl.textContent = ''; stageEl.style.cursor = ''; return; }
  const i = pick(e); stageEl.style.cursor = i >= 0 ? 'pointer' : ''; hoverEl.textContent = i >= 0 ? CLIENTS[i].name : ''; }, { passive: true });

// ---------------------------------------------------------------- scroll = walking; in the clearing, turning
let target = 0, progress = 0, visible = true;
function measure() { const r = root.getBoundingClientRect(); const span = r.height - innerHeight; target = Math.min(1, Math.max(0, -r.top / Math.max(1, span))); visible = r.bottom > 0 && r.top < innerHeight; }
addEventListener('scroll', measure, { passive: true });
function resize() { bleed(); W = stageEl.clientWidth; H = stageEl.clientHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); U.uRes.value.set(W * renderer.getPixelRatio(), H * renderer.getPixelRatio()); measure(); }
addEventListener('resize', resize); resize(); setTimeout(resize, 400); setTimeout(resize, 1500);
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const P1 = .55;
let tintS = 0; const clock = new THREE.Clock(); const tmpV = new THREE.Vector3();
function frame() {
  requestAnimationFrame(frame);
  if (!visible) return;
  const t = clock.getElapsedTime(); U.uTime.value = t; progress += (target - progress) * .06;
  U.uMouseLag.value.lerp(U.uMouse.value, .06);
  const z = progress < P1 ? lerp(0, Z_CLEARING, progress / P1) : Z_CLEARING;
  inClearing = progress > P1 - .03;
  const scrollRot = progress < P1 ? 0 : -(progress - P1) / (1 - P1) * Math.PI * 2 * 1.2;
  ringRot += (scrollRot - ringRot) * .08;
  const wob = progress < P1 ? 1 : 0;
  camera.position.set(Math.sin(progress * 9) * 1.1 * wob, Math.sin(progress * 5) * .4 * wob, z); camera.lookAt(camera.position.x * .5, camera.position.y * .5, z - 20);
  const stage = sm(P1 - .06, P1, progress);
  for (const l of layers) { const d = l.position.z - z; const f = Math.max(5, l.userData.w * .42); l.material.uniforms.uOpacity.value = (1 - sm(-f, -f * .45, d)) * (1 - stage); }
  words.forEach((w, i) => { const d = w.position.z - z; w.position.y = w.userData.base + Math.sin(t * .5 + i) * .15; w.material.opacity = sm(-31, -24, d) * (1 - sm(-13.5, -9, d)); });
  const clear = sm(P1 - .08, P1, progress);
  panels.forEach((p, i) => { const c = p.userData.client; const a = ringRot + i * Math.PI * 2 / 5;
    const px = RING_C.x + Math.sin(a) * R, pz = RING_C.z + Math.cos(a) * R, py = RING_C.y + Math.sin(t * .6 + i) * .25; const front = (Math.cos(a) + 1) / 2;
    p.userData.open += ((openIdx === i ? 1 : 0) - p.userData.open) * .09; const o = p.userData.open;
    tmpV.set(W > 760 ? 2.6 : 0, W > 760 ? 0 : 1.6, -10.9).applyQuaternion(camera.quaternion).add(camera.position);
    p.position.set(lerp(px, tmpV.x, o), lerp(py, tmpV.y, o), lerp(pz, tmpV.z, o)); p.scale.setScalar(lerp(.95 + .5 * front, 1.3, o)); p.lookAt(camera.position); p.quaternion.slerp(camera.quaternion, o);
    const others = openIdx >= 0 && openIdx !== i ? 0 : 1;
    p.material.uniforms.uOpacity.value = clear * lerp(others, 1, o); p.material.uniforms.uRim.value = lerp(.5 + .3 * front, .35, o);
    if (openIdx === i) { const r = reels[c.id]; if (r && r.v.duration) { const scrubbing = performance.now() - lastWheel < 1400;
        if (scrubbing) { if (!r.v.paused) r.v.pause(); tourT += (tourTarget - tourT) * .18; if (Math.abs(r.v.currentTime - tourT) > .04) r.v.currentTime = tourT; }
        else { if (r.v.paused) r.v.play().catch(() => {}); tourT = tourTarget = r.v.currentTime; } }
      p.updateMatrixWorld(); if (o > .95) placeWin(p); } });
  if (inClearing !== wasClearing) { wasClearing = inClearing; Object.values(vids).forEach(x => { if (inClearing) x.v.play().catch(() => {}); else x.v.pause(); }); }
  show(bandEl, inClearing && openIdx < 0); if (!inClearing && openIdx >= 0) closePanel(); if (!inClearing || openIdx >= 0) hoverEl.textContent = '';
  tintS += ((openIdx >= 0 ? 1 : 0) - tintS) * .08; scene.background.copy(PURPLE).lerp(brandTint, tintS * .9); scene.fog.color.copy(HAZE).lerp(scene.background, tintS * .9);
  stageEl.style.background = '#' + scene.background.getHexString();
  walkEl.style.opacity = progress < .02 ? 1 : 0;
  renderer.render(scene, camera);
}
frame();
}
