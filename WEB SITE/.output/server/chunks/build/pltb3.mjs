import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { createSignal, Show, For, createMemo } from 'solid-js';
import { P as P$1 } from './PageHeader-D4REBsYq.mjs';
import { f as Ie$1, P, g as et, m, S } from '../_/nitro.mjs';
import { q as qt, K as Kt, X as Xt, Y as Yt, G as Gt, Q as Qt, J as Jt } from './live-source-O3WwJ6ni.mjs';
import { f } from './content.layout-CFGC4ZWq.mjs';
import 'node:http';
import 'node:https';
import 'vinxi/lib/invariant';
import 'vinxi/lib/path';
import 'node:url';
import 'node:fs';
import 'node:async_hooks';
import 'seroval';
import 'seroval-plugins/web';
import 'solid-js/web/storage';
import 'solid-js/store';
import 'socket.io-client';
import 'node:path';

const ue = { position: [4.3, 3.7, 6.4], target: [0, 1.65, 0], fit: true }, de = { position: [-4.8, 3.5, 5.4], target: [0, 1.65, 0], fit: true }, ce = { position: [5.5, 3.3, 4.1], target: [0, 1.65, 0], fit: true }, pe = [{ page: 1, label: "Tampak luar dan perspektif alat" }, { page: 2, label: "Potongan saluran dan ruang uji" }, { page: 3, label: "Susunan turbin, meja, dan kabinet" }], g = 2.68, Q = 2.06, ge = 1.62, me = 0.18, be = 0.276, fe = 0.313, ke = 18, he = 9, la = 44, $a = -2.06, ye = 2.1, ua = ye - $a, N = [[-1.8, 0.62], [-1.55, 0.62], [-1.38, 0.57], [-1.1, 0.465], [-0.8, 0.37], [-0.12, 0.37], [0.6, 0.37], [0.88, 0.349], [1.16, 0.327], [1.44, 0.305], [1.79, 0.305]], ya = (r, p, d) => {
  const f = Number(r);
  return Number.isFinite(f) ? Math.min(d, Math.max(p, f)) : p;
}, _a = (r) => r === true || typeof r != "boolean" && Number.isFinite(Number(r)) && Number(r) > 0, La = (r) => {
  const p = ya(r, 0, 1);
  return p * p * (3 - 2 * p);
}, ha = (r) => {
  if (r <= N[0][0]) return N[0][1];
  for (let p = 1; p < N.length; p++) {
    const [d, f] = N[p], [L, k] = N[p - 1];
    if (r <= d) return k + (f - k) * (r - L) / (d - L);
  }
  return N.at(-1)[1];
};
function we(r, { reducedMotion: p = false } = {}) {
  const d = new r.Group();
  d.name = "PLTB \u2014 satu terowongan angin lengkap";
  const f = /* @__PURE__ */ new Map(), L = [], k = {}, A = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), W = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new Set(), aa = new r.Vector3(0, 1, 0), w = (a, e = 0.15, t = 0.5, o = {}) => {
    const s = new r.MeshStandardMaterial({ color: a, metalness: e, roughness: t, ...o });
    return _.add(s), s;
  }, n = { steel: w("#aebdc6", 0.72, 0.3), polished: w("#dce4e8", 0.75, 0.23), dark: w("#263a47", 0.3, 0.45), rubber: w("#25303a", 0, 0.86), wood: w("#c4ac7e", 0.02, 0.78), woodEdge: w("#dbc69d", 0.03, 0.65), white: w("#ecf0f1", 0.2, 0.45), blue: w("#1b37b5", 0.3, 0.38), yellow: w("#e8e526", 0.08, 0.48), cyan: w("#02b8e0", 0.3, 0.34), flange: w("#159ed1", 0.38, 0.32), blade: w("#d8e3e7", 0.5, 0.32), red: w("#d84337"), amber: w("#edc93b"), green: w("#35ad62"), screen: w("#142d3e", 0.08, 0.32, { emissive: "#1fbaad", emissiveIntensity: 0 }), glass: w("#b9e0ec", 0.02, 0.14, { transparent: true, opacity: 0.13, side: r.DoubleSide, depthWrite: false }), shell: w("#02b8e0", 0.3, 0.34, { side: r.DoubleSide }) }, U = new Uint8Array(128 * 64 * 4);
  for (let a = 0; a < 64; a++) for (let e = 0; e < 128; e++) {
    const t = (a * 128 + e) * 4, o = Math.round(8 * Math.sin(a * 2.1 + 0.35 * Math.sin(e * 0.06)) + 3 * Math.sin(e * 0.17 + a * 8.7));
    U.set([237 + o, 225 + o, 199 + o, 255], t);
  }
  const M = new r.DataTexture(U, 128, 64);
  M.colorSpace = r.SRGBColorSpace, M.wrapS = M.wrapT = r.RepeatWrapping, M.needsUpdate = true, W.add(M), n.wood.map = M;
  const D = (a, e = d, t = [0, 0, 0]) => {
    const o = new r.Group();
    return o.name = a, o.position.set(...t), e.add(o), k[a] = o, o;
  }, Ma = (a, e, t, o, s = false) => (a.userData = { partName: t, detail: o, noBounds: s }, a.castShadow = !a.material.transparent, a.receiveShadow = !a.material.transparent, a.material.transparent && (a.renderOrder = 2), e.add(a), t && (L.push(a), f.has(t) || f.set(t, []), f.get(t).push(a)), a), C = (a, e, t, o, s = [0, 0, 0], l, u = false) => {
    A.add(a);
    const i = new r.Mesh(a, e);
    return i.position.set(...s), Ma(i, t, o, l, u);
  }, Na = new r.BoxGeometry(1, 1, 1), da = /* @__PURE__ */ new Map(), m = (a, e, t, o, s, l, u = false) => {
    const i = C(Na, t, o, s, e, l, u);
    return i.scale.set(...a), i;
  }, y = (a, e, t, o, s, l, u = "y", i, c = 24, h = false) => {
    da.has(c) || da.set(c, new r.CylinderGeometry(1, 1, 1, c));
    const x = C(da.get(c), o, s, l, t, i, h);
    return x.scale.set(a, e, a), u === "x" && (x.rotation.z = Math.PI / 2), u === "z" && (x.rotation.x = Math.PI / 2), x;
  }, $ = (a, e, t, o, s, l, u) => {
    const i = new r.Vector3(...a), c = new r.Vector3(...e), h = c.clone().sub(i), x = y(t, h.length(), i.clone().add(c).multiplyScalar(0.5).toArray(), o, s, l, "y", u, 12);
    return x.quaternion.setFromUnitVectors(aa, h.normalize()), x;
  }, Ua = (a, e, t, o = false) => {
    const s = new r.Shape();
    if (o) {
      for (let i = 0; i < 8; i++) {
        const c = (i + 0.5) * Math.PI / 4, h = [a * Math.cos(c), a * Math.sin(c)];
        i ? s.lineTo(...h) : s.moveTo(...h);
      }
      s.closePath();
    } else s.absarc(0, 0, a, 0, Math.PI * 2, false);
    const l = new r.Path();
    l.absarc(0, 0, e, 0, Math.PI * 2, true), s.holes.push(l);
    const u = new r.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 24 });
    return u.translate(0, 0, -t / 2), u;
  }, ca = (a, e, t, o, s, l, u, i, c = false) => {
    const h = C(Ua(a, e, t, c), s, l, u, o, i);
    return h.rotation.y = Math.PI / 2, h;
  }, Pa = (a, e, t, o, s, l) => {
    A.add(a);
    const u = new r.InstancedMesh(a, e, t.length), i = new r.Object3D();
    return t.forEach(({ position: c, rotation: h = [0, 0, 0], scale: x = [1, 1, 1], quaternion: O }, ia) => {
      i.position.set(...c), i.rotation.set(...h), O && i.quaternion.copy(O), i.scale.set(...x), i.updateMatrix(), u.setMatrixAt(ia, i.matrix);
    }), T.add(u), Ma(u, o, s, l);
  }, V = (a, e, t, o = "y") => Pa(new r.CylinderGeometry(8e-3, 8e-3, 0.012, 6), n.polished, a.map((s) => ({ position: s, rotation: o === "x" ? [0, 0, Math.PI / 2] : o === "z" ? [Math.PI / 2, 0, 0] : [0, 0, 0] })), e, t, "fasteners"), pa = (a, e, t, o, s) => {
    const l = new r.CatmullRomCurve3(a.map((u) => new r.Vector3(...u)), false, "centripetal");
    return C(new r.TubeGeometry(l, Math.max(18, a.length * 8), e, 8, false), n.rubber, t, o, void 0, s);
  }, z = D("frame");
  m([3.72, 0.045, 1.29], [0, 0.27, 0], n.blue, z, "Rak bawah");
  for (const a of [-1.78, 1.78]) for (const e of [-0.6, 0.6]) {
    m([0.07, 1.74, 0.07], [a, 1.13, e], n.steel, z, "Rangka meja");
    const t = D(`caster-${a}-${e}`, z, [a, 0.085, e]);
    t.userData.assembly = "Roda", t.rotation.y = a < 0 ? -0.28 : 0.22, y(0.082, 0.052, [0, 0, 0], n.rubber, t, "Roda", "x", "tire"), y(0.035, 0.058, [0, 0, 0], n.polished, t, "Roda", "x", "hub");
    for (const o of [-0.039, 0.039]) m([0.014, 0.092, 0.078], [o, 0.065, -5e-3], n.steel, t, "Roda", "fork");
    y(0.039, 0.035, [0, 0.126, -0.017], n.polished, t, "Roda", "y", "swivel"), m([0.13, 0.017, 0.12], [0, 0.153, -0.017], n.steel, t, "Roda", "mount"), m([0.045, 0.012, 0.064], [0, 0.065, 0.076], n.dark, t, "Roda", "brake"), V([[-0.045, 0.166, -0.055], [0.045, 0.166, 0.025]], t, "Roda");
  }
  for (const a of [0.245, 1.965]) {
    for (const e of [-0.6, 0.6]) m([3.62, 0.065, 0.06], [0, a, e], a > 1 ? n.blue : n.steel, z, "Rangka meja");
    for (const e of [-1.78, 1.78]) m([0.06, 0.065, 1.22], [e, a, 0], n.steel, z, "Rangka meja");
  }
  for (const a of [-1.6, 1.6]) for (const e of [-0.59, 0.59]) {
    const t = m([0.22, 0.12, 0.025], [a, 1.89, e], n.blue, z, "Rangka meja", "corner-bracket");
    t.rotation.z = a < 0 ? Math.PI / 5 : -Math.PI / 5;
  }
  const X = D("table");
  m([3.89, 0.075, 1.53], [0, Q - 0.0375, 0], n.wood, X, "Meja praktikum", "worktop");
  for (const a of [-0.766, 0.766]) m([3.89, 0.025, 0.012], [0, 2.025, a], n.woodEdge, X, "Meja praktikum", "edge-band");
  m([3.45, 0.42, 0.025], [0, 1.76, -0.59], n.steel, z, "Rangka meja", "rear-apron");
  const K = D("cabinet", d, [-1.2, 1.025, 0.015]);
  m([1.1, 1.46, 1.14], [0, 0, 0], n.white, K, "Panel kontrol listrik", "enclosure"), m([1.055, 1.415, 0.025], [0, 0, 0.584], n.white, K, "Panel kontrol listrik", "door");
  for (const a of [-0.538, 0.538]) m([8e-3, 1.42, 4e-3], [a, 0, 0.599], n.dark, K, "Panel kontrol listrik", "door-seam");
  for (const a of [-0.53, 0.53]) y(0.027, 0.012, [-0.43, a, 0.607], n.polished, K, "Panel kontrol listrik", "z", "lock"), m([4e-3, 0.021, 4e-3], [-0.43, a, 0.615], n.dark, K, "Panel kontrol listrik", "key-slot"), m([0.024, 0.1, 0.025], [0.55, a, 0.54], n.steel, K, "Panel kontrol listrik", "hinge");
  [n.red, n.amber, n.green].forEach((a, e) => {
    const t = -0.15 + e * 0.17;
    y(0.031, 0.013, [t, 0.49, 0.606], n.polished, K, "Indikator panel", "z", "bezel"), y(0.022, 0.022, [t, 0.49, 0.62], a, K, "Indikator panel", "z", "lens");
  });
  const ga = D("storage", d, [1.05, 1.065, 0]);
  m([1.4, 1.54, 1.19], [0, 0, 0], n.yellow, ga, "Kabinet kuning", "cabinet");
  for (const [a, e] of [[0.535, 0.43], [0.08, 0.43], [-0.465, 0.61]]) m([1.35, e, 0.018], [0, a, 0.606], n.yellow, ga, "Kabinet kuning", "front-panel");
  for (const a of [-0.15, 0.31, 0.76]) m([1.38, 8e-3, 0.012], [0, a, 0.619], n.steel, ga, "Kabinet kuning", "panel-seam");
  const ea = D("console", d, [-1.32, 2.16, 0.43]);
  ea.rotation.x = -Math.PI / 3, m([0.66, 0.32, 0.037], [0, 0, 0], n.steel, ea, "Layar kontrol kipas", "housing"), m([0.58, 0.255, 9e-3], [0, 0, 0.025], n.dark, ea, "Layar kontrol kipas", "bezel"), m([0.51, 0.2, 5e-3], [0, 0, 0.033], n.screen, ea, "Layar kontrol kipas", "display"), V([[-0.306, -0.134, 0.024], [0.306, -0.134, 0.024], [-0.306, 0.134, 0.024], [0.306, 0.134, 0.024]], ea, "Layar kontrol kipas", "z");
  for (const a of [-1.6, -1.04]) $([a, 2.075, 0.29], [a, 2.3, 0.32], 9e-3, n.steel, X, "Layar kontrol kipas"), $([a, 2.075, 0.29], [a, 2.075, 0.59], 9e-3, n.steel, X, "Layar kontrol kipas");
  m([0.7, 0.015, 0.34], [-1.32, 2.068, 0.43], n.steel, X, "Layar kontrol kipas", "base");
  const ta = D("switches", d, [0.23, 2.078, 0.51]);
  m([0.27, 0.034, 0.22], [0, 0, 0], n.white, ta, "Sakelar kipas");
  for (const [a, e] of [[-0.055, n.red], [0.055, n.dark]]) y(0.027, 0.017, [a, 0.025, 0], n.polished, ta, "Sakelar kipas"), y(0.013, 0.066, [a, 0.065, 0], e, ta, "Sakelar kipas", "y", "switch-cap");
  V([[-0.112, 0.023, -0.08], [0.112, 0.023, 0.08]], ta, "Sakelar kipas");
  const R = D("tunnel"), na = (a, e, t, o, s) => {
    const l = [...a.map(([i, c]) => new r.Vector2(c + e, i)), ...[...a].reverse().map(([i, c]) => new r.Vector2(c, i)), new r.Vector2(a[0][1] + e, a[0][0])], u = C(new r.LatheGeometry(l, 64), t, R, o, [0, g, 0], s);
    return u.rotation.z = -Math.PI / 2, u;
  };
  na(N.slice(0, 6), 0.012, n.shell, "Corong masuk", "hollow-inlet"), na([[-0.12, 0.37], [0.6, 0.37]], 6e-3, n.glass, "Ruang uji transparan", "test-chamber"), na(N.slice(6, 10), 0.012, n.shell, "Saluran keluar", "hollow-contraction"), na(N.slice(9), 0.012, n.shell, "Saluran keluar", "fan-housing");
  const Ka = [[-1.8, 0.62, 0.685, true], [-0.12, 0.37, 0.423, true], [0.6, 0.37, 0.423, true], [1.44, 0.305, 0.345, false], [1.79, 0.305, 0.33, false]];
  for (const [a, e, t, o] of Ka) {
    ca(t, e, 0.022, [a, g, 0], n.flange, R, "Flensa dan pengikat", "flange", o), a > -1.7 && a < 1.79 && ca(e + 0.014, e, 8e-3, [a - 0.016, g, 0], n.rubber, R, "Flensa dan pengikat", "gasket");
    const s = o ? t * 0.946 : (e + t) / 2;
    V(Array.from({ length: 8 }, (l, u) => {
      const i = (u + 0.5) * Math.PI / 4;
      return [a + 0.017, g + Math.cos(i) * s, Math.sin(i) * s];
    }), R, "Flensa dan pengikat", "x");
  }
  for (const a of [Math.PI / 4, 3 * Math.PI / 4, 5 * Math.PI / 4, 7 * Math.PI / 4]) {
    const e = g + 0.387 * Math.cos(a), t = 0.387 * Math.sin(a);
    $([-0.12, e, t], [0.6, e, t], 6e-3, n.steel, R, "Flensa dan pengikat", "tie-rod");
  }
  ca(0.619, 0.603, 0.018, [-1.767, g, 0], n.dark, R, "Kisi corong masuk", "screen-rim");
  const ma = [];
  for (let a = -13; a <= 13; a++) {
    const e = a * 0.044, t = Math.sqrt(0.602 ** 2 - e ** 2);
    ma.push({ position: [-1.765, g + e, 0], rotation: [Math.PI / 2, 0, 0], scale: [18e-4, t * 2, 18e-4] }), ma.push({ position: [-1.757, g, e], scale: [18e-4, t * 2, 18e-4] });
  }
  Pa(new r.CylinderGeometry(1, 1, 1, 6), n.dark, ma, R, "Kisi corong masuk", "wire-mesh");
  for (const [a, e] of [[-0.45, 0.37], [1.08, ha(1.08)]]) {
    const t = D(`support-${a}`);
    t.userData.assembly = "Penyangga saluran", m([0.28, 0.022, 0.54], [a, Q + 0.011, 0], n.flange, t, "Penyangga saluran", "foot");
    const o = new r.Shape();
    o.moveTo(-0.235, Q + 0.022), o.lineTo(0.235, Q + 0.022);
    const s = e + 0.012;
    for (let i = 0; i <= 24; i++) {
      const c = 0.235 - 0.47 * i / 24;
      o.lineTo(c, g - Math.sqrt(s ** 2 - c ** 2));
    }
    o.closePath();
    const l = new r.ExtrudeGeometry(o, { depth: 0.024, bevelEnabled: false });
    l.translate(0, 0, -0.012);
    const u = C(l, n.cyan, t, "Penyangga saluran", [a, 0, 0], "saddle");
    u.rotation.y = Math.PI / 2;
    for (const i of [-0.18, 0.18]) $([a - 0.1, Q + 0.02, i], [a, g - e - 0.012, i * 0.4], 0.012, n.flange, t, "Penyangga saluran", "brace");
    V([-0.095, 0.095].flatMap((i) => [-0.21, 0.21].map((c) => [a + i, Q + 0.029, c])), t, "Penyangga saluran");
  }
  const v = D("turbine");
  y(0.098, 0.022, [0.27, 2.344, 0], n.polished, v, "Dudukan turbin", "y", "base"), y(0.021, 0.3, [0.27, 2.505, 0], n.steel, v, "Dudukan turbin", "y", "mast"), y(0.033, 0.028, [0.27, 2.632, 0], n.polished, v, "Dudukan turbin", "y", "collar"), V([0, 1, 2, 3].map((a) => [0.27 + Math.cos(a * Math.PI / 2) * 0.068, 2.362, Math.sin(a * Math.PI / 2) * 0.068]), v, "Dudukan turbin"), y(0.038, 0.13, [0.265, g, 0], n.white, v, "Generator turbin", "x", "nacelle");
  for (const a of [0.207, 0.323]) y(0.04, 9e-3, [a, g, 0], n.polished, v, "Generator turbin", "x", "end-cap");
  y(0.011, 0.043, [0.19, g, 0], n.steel, v, "Generator turbin", "x", "shaft"), m([0.06, 0.025, 0.058], [0.27, 2.643, 0], n.dark, v, "Generator turbin", "mount"), $([0.328, g, 0], [0.51, g - 0.015, 0], 8e-3, n.steel, v, "Ekor turbin", "tail-boom");
  const q = new r.Shape();
  q.moveTo(0.456, -0.011), q.lineTo(0.555, 0.034), q.lineTo(0.555, -0.053), q.lineTo(0.491, -0.043), q.closePath();
  const za = new r.ExtrudeGeometry(q, { depth: 8e-3, bevelEnabled: false });
  C(za, n.white, v, "Ekor turbin", [0, g, -4e-3], "tail-vane"), pa([[0.31, 2.657, -0.025], [0.298, 2.58, -0.029], [0.294, 2.4, -0.027], [0.25, 2.345, -0.07]], 4e-3, v, "Kabel instrumen", "generator-cable"), $([-0.065, 2.365, 0.11], [-0.065, 2.49, 0.11], 7e-3, n.steel, v, "Probe ruang uji"), $([-0.065, 2.49, 0.11], [5e-3, 2.49, 0.11], 7e-3, n.steel, v, "Probe ruang uji"), y(0.018, 0.038, [0.015, 2.49, 0.11], n.polished, v, "Probe ruang uji", "x", "probe-head"), pa([[4e-3, 2.48, 0.115], [-0.08, 2.46, 0.14], [-0.13, 2.36, 0.16], [-0.19, 2.29, 0.18], [-0.31, 2.16, 0.23], [-0.43, 2.065, 0.27]], 5e-3, v, "Kabel instrumen", "probe-cable"), pa([[-1.31, 2.08, 0.31], [-1.47, 2.07, 0.13], [-1.52, 2.075, -0.7], [-1.53, 1.93, -0.79], [-1.5, 1.61, -0.6]], 6e-3, X, "Kabel instrumen", "console-cable");
  const Ra = (a) => {
    const e = [], t = [];
    for (const [l, u, i, c] of a) for (let h = 0; h < 12; h++) {
      const x = h / 12 * Math.PI * 2, O = Math.cos(x) * u / 2, ia = Math.sin(x) * u * 0.075;
      e.push(ia * Math.cos(c) + O * Math.sin(c), l, i + O * Math.cos(c) - ia * Math.sin(c));
    }
    for (let l = 0; l < a.length - 1; l++) for (let u = 0; u < 12; u++) {
      const i = l * 12 + u, c = l * 12 + (u + 1) % 12, h = i + 12, x = c + 12;
      t.push(i, c, h, c, x, h);
    }
    for (let l = 1; l < 11; l++) {
      t.push(0, l + 1, l);
      const u = (a.length - 1) * 12;
      t.push(u, u + l, u + l + 1);
    }
    const s = new r.BufferGeometry();
    return s.setAttribute("position", new r.Float32BufferAttribute(e, 3)), s.setIndex(t), s.computeVertexNormals(), s;
  }, xa = (a, e, t, o, s, l, u) => {
    const i = D(a, d, [e, g, 0]);
    y(t * 0.17, 0.05, [0, 0, 0], n.polished, i, u, "x", "rotating-hub", 32, true);
    const c = Ra(l);
    for (let x = 0; x < o; x++) {
      const O = C(c, s, i, u, void 0, "blade", true);
      O.rotation.x = x * Math.PI * 2 / o;
    }
    const h = new r.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    return _.add(h), y(t + 4e-3, 0.06, [e, g, 0], h, d, u, "x", "selection-disc", 48), i;
  }, ra = xa("turbineRotor", me, fe, 3, n.blade, [[0.035, 0.031, 0, 0.48], [0.07, 0.073, 3e-3, 0.43], [0.13, 0.067, 9e-3, 0.33], [0.21, 0.044, 0.016, 0.23], [0.29, 0.021, 0.021, 0.14], [0.312, 5e-3, 0.021, 0.1]], "Turbin angin"), Oa = C(new r.ConeGeometry(0.035, 0.052, 32), n.white, ra, "Turbin angin", [-0.045, 0, 0], "spinner", true);
  Oa.rotation.z = Math.PI / 2;
  const ba = xa("fanRotor", ge, be, 7, n.dark, [[0.04, 0.047, 0, 0.7], [0.1, 0.1, 0.012, 0.62], [0.18, 0.112, 0.027, 0.48], [0.248, 0.07, 0.04, 0.37], [0.271, 0.026, 0.044, 0.3]], "Kipas saluran keluar"), J = D("fanFixed");
  y(0.068, 0.15, [1.51, g, 0], n.steel, J, "Motor kipas", "x", "motor"), y(0.072, 0.012, [1.438, g, 0], n.dark, J, "Motor kipas", "x", "motor-cap");
  for (let a = 0; a < 3; a++) {
    const e = a * Math.PI * 2 / 3;
    $([1.48, g, 0], [1.48, g + 0.301 * Math.cos(e), 0.301 * Math.sin(e)], 9e-3, n.steel, J, "Motor kipas", "motor-strut");
  }
  const oa = 1.802;
  for (const a of [0.085, 0.145, 0.205, 0.27, 0.306]) {
    const e = C(new r.TorusGeometry(a, 35e-4, 6, 64), n.polished, J, "Pelindung kipas", [oa, g, 0], "guard-ring");
    e.rotation.y = Math.PI / 2;
  }
  for (let a = 0; a < 12; a++) {
    const e = a * Math.PI / 6;
    $([oa, g, 0], [oa, g + 0.306 * Math.cos(e), 0.306 * Math.sin(e)], 28e-4, n.steel, J, "Pelindung kipas", "guard-spoke");
  }
  y(0.034, 9e-3, [oa, g, 0], n.polished, J, "Pelindung kipas", "x", "guard-center");
  const Sa = new r.MeshBasicMaterial({ color: "#25b9de", transparent: true, opacity: 0.76, depthWrite: false });
  _.add(Sa);
  const va = new r.BoxGeometry(1, 1, 1);
  A.add(va);
  const F = new r.InstancedMesh(va, Sa, la);
  F.name = "airflow", F.userData.noBounds = true, F.frustumCulled = false, F.renderOrder = 1, T.add(F), d.add(F);
  const Fa = (a) => {
    const e = Math.sin(a * 127.1 + 311.7) * 43758.5453;
    return e - Math.floor(e);
  }, Wa = Array.from({ length: la }, (a, e) => ({ phase: (e + 0.5) / la, angle: Fa(e + 1) * Math.PI * 2, spread: 0.28 + Fa(e + 101) * 0.48 })), sa = new r.Object3D();
  let fa = 0;
  const P = { fan: 0, turbine: 0, ductTransparent: false, showFlow: true }, S = { fan: 0, turbine: 0 }, ka = /* @__PURE__ */ new Set(["Ruang uji transparan"]), Va = () => {
    F.count = P.showFlow && S.fan > 1e-3 ? Math.max(5, Math.ceil(la * S.fan)) : 0, F.visible = F.count > 0;
    for (let a = 0; a < F.count; a++) {
      const e = Wa[a], t = (e.phase * ua + fa) % ua, o = $a + t, s = Math.min(ha(o - 0.11), ha(o + 0.11)) * e.spread, l = La(t / 0.22) * La((ua - t) / 0.22);
      sa.position.set(o, g + s * Math.cos(e.angle), s * Math.sin(e.angle)), sa.scale.set(0.21 * l, 9e-3 * l, 9e-3 * l), sa.updateMatrix(), F.setMatrixAt(a, sa.matrix);
    }
    F.instanceMatrix.needsUpdate = true;
  }, Ia = () => {
    n.screen.emissiveIntensity = S.fan > 1e-3 ? 0.18 + 0.35 * S.fan : 0, Va();
  }, Aa = (a, e = false) => {
    if (a) {
      for (const t of ["fan", "turbine"]) t in a && (P[t] = ya(a[t], 0, 1));
      if ("showFlow" in a && (P.showFlow = _a(a.showFlow)), "ductTransparent" in a && (P.ductTransparent = _a(a.ductTransparent)), n.shell.transparent !== P.ductTransparent) {
        n.shell.transparent = P.ductTransparent, n.shell.opacity = P.ductTransparent ? 0.13 : 1, n.shell.depthWrite = !P.ductTransparent, n.shell.needsUpdate = true;
        for (const t of ["Corong masuk", "Saluran keluar"]) {
          P.ductTransparent ? ka.add(t) : ka.delete(t);
          for (const o of f.get(t)) o.castShadow = o.receiveShadow = !P.ductTransparent, o.renderOrder = P.ductTransparent ? 2 : 0;
        }
      }
      (e || p) && (S.fan = P.fan, S.turbine = P.turbine), Ia();
    }
  }, Xa = (a) => {
    const e = ya(a, 0, 0.1);
    if (!p) {
      for (const [t, o] of [["fan", 3], ["turbine", 2]]) S[t] += (P[t] - S[t]) * (1 - Math.exp(-e * o)), Math.abs(P[t] - S[t]) < 1e-3 && (S[t] = P[t]);
      ba.rotation.x = (ba.rotation.x - e * S.fan * ke) % (Math.PI * 2), ra.rotation.x = (ra.rotation.x - e * S.turbine * he) % (Math.PI * 2), fa = (fa + e * 2.1 * S.fan) % ua;
    }
    Ia();
  }, qa = () => !p && (S.fan > 1e-3 || S.turbine > 1e-3 || Math.abs(P.fan - S.fan) > 1e-3 || Math.abs(P.turbine - S.turbine) > 1e-3), Ja = (a, e) => {
    if (e && ["Roda", "Penyangga saluran"].includes(a)) {
      let t = e.parent;
      for (; t && t.userData.assembly !== a; ) t = t.parent;
      if (t) return (f.get(a) || []).filter((o) => {
        for (let s = o.parent; s; s = s.parent) if (s === t) return true;
        return false;
      });
    }
    return f.get(a) || [];
  };
  let Da = false;
  const Ya = () => {
    Da || (Da = true, A.forEach((a) => a.dispose()), _.forEach((a) => a.dispose()), W.forEach((a) => a.dispose()), T.forEach((a) => a.dispose()));
  };
  return Aa({}, true), { root: d, parts: f, pickables: L, groups: k, turbineRotor: ra, fanRotor: ba, streaks: F, setState: Aa, tick: Xa, busy: qa, meshesFor: Ja, dispose: Ya, lowPriorityParts: ka, dynamicParts: /* @__PURE__ */ new Set() };
}
const Ta = { fan: "ctl-fan" }, Me = [{ name: "Turbin angin", chip: true, control: null, description: "Rotor uji tiga bilah dengan profil meruncing, hub, dan spinner di dalam ruang transparan. Saat alat online, animasi mengikuti RPM terukur; di mode simulasi mengikuti kipas." }, { name: "Generator turbin", chip: true, control: null, description: "Nacelle, poros, dan dudukan generator berada di belakang rotor. Parameter tegangan dan arus tetap berasal dari monitoring alat." }, { name: "Ekor turbin", chip: true, control: null, description: "Batang dan sirip ekor mengikuti bentuk pada gambar potongan PDF. Ekor dan tiang tetap diam saat rotor berputar." }, { name: "Kipas saluran keluar", chip: true, control: "fan", description: "Kipas penghisap berada di dalam rumah silinder kanan, di belakang motor dan di depan kisi pelindung. Atur langkahnya melalui Fan Speed Control." }, { name: "Corong masuk", chip: true, control: null, description: "Mulut lebar dengan flensa dan kisi, menyempit ke leher saluran sebelum ruang uji. Dinding memiliki ketebalan dan lubang aliran yang terbuka." }, { name: "Ruang uji transparan", chip: true, control: null, description: "Tabung bening memuat turbin, generator, ekor, dudukan, dan probe. Empat batang pengikat menghubungkan flensa pada kedua ujungnya." }, { name: "Saluran keluar", control: null, description: "Saluran meruncing dari ruang uji menuju rumah kipas. Opsi Saluran transparan memperlihatkan bagian dalam tanpa melepas komponen." }, { name: "Kisi corong masuk", control: null, description: "Anyaman kawat dan bingkai di mulut masuk, mengikuti kisi yang terlihat pada gambar potongan. Pola dan jaraknya merupakan ilustrasi." }, { name: "Motor kipas", control: "fan", description: "Motor tetap dan tiga batang penyangga berada pada sumbu saluran keluar; rotor kipas berputar di sisi hilirnya." }, { name: "Pelindung kipas", control: null, description: "Kisi lingkaran dan jeruji radial di ujung saluran; tetap diam saat kipas berputar." }, { name: "Flensa dan pengikat", control: null, description: "Flensa berlubang, gasket, baut, dan batang pengikat menyatukan bagian saluran tanpa menutup jalur udara." }, { name: "Dudukan turbin", control: null, description: "Alas bundar, baut, tiang, dan collar menahan generator di dalam ruang uji." }, { name: "Probe ruang uji", control: null, description: "Probe kecil mengikuti bentuk komponen di gambar potongan. Identitas dan spesifikasi sensornya tidak dicantumkan pada PDF." }, { name: "Kabel instrumen", control: null, description: "Ilustrasi kabel generator, probe, dan konsol untuk memperjelas susunan alat; bukan diagram pengawatan." }, { name: "Layar kontrol kipas", control: "fan", description: "HMI miring di kiri meja dengan bezel, baut, dan penyangga. Pendar layar mengilustrasikan kipas aktif; bukan pembacaan terpisah dari perangkat." }, { name: "Sakelar kipas", control: "fan", description: "Kotak tombol kecil di depan ruang uji mengikuti PDF. Klik bagian ini untuk menuju kontrol kecepatan kipas pada halaman." }, { name: "Panel kontrol listrik", control: null, description: "Kabinet putih di kiri bawah meja, dengan pintu, celah panel, engsel, dan dua kunci bundar." }, { name: "Indikator panel", control: null, description: "Tiga lensa merah, kuning, dan hijau pada panel. Warna mengikuti gambar PDF dan tidak menyatakan status listrik yang belum dilaporkan alat." }, { name: "Kabinet kuning", control: null, description: "Kabinet kanan dengan tiga bidang panel depan dan sambungan horizontal mengikuti tampak luar PDF." }, { name: "Penyangga saluran", control: null, description: "Dua dudukan logam biru dengan permukaan mengikuti lengkung saluran, pelat kaki, penguat, dan baut meja." }, { name: "Meja praktikum", control: null, description: "Permukaan meja kayu, lapisan tepi, dan alas instrumen menyatukan seluruh saluran pada satu meja." }, { name: "Rak bawah", control: null, description: "Pelat rak biru menyangga kedua kabinet di bawah meja." }, { name: "Rangka meja", control: null, description: "Empat tiang logam, rel, penguat sudut, dan panel belakang meja." }, { name: "Roda", control: null, description: "Empat caster lengkap dengan ban, hub, garpu, dudukan putar, pelat pemasangan, serta pedal rem." }];
var Pe = ["<div", ' class="flex flex-wrap gap-2" role="group" aria-label="Inspeksi alat PLTB"><button type="button"', '>Tampak utuh</button><button type="button"', '>Dari corong masuk</button><button type="button"', '>Dari kipas</button><button type="button"', '>Saluran transparan</button><button type="button"', ">Jejak aliran udara</button></div>"], xe = ["<p", ' class="text-xs leading-relaxed text-gray-500" aria-live="polite"><!--$-->', "<!--/-->Kecepatan animasi disederhanakan; RPM dan kecepatan angin tetap dibaca pada panel monitoring.</p>"], Se = ["<p", ' class="mt-3 leading-relaxed">Tampak luar dan gambar potongan pada ketiga halaman menjadi acuan bagian-bagian alat yang sama. Semua bagian tetap terpasang saat sudut pandang atau transparansi diubah.</p>'], ve = ["<div", ' class="mt-3 grid gap-3 sm:grid-cols-2">', "</div>"], Fe = ["<p", ' class="mt-3"><a href="/models/pltb-reference/design-3d-pltb.pdf" target="_blank" rel="noopener noreferrer" class="font-semibold text-sisgrid underline">Buka PDF lengkap PLTB</a></p>'], Ie = ["<p", ' class="mt-2 leading-relaxed">PDF tidak mencantumkan dimensi atau spesifikasi komponen. Proporsi, profil bilah, kisi, dan detail kecil merupakan rekonstruksi visual, bukan gambar kerja berskala atau simulasi aerodinamika.</p>'], Ae = ["<div", ' class="flex flex-col gap-3"><p class="text-sm leading-relaxed text-gray-600" data-testid="pltb-assembly-note">Corong masuk, ruang uji, turbin, kipas penghisap, dan meja kontrol tersusun sebagai satu alat. Putar model untuk memeriksa seluruh rakitan.</p><!--$-->', "<!--/--><!--$-->", '<!--/--><details class="rounded-xl border border-sisgrid-line bg-sisgrid-bg/40 px-3 py-2 text-xs text-gray-600"><summary class="cursor-pointer font-semibold text-sisgrid focus-visible:outline focus-visible:outline-2 focus-visible:outline-sisgrid">Acuan PDF untuk satu model PLTB</summary><!--$-->', "<!--/--></details></div>"], De = ["<img", ' src="/models/pltb-reference/page-1.png" alt="Gambar referensi tampak luar alat PLTB dari PDF; gambar statis" class="h-full w-full object-contain p-3">'], je = ["<figure", ' class="rounded-lg border border-sisgrid-line bg-white p-2"><img src="', '" alt="', '" loading="lazy" class="w-full rounded"><figcaption class="mt-1 font-medium"><!--$-->', "<!--/--> \xB7 halaman <!--$-->", "<!--/--></figcaption></figure>"];
function _e(r) {
  const [p, d] = createSignal("whole"), [f, L] = createSignal(false), [k, A] = createSignal(true), [_, W] = createSignal(false), [T, aa] = createSignal("loading"), w = { whole: ue, inlet: de, outlet: ce }, n = (M) => {
    var _a2;
    ["Kipas saluran keluar", "Motor kipas", "Pelindung kipas"].includes(M == null ? void 0 : M.name) ? d("outlet") : ["Corong masuk", "Kisi corong masuk"].includes(M == null ? void 0 : M.name) ? d("inlet") : ["Turbin angin", "Generator turbin", "Ekor turbin"].includes(M == null ? void 0 : M.name) && d("whole"), (_a2 = r.onSelect) == null ? void 0 : _a2.call(r, M);
  }, U = (M) => `rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid ${M ? "border-sisgrid bg-sisgrid text-white" : "border-sisgrid-line bg-white text-sisgrid hover:bg-sisgrid-bg"}`;
  return ssr(Ae, ssrHydrationKey(), escape(createComponent(Show, { get when() {
    return T() === "ready";
  }, get children() {
    return [ssr(Pe, ssrHydrationKey(), ssrAttribute("class", escape(U(p() === "whole"), true), false) + ssrAttribute("aria-pressed", escape(p(), true) === "whole", false), ssrAttribute("class", escape(U(p() === "inlet"), true), false) + ssrAttribute("aria-pressed", escape(p(), true) === "inlet", false), ssrAttribute("class", escape(U(p() === "outlet"), true), false) + ssrAttribute("aria-pressed", escape(p(), true) === "outlet", false), ssrAttribute("class", escape(U(f()), true), false) + ssrAttribute("aria-pressed", escape(f(), true), false), ssrAttribute("class", escape(U(k()), true), false) + ssrAttribute("aria-pressed", escape(k(), true), false)), ssr(xe, ssrHydrationKey(), k() ? "Jejak biru mengalir dari corong masuk menuju kipas ketika kipas aktif. " : "Jejak aliran disembunyikan. ")];
  } })), escape(createComponent(Gt, { class: "h-[430px] sm:h-[530px]", createModel: we, get camera() {
    return w[p()];
  }, parts: Me, ariaLabel: "Model satu alat PLTB lengkap berdasarkan tiga halaman PDF", get state() {
    return { ...r.state, ductTransparent: f(), showFlow: k() };
  }, onSelect: n, onStatus: aa, fallback: () => ssr(De, ssrHydrationKey()) })), escape(createComponent(Show, { get when() {
    return _();
  }, get children() {
    return [ssr(Se, ssrHydrationKey()), ssr(ve, ssrHydrationKey(), escape(createComponent(For, { each: pe, children: (M) => ssr(je, ssrHydrationKey(), `/models/pltb-reference/page-${escape(M.page, true)}.png`, `Acuan PLTB: ${escape(M.label, true)}`, escape(M.label), escape(M.page)) }))), ssr(Fe, ssrHydrationKey()), ssr(Ie, ssrHydrationKey())];
  } })));
}
const Ca = [{ key: "windSpeed", label: "Wind Speed", unit: " m/s", chartUnit: "m/s", icon: "wind" }, { key: "voltage", label: "Voltage", unit: " V", chartUnit: "V", icon: "bolt" }, { key: "current", label: "Current", unit: " A", chartUnit: "A", icon: "bolt" }, { key: "rpm", label: "Turbine Rotation", unit: " RPM", chartUnit: "RPM", icon: "rotate" }, { key: "power", label: "Power", unit: " W", chartUnit: "W", icon: "bolt" }, { key: "fanStep", label: "Fan Step", unit: " / 10", chartUnit: "step (0-10)", icon: "fan", decimals: 0 }], Le = "windSpeed", wa = { field: { fanStep: "fanStep", vfdHerz: "vfdHerz", maxStep: "maxStep", stepMultiply: "stepMultiply", fanSpeed: "fanSpeed", windSpeed: "windSpeed", current: "current", voltage: "voltage", turbinRotation: "turbinRotation", turbinTorque: "turbinTorque", verticalFanRotation: "verticalFanRotation" }, command: { fanUp: "FAN_UP", fanDown: "FAN_DOWN", fanStep: "FAN_STEP", maxStep: "MAX_STEP", stepMultiply: "STEP_MULTIPLY" } }, H = 10, Z = wa.field;
function Te() {
  const { payload: r, online: p, readings: d, history: f } = Qt(S.pltb, (k) => {
    const A = Jt(k[Z.voltage]) / 100, _ = Jt(k[Z.current]);
    return { windSpeed: Jt(k[Z.windSpeed]), voltage: A, current: _, rpm: Jt(k[Z.turbinRotation]), power: A * _, fanStep: Jt(k[Z.fanStep]) };
  }), L = createMemo(() => {
    const k = Math.min(H, Math.max(0, Jt((r() || {})[Z.fanStep])));
    return { fanStep: k, fanFraction: k / H };
  });
  return { online: p, device: L, readings: d, history: f };
}
var Ce = ["<div", ' class="font-poppins text-sisgrid-ink animate-in fade-in duration-500 flex flex-col gap-5 px-2 py-5 sm:px-6"><!--$-->', '<!--/--><div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,342px)]"><section class="rounded-3xl border-2 border-sisgrid-line bg-white p-6" aria-labelledby="sim-title"><h2 id="sim-title" class="text-2xl font-bold">Simulator 3D</h2><div class="mt-3">', '</div></section><section class="flex flex-col gap-4 rounded-3xl border-2 border-sisgrid-line bg-white p-6" aria-labelledby="ctl-title"><h2 id="ctl-title" class="text-[26px] font-bold leading-tight">Kontrol PLTB</h2><p class="flex items-start gap-2 rounded-lg bg-sisgrid-bg px-3 py-2 text-xs leading-snug text-gray-700" role="status" data-testid="mode-note"', '><span class="', '" aria-hidden="true"></span><!--$-->', "<!--/--></p><!--$-->", '<!--/--><button type="button"', ' class="rounded-lg bg-sisgrid-maroon px-4 py-3 text-[15px] font-bold text-white transition hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid-maroon disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100">Reset Simulasi</button></section></div><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"];
const Ge = 400;
function Be() {
  const { auth: r } = P(), { command: p } = et(), d = Te(), [f, L] = createSignal(0), k = () => d.online() ? Math.round(d.device().fanStep) : f(), A = () => k() / H, _ = () => d.online() ? Math.min(1, Math.max(0, d.readings().rpm / Ge)) : A(), W = (T) => {
    d.online() ? p(S.pltb, { tag: T > 0 ? wa.command.fanUp : wa.command.fanDown, value: "1" }, r().token) : L((aa) => Math.min(H, Math.max(0, aa + T)));
  };
  return ssr(Ce, ssrHydrationKey(), escape(createComponent(P$1, { title: "Pembangkit Listrik Tenaga Bayu", get icon() {
    return createComponent(m, { class: "w-11 h-11 lg:w-14 lg:h-14" });
  } })), escape(createComponent(_e, { get state() {
    return { fan: A(), turbine: _() };
  }, onSelect: (T) => qt(Ta[T == null ? void 0 : T.control]) })), ssrAttribute("data-mode", d.online() ? "alat" : "simulasi", false), `mt-[3px] h-2.5 w-2.5 shrink-0 rounded-full ${d.online() ? "bg-emerald-500" : "bg-gray-400"}`, d.online() ? "Terhubung ke alat. Tombol mengirim perintah ke alat, dan model 3D mengikuti keadaan alat." : "Mode simulasi: alat belum mengirim data. Kontrol hanya mengubah model 3D dan tidak mengirim perintah ke alat.", escape(createComponent(Kt, { get id() {
    return Ta.fan;
  }, decreaseLabel: "Kurangi kecepatan kipas", increaseLabel: "Tambah kecepatan kipas", label: "Fan Speed Control", get valueText() {
    return `Step ${k()} / ${H}`;
  }, get percent() {
    return A() * 100;
  }, get minDisabled() {
    return !d.online() && f() === 0;
  }, get maxDisabled() {
    return !d.online() && f() === H;
  }, onDecrease: () => W(-1), onIncrease: () => W(1) })), ssrAttribute("disabled", d.online(), true) + ssrAttribute("title", d.online() ? "Hanya untuk mode simulasi; saat terhubung ke alat, atur lewat tombol di atas" : escape(void 0, true), false), escape(createComponent(Xt, { parameters: Ca, defaultKey: Le, get readings() {
    return d.readings;
  }, get history() {
    return d.history;
  }, title: "PLTB Activity", ariaLabel: "Parameter PLTB", selectId: "pltb-activity-metric", filePrefix: "pltb-activity" })), escape(createComponent(Yt, { plant: "pltb", parameters: Ca })));
}
function Je() {
  const r = Ie$1(), { auth: p } = P();
  return createComponent(f, { title: "PLTB", bg: "bg-sisgrid-bg", get children() {
    return p() ? createComponent(Be, {}) : r(void 0);
  } });
}

export { Je as default };
//# sourceMappingURL=pltb3.mjs.map
