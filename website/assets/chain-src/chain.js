/* El Mat7oon 3D chain: a glossy amber chain that slides down the free side of the page as you scroll.
   Drop-in: <script src="/assets/elmat7oon-chain.js" defer></script> on any page. Three.js is bundled in.
   Tints change per section (amber, violet, pink, mint from the brand palette).
   Mark sections with data-chain="amber|nila|hib|mint|paprika" to choose a tint, otherwise they cycle.
   ?chain=off turns it off, ?chain=on forces it on weak devices. */
import {
  ACESFilmicToneMapping, AmbientLight, CatmullRomCurve3, Color, DirectionalLight, DynamicDrawUsage, InstancedMesh,
  MathUtils, Matrix4, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, Scene, SRGBColorSpace, TorusGeometry, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const TINTS = {
  amber: ['#FFD58A', '#FFB52E'],
  nila: ['#D4CFFF', '#9388FF'],
  hib: ['#FFC2D3', '#FF5C8A'],
  paprika: ['#FFC0A8', '#FF6B3D'],
  mint: ['#B8F5E2', '#4FDDB4'],
};
const CYCLE = ['amber', 'nila', 'amber', 'hib', 'amber', 'mint'];
const PATH = [
  [-2, 14, -2], [5, 9, 0], [7, 3, -3], [2, -2, 1], [-6, -7, -1], [-7, -13, -4], [-1, -18, 0], [6, -24, -2],
  [7, -30, 1], [1, -35, -3], [-6, -41, 0], [-5, -47, -2], [1, -52, 1], [6, -58, -1], [3, -64, -3],
];
const TOP = 14, BOTTOM = -64, PITCH = 1.32, SAMPLES = 1200, FOV = 40;

function start() {
  const force = new URLSearchParams(location.search).get('chain');
  if (force === 'off') return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const weak = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2;
  if (weak && force !== 'on') return;

  const box = document.createElement('div');
  box.className = 'm7-chain';
  box.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  box.append(canvas);
  const css = document.createElement('style');
  // The chain sits behind the page content: text and cards stay on top, coloured bands slide over it.
  css.textContent = '.m7-chain{position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity 1s}main,footer{position:relative;z-index:1}'
    + '.m7-chain.on{opacity:var(--m7-chain-o,1)}.m7-chain canvas{width:100%;height:100%;display:block}'
    + '@media (max-width:899px){.m7-chain{--m7-chain-o:.45}}';
  document.head.append(css);
  document.body.prepend(box);

  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: force !== 'on' });
  } catch { box.remove(); return; }
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 200);
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const tints = Object.fromEntries(Object.entries(TINTS).map(([k, [l, m]]) => [k, { light: new Color(l), metal: new Color(m) }]));
  const key = new DirectionalLight(tints.amber.light, 3); key.position.set(6, 8, 10);
  const rim = new DirectionalLight(tints.amber.light, 2); rim.position.set(-8, -4, -6);
  scene.add(key, rim, new AmbientLight(0xffffff, 0.15));

  const small = innerWidth < 900;
  const geometry = new TorusGeometry(0.5, 0.12, small ? 12 : 20, small ? 32 : 48);
  geometry.scale(1, 1.6, 1);
  const material = new MeshStandardMaterial({ color: tints.amber.metal.clone(), metalness: 1, roughness: 0.22, envMapIntensity: 1.25 });
  let mesh, curve, frames;
  const rtl = (document.documentElement.dir || getComputedStyle(document.documentElement).direction) === 'rtl';

  // Fit the path into the outer column (left in Arabic, right in English).
  function build() {
    const w = innerWidth, h = innerHeight, desktop = w >= 900;
    renderer.setPixelRatio(Math.min(devicePixelRatio, desktop ? 2 : 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = desktop ? 22 : 34;
    camera.updateProjectionMatrix();
    const halfW = Math.tan(MathUtils.degToRad(FOV / 2)) * camera.position.z * camera.aspect;
    const [from, to] = desktop ? [-1.02, -0.62] : [-1.06, -0.55];
    const pts = PATH.map(([x, y, z]) => {
      const depth = (camera.position.z - z) / camera.position.z;
      const margin = 1 / (halfW * depth);
      const u = MathUtils.mapLinear(x, -7.4, 7.4, from + margin, to - margin);
      return new Vector3(u * halfW * depth * (rtl ? 1 : -1), y, z);
    });
    curve = new CatmullRomCurve3(pts, false, 'centripetal');
    curve.arcLengthDivisions = 600;
    frames = curve.computeFrenetFrames(SAMPLES, false);
    const count = Math.floor(curve.getLength() / PITCH);
    if (mesh) { scene.remove(mesh); mesh.dispose(); }
    mesh = new InstancedMesh(geometry, material, count);
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  const m = new Matrix4(), pos = new Vector3(), xa = new Vector3(), za = new Vector3();
  function layout(offset) {
    const n = mesh.count;
    for (let i = 0; i < n; i++) {
      const t = (((i / n + offset) % 1) + 1) % 1;
      curve.getPointAt(t, pos);
      const k = Math.round(t * SAMPLES);
      // Keep the basis right-handed: a mirrored link shows its inside faces and loses its colour.
      if (i % 2 === 0) { xa.copy(frames.normals[k]); za.copy(frames.binormals[k]).negate(); }
      else { xa.copy(frames.binormals[k]); za.copy(frames.normals[k]); }
      mesh.setMatrixAt(i, m.makeBasis(xa, frames.tangents[k], za).setPosition(pos));
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  // Which tint: the section in the middle of the screen, blending into the next one near its end.
  const sections = [...document.querySelectorAll('[data-chain]')];
  if (!sections.length) sections.push(...document.querySelectorAll('main > section'));
  const names = sections.map((s, i) => (TINTS[s.dataset.chain] ? s.dataset.chain : CYCLE[i % CYCLE.length]));
  let progress = 0, from = 'amber', to = 'amber', mix = 0;
  function place() {
    const max = document.documentElement.scrollHeight - innerHeight, mid = innerHeight / 2;
    progress = max > 0 ? scrollY / max : 0;
    const i = sections.findIndex((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
    if (i >= 0) {
      const r = sections[i].getBoundingClientRect();
      const x = Math.min(1, Math.max(0, ((mid - r.top) / r.height - 0.6) / 0.4));
      from = names[i]; to = names[i + 1] ?? names[i]; mix = x * x * (3 - 2 * x);
    }
  }
  const light = new Color(), metal = new Color();
  function tint(k) {
    light.copy(tints[from].light).lerp(tints[to].light, mix); metal.copy(tints[from].metal).lerp(tints[to].metal, mix);
    key.color.lerp(light, k); rim.color.lerp(light, k); material.color.lerp(metal, k);
  }

  let smooth, elapsed = 0, last = 0, raf = 0;
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now; elapsed += dt;
    smooth += (progress - smooth) * Math.min(1, dt * 6);
    layout(smooth * 0.35 + (still ? 0 : elapsed * 0.004));
    camera.position.y = MathUtils.lerp(TOP - 8, BOTTOM + 10, smooth);
    camera.lookAt(0, camera.position.y - 1, 0);
    tint(0.08);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  const play = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const pause = () => { cancelAnimationFrame(raf); raf = 0; };

  build(); place(); smooth = progress; tint(1);
  addEventListener('scroll', place, { passive: true });
  let w0 = innerWidth, h0 = innerHeight;
  addEventListener('resize', () => {
    if (innerWidth === w0 && Math.abs(innerHeight - h0) < 140) return; // phone address bar
    w0 = innerWidth; h0 = innerHeight; build(); place();
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));
  play();
  requestAnimationFrame(() => box.classList.add('on'));
  window.M7Chain = { pause, play };
}

const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 400));
if (document.readyState === 'complete') idle(); else addEventListener('load', idle);
