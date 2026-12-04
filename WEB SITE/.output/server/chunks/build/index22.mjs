import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { createSignal, createEffect, on, For, createMemo, Show } from 'solid-js';
import { P as P$1 } from './PageHeader-D4REBsYq.mjs';
import { f as Ie, P, g as et, o as ot, v as vt, S } from '../_/nitro.mjs';
import { q as qt, K as Kt, X as Xt, Y as Yt, G as Gt, Q as Qt, J as Jt } from './live-source-O3WwJ6ni.mjs';
import { d } from './SimToggle-DND31_kE.mjs';
import { y } from './components-SsghoEtJ.mjs';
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

const _e = { position: [-4, 3, -5.1], target: [0, 1.3, 0], fit: true }, fa = [{ page: 1, label: "Tampilan luar" }, { page: 2, label: "Potongan 1 \xB7 mekanisme kemiringan" }, { page: 3, label: "Potongan 2 \xB7 panel PV" }, { page: 4, label: "Potongan 3 \xB7 lima lampu" }, { page: 5, label: "Potongan 4 \xB7 tata letak dari atas" }], je = (n, d, f) => Math.min(f, Math.max(d, Number(n) || 0)), ge = (n) => n === true || n === 1 || n === "1";
function ka(n) {
  for (let d = n; d; d = d.parent) if (!d.visible) return false;
  return true;
}
function ba(n, { reducedMotion: d = false } = {}) {
  const f = new n.Group();
  f.name = "PV simulator \xB7 detail PDF";
  const l = /* @__PURE__ */ new Map(), _ = [], b = /* @__PURE__ */ new Set(), j = /* @__PURE__ */ new Set(), c = (e, a = 0.1, i = 0.55, p = {}) => {
    const m = new n.MeshStandardMaterial({ color: e, metalness: a, roughness: i, ...p });
    return b.add(m), m;
  }, t = { blue: c("#165fe7", 0.32, 0.36), blueEdge: c("#1647b0", 0.35, 0.4), yellow: c("#e5d124", 0.18, 0.4), steel: c("#b6c1cb", 0.72, 0.28), zinc: c("#d2d8db", 0.55, 0.4), dark: c("#182630", 0.25, 0.6), rubber: c("#303841", 0.02, 0.85), white: c("#edf0f0", 0.18, 0.48), backing: c("#a2b3c6", 0.35, 0.5), cell: c("#ffffff", 0.48, 0.29), trace: c("#8eafc3", 0.7, 0.33), glass: c("#91b6c2", 0.05, 0.15, { transparent: true, opacity: 0.1, depthWrite: false }), screen: c("#132c38", 0.15, 0.3), screenLine: c("#70cfc3", 0.1, 0.5, { emissive: "#268f81", emissiveIntensity: 0.3 }) }, u = {};
  for (const e of ["frame", "roof", "front", "back", "left", "right", "lamps", "support", "panel", "actuator", "control"]) u[e] = new n.Group(), u[e].name = e, f.add(u[e]);
  const R = (e, a, i, p = false) => {
    a.add(e), e.castShadow = true, e.receiveShadow = true, j.add(e.geometry);
    for (const m of Array.isArray(e.material) ? e.material : [e.material]) b.add(m);
    return i && (e.userData.partName = i, e.userData.noBounds = p, l.has(i) || l.set(i, []), l.get(i).push(e), _.push(e)), e;
  }, $ = (e, a, i, p) => R(new n.Mesh(e, a), i, p), r = (e, a, i, p, m, P, x, I = u.frame, E = "Rangka") => {
    const X = $(new n.BoxGeometry(e, a, i), x, I, E);
    return X.position.set(p, m, P), X;
  }, g = (e, a, i, p, m, P, x = "y") => {
    const I = $(new n.CylinderGeometry(e, e, a, 20), p, m, P);
    return I.position.set(...i), x === "x" && (I.rotation.z = Math.PI / 2), x === "z" && (I.rotation.x = Math.PI / 2), I;
  }, M = (e, a, i, p, m, P) => {
    const x = new n.Vector3(...e), I = new n.Vector3(...a), E = I.clone().sub(x), X = g(i, E.length(), x.clone().add(I).multiplyScalar(0.5).toArray(), p, m, P);
    return X.quaternion.setFromUnitVectors(new n.Vector3(0, 1, 0), E.normalize()), X;
  }, Y = (e, a, i, p, m = "z", P = "Rangka") => {
    const x = $(new n.CylinderGeometry(0.012, 0.012, 9e-3, 6), t.steel, p, P);
    return x.position.set(e, a, i), m === "x" && (x.rotation.z = Math.PI / 2), m === "z" && (x.rotation.x = Math.PI / 2), x;
  }, G = 0.67, N = 0.89, Z = 0.22, F = 2.43;
  for (const e of [-G, G]) for (const a of [-N, N]) {
    r(0.055, F - Z, 0.055, e, (F + Z) / 2, a, t.blueEdge), r(0.14, 0.025, 0.14, e, 0.205, a, t.zinc, u.frame, "Roda"), g(0.035, 0.045, [e, 0.17, a], t.steel, u.frame, "Roda");
    for (const i of [-0.038, 0.038]) r(0.018, 0.075, 0.095, e + i, 0.115, a, t.zinc, u.frame, "Roda");
    g(0.075, 0.065, [e, 0.08, a + 0.012], t.rubber, u.frame, "Roda", "x"), g(0.031, 0.078, [e, 0.08, a + 0.012], t.steel, u.frame, "Roda", "x"), r(0.035, 0.014, 0.085, e, 0.13, a + 0.065, t.dark, u.frame, "Roda");
    for (const i of [0.29, 2.36]) Y(e, i, a + 0.032, u.frame);
  }
  for (const e of [Z, F]) {
    for (const a of [-N, N]) r(1.41, 0.065, 0.065, 0, e, a, t.blueEdge);
    for (const a of [-G, G]) r(0.065, 0.065, 1.84, a, e, 0, t.blueEdge);
  }
  r(1.33, 0.04, 1.78, 0, 0.255, 0, t.blue, u.frame, "Rak dasar"), r(1.43, 0.075, 1.88, 0, 0.215, 0, t.blueEdge, u.frame, "Rangka bawah");
  const re = [[-0.73, 2.46, -0.95], [0.73, 2.46, -0.95], [0.73, 2.46, 0.95], [-0.73, 2.46, 0.95]], A = [[-0.58, 2.65, -0.77], [0.58, 2.65, -0.77], [0.58, 2.65, 0.77], [-0.58, 2.65, 0.77]], se = [], oe = (e, a, i, p) => se.push(...e, ...a, ...i, ...e, ...i, ...p);
  oe(A[0], A[3], A[2], A[1]);
  for (let e = 0; e < 4; e++) {
    const a = (e + 1) % 4;
    oe(re[a], re[e], A[e], A[a]);
  }
  const Q = new n.BufferGeometry();
  Q.setAttribute("position", new n.Float32BufferAttribute(se, 3)), Q.computeVertexNormals(), $(Q, t.blue, u.roof, "Atap kabinet"), r(1.46, 0.045, 1.9, 0, 2.445, 0, t.blueEdge, u.roof, "Atap kabinet");
  for (const e of [-0.328, 0.328]) r(0.646, 2.13, 0.03, e, 1.33, -0.887, t.blue, u.front, "Kabinet PV"), M([e + (e < 0 ? 0.17 : -0.17), 0.95, -0.918], [e + (e < 0 ? 0.17 : -0.17), 1.13, -0.918], 0.014, t.dark, u.front, "Pegangan pintu");
  r(1.29, 2.13, 0.035, 0, 1.33, 0.887, t.blue, u.back, "Dinding belakang");
  const te = [];
  for (const e of [-1, 1]) for (const a of [-1, 1]) {
    const i = new n.Group();
    i.position.set(e * 0.676, 1.33, a * 0.866), (e < 0 ? u.left : u.right).add(i);
    const p = -a;
    r(0.026, 2.1, 0.848, 0, 0, p * 0.424, t.yellow, i, "Pintu samping");
    for (const P of [-0.85, 0.85]) g(0.015, 0.12, [e * 0.024, P, 0], t.steel, i, "Engsel pintu"), r(0.018, 0.105, 0.05, e * 0.018, P, p * 0.03, t.zinc, i, "Engsel pintu");
    const m = p * 0.76;
    for (const P of [-0.18, 0]) M([0, P, m], [e * 0.07, P, m], 9e-3, t.steel, i, "Pegangan pintu");
    M([e * 0.07, -0.18, m], [e * 0.07, 0, m], 0.012, t.steel, i, "Pegangan pintu"), g(0.019, 0.015, [e * 0.022, 0.07, m], t.steel, i, "Kunci pintu", "x"), te.push({ group: i, direction: e * p });
  }
  const v = u.control;
  v.scale.x = -1, r(0.47, 0.77, 0.22, -0.27, 1.78, -1.005, t.white, v, "Kontrol PV"), r(0.443, 0.736, 0.012, -0.27, 1.78, -1.123, t.zinc, v, "Kontrol PV"), r(0.324, 0.235, 0.026, -0.27, 1.73, -1.142, t.dark, v, "Layar HMI"), r(0.273, 0.181, 7e-3, -0.27, 1.733, -1.159, t.screen, v, "Layar HMI"), r(0.22, 9e-3, 2e-3, -0.27, 1.79, -1.164, t.screenLine, v, "Layar HMI");
  for (let e = 0; e < 3; e++) r(0.1 + e * 0.035, 7e-3, 2e-3, -0.31 + e * 0.015, 1.75 - e * 0.026, -1.164, t.screenLine, v, "Layar HMI");
  const W = { heater: c("#9d302a", 0.2, 0.4, { emissive: "#f7592b", emissiveIntensity: 0 }), lamp: c("#c6ae20", 0.2, 0.4, { emissive: "#f2cb48", emissiveIntensity: 0 }), fan: c("#20593c", 0.2, 0.4, { emissive: "#49dd88", emissiveIntensity: 0 }) };
  ["heater", "lamp", "fan"].forEach((e, a) => {
    const i = e === "heater" ? "Status pemanas" : e === "fan" ? "Status kipas" : "Status lampu";
    g(0.022, 9e-3, [-0.36 + a * 0.085, 2.025, -1.142], t.dark, v, i, "z"), g(0.016, 0.012, [-0.36 + a * 0.085, 2.025, -1.152], W[e], v, i, "z");
  });
  for (const e of [1.48, 2.06]) g(0.023, 0.013, [-0.458, e, -1.139], t.steel, v, "Kunci kotak kontrol", "z"), r(4e-3, 0.025, 3e-3, -0.458, e, -1.148, t.dark, v, "Kunci kotak kontrol");
  for (const e of [1.49, 2.05]) g(0.012, 0.065, [-0.038, e, -1.12], t.steel, v, "Engsel kotak kontrol");
  for (const e of [-0.35, -0.19]) g(0.019, 0.033, [e, 1.38, -1.02], t.dark, v, "Gland kabel");
  const C = u.support;
  C.position.z = -0.05;
  for (const e of [-0.515, 0.515]) {
    r(0.05, 1.09, 0.05, e, 0.8, -0.05, t.white, C, "Dudukan panel"), r(0.19, 0.035, 0.3, e, 0.29, -0.05, t.white, C, "Dudukan panel"), r(0.1, 0.13, 0.1, e, 1.31, -0.05, t.zinc, C, "Poros panel"), g(0.042, 0.12, [e, 1.31, -0.05], t.steel, C, "Poros panel", "x");
    for (const a of [-0.16, 0.06]) Y(e, 0.313, a, C, "y", "Dudukan panel");
    M([e, 0.34, -0.18], [e, 0.67, -0.05], 0.012, t.zinc, C, "Dudukan panel");
  }
  g(0.023, 1.15, [0, 1.31, -0.05], t.steel, C, "Poros panel", "x");
  const s = u.panel;
  s.position.set(0, 1.31, -0.1), r(0.89, 1.48, 0.028, 0, 0, 0, t.white, s, "Panel surya");
  for (const e of [-0.453, 0.453]) r(0.027, 1.52, 0.055, e, 0, 8e-3, t.steel, s, "Bingkai panel");
  for (const e of [-0.746, 0.746]) r(0.93, 0.027, 0.055, 0, e, 8e-3, t.steel, s, "Bingkai panel");
  r(0.854, 1.436, 6e-3, 0, 0, 0.019, t.dark, s, "Panel surya");
  const H = new n.Shape(), U = 0.131, O = 0.135, B = 9e-3;
  [[-U / 2 + B, -O / 2], [U / 2 - B, -O / 2], [U / 2, -O / 2 + B], [U / 2, O / 2 - B], [U / 2 - B, O / 2], [-U / 2 + B, O / 2], [-U / 2, O / 2 - B], [-U / 2, -O / 2 + B]].forEach(([e, a], i) => i ? H.lineTo(e, a) : H.moveTo(e, a)), H.closePath();
  const Re = new n.ExtrudeGeometry(H, { depth: 2e-3, bevelEnabled: false, steps: 1 }), le = new n.InstancedMesh(Re, t.cell, 60), ue = new n.Matrix4();
  let ne = 0;
  for (let e = 0; e < 10; e++) for (let a = 0; a < 6; a++) ue.makeTranslation((a - 2.5) * 0.14, (e - 4.5) * 0.142, 0.024), le.setMatrixAt(ne, ue), le.setColorAt(ne, new n.Color((e + a) % 3 === 0 ? "#204b6a" : "#163e5c")), ne++;
  le.userData.detail = "pv-cells", R(le, s, "Panel surya");
  const xe = new n.InstancedMesh(new n.BoxGeometry(16e-4, 0.13, 1e-3), t.trace, 180);
  ne = 0;
  for (let e = 0; e < 10; e++) for (let a = 0; a < 6; a++) for (const i of [-0.038, 0, 0.038]) ue.makeTranslation((a - 2.5) * 0.14 + i, (e - 4.5) * 0.142, 0.028), xe.setMatrixAt(ne++, ue);
  R(xe, s, "Panel surya");
  const Ne = r(0.85, 1.432, 3e-3, 0, 0, 0.03, t.glass, s, "Panel surya");
  Ne.castShadow = false;
  for (const e of [-0.44, 0.44]) for (const a of [-0.73, 0.73]) Y(e, a, 0.039, s, "z", "Bingkai panel");
  r(0.18, 0.12, 0.04, 0, 0.43, -0.034, t.dark, s, "Junction box");
  for (const e of [-0.07, 0.07]) M([e, 0.43, -0.06], [e, 0.09, -0.07], 5e-3, t.dark, s, "Kabel panel");
  for (const e of [-0.3, 0.3]) r(0.024, 1.15, 0.04, e, -0.09, -0.052, t.white, s, "Rangka panel");
  r(0.66, 0.035, 0.04, 0, -0.6, -0.055, t.white, s, "Rangka panel");
  const q = u.actuator, de = new n.Vector3(-0.28, 0.4, -0.5);
  r(0.26, 0.08, 0.24, -0.28, 0.31, -0.57, t.blueEdge, q, "Aktuator kemiringan"), g(0.071, 0.17, [-0.28, 0.415, -0.64], t.zinc, q, "Motor penggerak", "z"), g(0.055, 0.015, [-0.28, 0.415, -0.735], t.dark, q, "Motor penggerak", "z");
  for (let e = 0; e < 7; e++) {
    const a = e * Math.PI * 2 / 7;
    M([-0.28 + Math.cos(a) * 0.069, 0.415 + Math.sin(a) * 0.069, -0.71], [-0.28 + Math.cos(a) * 0.069, 0.415 + Math.sin(a) * 0.069, -0.57], 5e-3, t.steel, q, "Motor penggerak");
  }
  r(0.14, 0.14, 0.11, -0.28, 0.41, -0.51, t.dark, q, "Aktuator kemiringan");
  const ce = g(0.012, 1, [0, 0, 0], t.steel, q, "Aktuator kemiringan"), ve = g(0.028, 0.25, [0, 0, 0], t.zinc, q, "Aktuator kemiringan"), we = g(0.028, 0.08, [-0.28, -0.48, -0.075], t.steel, s, "Aktuator kemiringan", "x"), Se = new n.Vector3(), J = new n.Vector3(), Me = new n.Vector3(0, 1, 0), pe = u.lamps;
  r(1.13, 1.96, 0.025, 0, 1.36, 0.826, t.backing, pe, "Rak lampu");
  for (const e of [-0.584, 0.584]) r(0.035, 2.03, 0.09, e, 1.36, 0.83, t.blueEdge, pe, "Rak lampu");
  for (const e of [0.36, 2.36]) r(1.2, 0.045, 0.13, 0, e, 0.82, t.blue, pe, "Rak lampu");
  const ke = [], We = [[-0.39, 1.99], [0.39, 1.99], [0, 1.38], [-0.39, 0.77], [0.39, 0.77]];
  for (const [e, a] of We) {
    const i = new n.Group();
    i.position.set(e, a, 0.765), pe.add(i), i.userData.detail = "lamp-fixture", r(0.206, 0.159, 0.016, 0, 0, 0.03, t.steel, i, "Lampu simulator");
    for (const w of [-1, 1]) r(0.012, 0.159, 0.075, w * 0.097, 0, -6e-3, t.steel, i, "Lampu simulator"), r(0.182, 0.012, 0.075, 0, w * 0.0735, -6e-3, t.steel, i, "Lampu simulator"), r(8e-3, 0.133, 0.012, w * 0.089, 0, -0.046, t.dark, i, "Lampu simulator"), r(0.18, 7e-3, 0.012, 0, w * 0.063, -0.046, t.dark, i, "Lampu simulator");
    const p = [], m = [[-0.085, -0.06, -0.051], [0.085, -0.06, -0.051], [0.085, 0.06, -0.051], [-0.085, 0.06, -0.051]], P = [[-0.035, -8e-3, -0.033], [0.035, -8e-3, -0.033], [0.035, 8e-3, -0.033], [-0.035, 8e-3, -0.033]];
    for (let w = 0; w < 4; w++) {
      const ie = (w + 1) % 4;
      p.push(...m[w], ...P[ie], ...m[ie], ...m[w], ...P[w], ...P[ie]);
    }
    const x = new n.BufferGeometry();
    x.setAttribute("position", new n.Float32BufferAttribute(p, 3)), x.computeVertexNormals(), $(x, c("#e1ded3", 0.82, 0.23, { side: n.DoubleSide }), i, "Lampu simulator");
    const I = c("#b0a888", 0.1, 0.25, { emissive: "#ffcf71", emissiveIntensity: 0 }), E = r(0.09, 0.014, 8e-3, 0, 0, -0.038, I, i, "Lampu simulator");
    ke.push(E);
    const X = r(0.177, 0.128, 2e-3, 0, 0, -0.056, t.glass, i, "Lampu simulator");
    X.castShadow = false;
    for (const w of [-0.085, 0.085]) r(0.018, 0.11, 0.03, w, 0, 0.055, t.zinc, i, "Dudukan lampu");
    for (const w of [-0.094, 0.094]) for (const ie of [-0.068, 0.068]) Y(w, ie, -0.048, i, "z", "Lampu simulator");
  }
  const Ae = ["Kabinet PV", "Dinding belakang", "Pintu samping", "Atap kabinet"], Ie = Ae.flatMap((e) => l.get(e) || []), me = /* @__PURE__ */ new Map();
  for (const e of Ie) {
    const a = e.material;
    if (!me.has(a)) {
      const i = a.clone();
      me.set(a, i), b.add(i);
    }
    e.material = me.get(a);
  }
  const be = /* @__PURE__ */ new Set();
  let V = null;
  const k = { tilt: 40, intensity: 800, fan: false, heater: false, doorsOpen: false, cabinetTransparent: false }, y = { tilt: 40, light: 800 / 1200, doorAngle: 0 }, qe = new n.Color("#a8a18d"), Je = new n.Color("#fff2c8");
  let he = true, Le = false;
  function Xe() {
    if (V !== k.cabinetTransparent) {
      V = k.cabinetTransparent;
      for (const [e, a] of me) a.transparent = V, a.opacity = V ? 0.16 : e.opacity, a.depthWrite = !V, a.side = V ? n.DoubleSide : e.side, a.needsUpdate = true;
      for (const e of Ie) e.castShadow = !V, e.receiveShadow = !V, e.renderOrder = V ? 2 : 0;
      be.clear(), V && Ae.forEach((e) => be.add(e));
    }
  }
  function De() {
    s.rotation.x = -n.MathUtils.degToRad(90 - y.tilt), s.updateMatrixWorld(true), we.getWorldPosition(Se), J.copy(Se).sub(de);
    const e = J.length();
    J.normalize(), ce.position.copy(de).addScaledVector(J, e / 2), ce.scale.y = e, ce.quaternion.setFromUnitVectors(Me, J), ve.position.copy(de).addScaledVector(J, 0.125), ve.quaternion.setFromUnitVectors(Me, J);
    for (const { group: a, direction: i } of te) a.rotation.y = i * y.doorAngle;
    for (const a of ke) a.material.color.lerpColors(qe, Je, y.light), a.material.emissiveIntensity = y.light * 2.8;
    W.lamp.emissiveIntensity = y.light * 1.5, W.fan.emissiveIntensity = k.fan ? 1.6 : 0, W.heater.emissiveIntensity = k.heater ? 1.6 : 0, Xe();
  }
  const $e = (e = {}, a = false) => {
    "tilt" in e && (k.tilt = je(e.tilt, 0, 90)), "intensity" in e && (k.intensity = je(e.intensity, 0, 1200)), "fan" in e && (k.fan = ge(e.fan)), "heater" in e && (k.heater = ge(e.heater)), "doorsOpen" in e && (k.doorsOpen = ge(e.doorsOpen)), "cabinetTransparent" in e && (k.cabinetTransparent = ge(e.cabinetTransparent)), (a || d) && (y.tilt = k.tilt, y.light = k.intensity / 1200, y.doorAngle = k.doorsOpen ? Math.PI * 0.54 : 0), he = true, De();
  }, Ye = () => he || Math.abs(y.tilt - k.tilt) > 0.01 || Math.abs(y.light - k.intensity / 1200) > 1e-3 || Math.abs(y.doorAngle - (k.doorsOpen ? Math.PI * 0.54 : 0)) > 1e-3, Ze = (e) => {
    const a = 1 - Math.exp(-Math.min(Math.max(e, 0), 0.1) * 9);
    y.tilt += (k.tilt - y.tilt) * a, y.light += (k.intensity / 1200 - y.light) * a, y.doorAngle += ((k.doorsOpen ? Math.PI * 0.54 : 0) - y.doorAngle) * a, De(), he = false;
  }, Qe = (e, a) => e === "Roda" && a ? [a] : (l.get(e) || []).filter(ka), He = () => {
    Le || (Le = true, j.forEach((e) => e.dispose()), b.forEach((e) => e.dispose()));
  }, Ee = new Set(l.keys());
  return $e(k, true), { root: f, parts: l, pickables: _, panel: s, bulbs: ke, doors: te, groups: u, actuatorRod: ce, actuatorBase: de, attachment: we, setState: $e, tick: Ze, busy: Ye, meshesFor: Qe, dispose: He, dynamicParts: Ee, lowPriorityParts: be };
}
const ee = { tilt: "ctl-tilt", light: "ctl-light", fan: "ctl-fan", heater: "ctl-heater" }, ha = [{ name: "Panel surya", chip: true, control: "tilt", description: "Modul PV dengan sel, busbar, kaca, dan backsheet. Sudut mengikuti kontrol kemiringan: 0\xB0 mendatar, 90\xB0 tegak." }, { name: "Bingkai panel", control: "tilt", description: "Bingkai aluminium dan baut pengikat di tepi modul PV." }, { name: "Dudukan panel", description: "Dua penyangga putih dengan kaki dan pengaku untuk menopang poros panel." }, { name: "Poros panel", control: "tilt", description: "Poros dan bearing tempat panel berputar saat sudutnya diubah." }, { name: "Aktuator kemiringan", chip: true, control: "tilt", description: "Batang pengatur sudut terhubung ke sisi belakang panel dan ikut bergerak saat kemiringan berubah." }, { name: "Motor penggerak", control: "tilt", description: "Representasi motor dan gearbox pada rak bawah sesuai tampilan potongan PDF." }, { name: "Lampu simulator", chip: true, control: "light", description: "Lima lampu reflektor pada rak tegak, tersusun 2\u20131\u20132. Pijar lampu mengikuti intensitas cahaya." }, { name: "Rak lampu", description: "Bidang dan bingkai penyangga lima lampu yang berhadapan dengan panel PV." }, { name: "Dudukan lampu", description: "Bracket pemasangan rumah lampu pada rak." }, { name: "Status kipas", control: "fan", description: "Indikator hijau HMI mewakili status kipas. PDF tidak menetapkan lokasi fisik kipas." }, { name: "Status pemanas", control: "heater", description: "Indikator merah HMI mewakili status pemanas. PDF tidak menetapkan lokasi fisik pemanas." }, { name: "Status lampu", control: "light", description: "Indikator kuning HMI mengikuti pengaturan intensitas cahaya simulator." }, { name: "Kontrol PV", chip: true, description: "Kotak kontrol putih pada muka biru: HMI, indikator, engsel, kunci, dan gland kabel." }, { name: "Layar HMI", description: "Representasi layar HMI. Pengukuran alat tetap dibaca pada panel monitoring website." }, { name: "Kabinet PV", description: "Penutup biru pada muka kabinet praktikum." }, { name: "Pintu samping", chip: true, description: "Pintu kuning berpasangan dengan engsel, pegangan, dan kunci. Gunakan Buka pintu samping untuk melihat ruang dalam." }, { name: "Atap kabinet", description: "Penutup biru dengan bidang tepi miring, tetap terpasang pada rakitan. Aktifkan Kabinet transparan untuk melihat melalui atap." }, { name: "Engsel pintu", description: "Engsel di tepi depan dan belakang pintu samping." }, { name: "Pegangan pintu", description: "Pegangan untuk membuka penutup kabinet." }, { name: "Kunci pintu", description: "Kunci pada daun pintu kuning." }, { name: "Kunci kotak kontrol", description: "Dua kunci pada kotak HMI." }, { name: "Engsel kotak kontrol", description: "Engsel pada sisi kotak HMI." }, { name: "Gland kabel", description: "Jalur masuk kabel di bawah kotak kontrol." }, { name: "Junction box", description: "Kotak sambungan listrik pada belakang panel PV." }, { name: "Kabel panel", description: "Representasi kabel dari junction box di belakang panel." }, { name: "Rangka panel", description: "Penguat pada sisi belakang modul PV." }, { name: "Dinding belakang", description: "Penutup biru pada sisi belakang kabinet." }, { name: "Rak dasar", description: "Rak dasar yang menopang motor dan dudukan panel." }, { name: "Rangka bawah", description: "Rangka dasar penghubung ke roda." }, { name: "Rangka", description: "Tiang dan pengikat kabinet." }, { name: "Roda", chip: true, description: "Empat caster dengan bracket, ban, poros, dan tuas rem untuk memindahkan alat." }];
var ya = ["<div", ' role="group" aria-label="Inspeksi alat PLTS" class="flex flex-wrap gap-2"><button type="button"', ">", '</button><button type="button"', ">Kabinet transparan</button></div>"], Pa = ["<p", ' class="text-xs text-gray-500" aria-live="polite">Pintu <!--$-->', "<!--/--> \xB7 Transparansi <!--$-->", "<!--/--> \xB7 Seluruh komponen tetap terpasang</p>"], xa = ["<p", ' class="mt-3 leading-relaxed">Tampilan luar dan potongan 1\u20134 dipakai bersama untuk menyusun bagian luar dan bagian dalam alat yang sama.</p>'], va = ["<div", ' class="mt-3 grid gap-3 sm:grid-cols-2">', "</div>"], wa = ["<p", ' class="mt-3"><a href="/models/plts-reference/design-3d-plts.pdf" target="_blank" rel="noopener noreferrer" class="font-semibold text-sisgrid underline">Buka PDF lengkap</a></p>'], Sa = ["<p", ' class="mt-2 leading-relaxed">PDF tidak mencantumkan ukuran; proporsi dan detail kecil merupakan pendekatan visual. Status kipas dan pemanas ditampilkan lewat indikator HMI, bukan penetapan letak fisik komponennya.</p>'], Ma = ["<div", ' class="flex flex-col gap-3"><p class="text-sm leading-relaxed text-gray-600" data-testid="plts-assembly-note">Kabinet, panel PV, mekanisme kemiringan, lima lampu, dan HMI terpasang sebagai satu alat. Buka pintu atau aktifkan transparansi untuk melihat bagian dalam.</p><!--$-->', "<!--/--><!--$-->", '<!--/--><details class="rounded-xl border border-sisgrid-line bg-sisgrid-bg/40 px-3 py-2 text-xs text-gray-600"><summary class="cursor-pointer font-semibold text-sisgrid focus-visible:outline focus-visible:outline-2 focus-visible:outline-sisgrid">Acuan PDF untuk satu model alat</summary><!--$-->', "<!--/--></details></div>"], Aa = ["<img", ' src="/models/plts-reference/page-1.png" alt="Referensi tampilan luar alat PLTS dari PDF; gambar statis" class="h-full w-full object-contain p-3">'], Ia = ["<figure", ' class="rounded-lg border border-sisgrid-line bg-white p-2"><img src="', '" alt="', '" loading="lazy" class="w-full rounded"><figcaption class="mt-1 font-medium"><!--$-->', "<!--/--> \xB7 halaman <!--$-->", "<!--/--></figcaption></figure>"];
const La = /* @__PURE__ */ new Set(["Panel surya", "Bingkai panel", "Dudukan panel", "Poros panel", "Aktuator kemiringan", "Motor penggerak", "Lampu simulator", "Rak lampu", "Dudukan lampu", "Junction box", "Kabel panel", "Rangka panel"]);
function Da(n) {
  const [d, f] = createSignal(false), [l, _] = createSignal(false), [b, j] = createSignal(false), [c, t] = createSignal("loading"), u = createMemo(() => d() ? { ..._e, bounds: [[-1.58, 0, -1.18], [1.58, 2.65, 1.18]] } : _e), R = (r) => {
    var _a2;
    La.has(r == null ? void 0 : r.name) && _(true), (_a2 = n.onSelect) == null ? void 0 : _a2.call(n, r);
  }, $ = (r) => `rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid ${r ? "border-sisgrid bg-sisgrid text-white" : "border-sisgrid-line bg-white text-sisgrid hover:bg-sisgrid-bg"}`;
  return ssr(Ma, ssrHydrationKey(), escape(createComponent(Show, { get when() {
    return c() === "ready";
  }, get children() {
    return [ssr(ya, ssrHydrationKey(), ssrAttribute("aria-pressed", escape(d(), true), false) + ssrAttribute("class", escape($(d()), true), false), d() ? "Tutup pintu samping" : "Buka pintu samping", ssrAttribute("aria-pressed", escape(l(), true), false) + ssrAttribute("class", escape($(l()), true), false)), ssr(Pa, ssrHydrationKey(), d() ? "terbuka" : "tertutup", l() ? "aktif" : "nonaktif")];
  } })), escape(createComponent(Gt, { class: "h-[420px] sm:h-[510px]", createModel: ba, get camera() {
    return u();
  }, parts: ha, ariaLabel: "Satu model alat PLTS lengkap, gabungan tampilan luar dan potongan 1 sampai 4 pada PDF", get state() {
    return { ...n.state, doorsOpen: d(), cabinetTransparent: l() };
  }, onSelect: R, onStatus: t, fallback: () => ssr(Aa, ssrHydrationKey()) })), escape(createComponent(Show, { get when() {
    return b();
  }, get children() {
    return [ssr(xa, ssrHydrationKey()), ssr(va, ssrHydrationKey(), escape(createComponent(For, { each: fa, children: (r) => ssr(Ia, ssrHydrationKey(), `/models/plts-reference/page-${escape(r.page, true)}.png`, `Acuan ${escape(r.label, true)}`, escape(r.label), escape(r.page)) }))), ssr(wa, ssrHydrationKey()), ssr(Sa, ssrHydrationKey())];
  } })));
}
var $a = ["<div", ' class="font-poppins rounded-lg" data-control-box><div class="flex items-baseline justify-between gap-2"><label', ' class="text-[15px] font-medium text-sisgrid">', '</label><span class="text-[15px] font-bold text-sisgrid"><!--$-->', "<!--/--><!--$-->", "<!--/--></span></div><input", ' type="range" class="sisgrid-range mt-2"', ' style="', '"><div class="mt-1 flex justify-between text-[10px] text-sisgrid"><span><!--$-->', "<!--/--><!--$-->", "<!--/--></span><span><!--$-->", "<!--/--><!--$-->", "<!--/--></span></div></div>"];
function Ce(n) {
  var _a2, _b;
  const d = (_a2 = n.id) != null ? _a2 : `slider-${String(n.label).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, f = () => (n.value - n.min) / (n.max - n.min) * 100;
  return ssr($a, ssrHydrationKey(), ssrAttribute("for", escape(d, true), false), escape(n.label), escape(n.value), escape(n.unit), ssrAttribute("id", escape(d, true), false), ssrAttribute("min", escape(n.min, true), false) + ssrAttribute("max", escape(n.max, true), false) + ssrAttribute("step", (_b = escape(n.step, true)) != null ? _b : 1, false) + ssrAttribute("value", escape(n.value, true), false), `--fill:${escape(f(), true)}%`, escape(n.min), escape(n.unit), escape(n.max), escape(n.unit));
}
const ze = [{ key: "temperature", label: "Temperature", unit: "\xB0 C", chartUnit: "\xB0C", icon: "thermometer" }, { key: "humidity", label: "Humidity", unit: "%", chartUnit: "%", icon: "humidity" }, { key: "light", label: "Light Intensity", unit: "%", chartUnit: "cd", icon: "bulb" }, { key: "voltage", label: "Voltage", unit: " V", chartUnit: "V", icon: "bolt" }, { key: "current", label: "Current", unit: " A", chartUnit: "A", icon: "bolt" }, { key: "power", label: "Power", unit: " W", chartUnit: "W", icon: "bolt" }], Va = "light", Ta = [{ title: "PV", description: "PV simulation practical", extraInfo: `Praktikum PLTS PV (Photovoltaic) dirancang untuk memberikan pemahaman yang mendalam mengenai prinsip kerja modul surya melalui pengujian terhadap kinerja komponen utama, yaitu panel surya dan lampu sorot sebagai sumber cahaya pengganti sinar matahari, serta perangkat pendukung seperti pemanas (heater) dan kipas (fan). Selain itu, praktikum ini juga mengeksplorasi berbagai faktor yang mempengaruhi produksi energi listrik, di antaranya sudut kemiringan panel surya dan tingkat intensitas cahaya dari lampu yang digunakan.
Dalam praktikum ini, mahasiswa akan mempelajari:
- Analisis karakteristik modul surya seperti tegangan, arus, dan daya.
- Penerapan alat ukur untuk menentukan efisiensi sistem PV.
Praktikum ini menjadi dasar penting untuk memahami teknologi energi terbarukan terutama pada pemanfaatan energi surya.`, url: "/plts", imageUrl: "/plts.jpg" }, { title: "Off-Grid", description: "Off-Grid simulation practical", extraInfo: `Praktikum PLTS Off-Grid berfokus pada sistem tenaga surya yang bekerja secara mandiri tanpa terhubung ke jaringan listrik utama (grid). 
Mahasiswa akan belajar:
- Merancang sistem off-grid, termasuk baterai, inverter, dan pengendali beban.
- Menentukan kebutuhan daya sesuai aplikasi sistem otonom.
- Melakukan pengujian terhadap kinerja sistem dalam berbagai kondisi beban.

Praktikum ini sangat relevan untuk penerapan di daerah terpencil yang tidak terjangkau oleh jaringan listrik konvensional.`, url: "/plts/offgrid", imageUrl: "/offgrid.jpg" }, { title: "On-Grid", description: "On-Grid simulation practical", extraInfo: `Praktikum PLTS On-Grid mengajarkan bagaimana sistem tenaga surya terintegrasi dengan jaringan listrik utama. 
Dalam praktikum ini, mahasiswa akan mempelajari:
- Prinsip kerja inverter grid-tied yang menyinkronkan daya surya dengan jaringan listrik.
- Perhitungan efisiensi sistem on-grid dan analisis energi yang dikirim ke atau diterima dari jaringan.
- Studi kasus pemasangan dan pengoperasian PLTS untuk keperluan rumah tangga dan industri.

Praktikum ini memberikan wawasan mengenai implementasi energi terbarukan pada skala besar.`, url: "/plts/ongrid", imageUrl: "/ongrid.jpg" }], ae = { field: { heater: "heater", voltage: "voltage", current: "current", fan: "fan", servoUp: "servoUp", servoDown: "servoDown", tiltAngle: "tiltAngle", tiltServo: "tiltServo", temperature: "temperature", windSpeed: "windSpeed", humidity: "humidity", irradiance: "irradiance", dimmer: "dimmer", pv_lux: "pv_lux" }, command: { heater: "heater", button: "button", fan: "fan", servoUp: "servoUp", servoDown: "servoDown", dimmer: "light" } }, ye = 90, Pe = 100, K = ae.field, Ke = (n, d, f) => Math.min(f, Math.max(d, n));
function _a() {
  const { payload: n, online: d, readings: f, history: l } = Qt(S.pltsPV, (b) => {
    const j = Jt(b[K.voltage]), c = Jt(b[K.current]);
    return { temperature: Jt(b[K.temperature]), humidity: Jt(b[K.humidity]), light: Jt(b[K.pv_lux]), voltage: j, current: c, power: j * c };
  }), _ = createMemo(() => {
    const b = n() || {};
    return { tilt: Ke(Jt(b[K.tiltServo]), 0, ye), dimmer: Ke(Jt(b[K.dimmer]), 0, Pe), fan: Jt(b[K.fan]) > 0, heater: Jt(b[K.heater]) > 0 };
  });
  return { online: d, device: _, readings: f, history: l };
}
var ja = ["<div", ' class="font-poppins text-sisgrid-ink animate-in fade-in duration-500 flex flex-col gap-5 px-2 py-5 sm:px-6"><!--$-->', '<!--/--><div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,342px)]"><section class="rounded-3xl border-2 border-sisgrid-line bg-white p-4 sm:p-6" aria-labelledby="sim-title"><h2 id="sim-title" class="text-2xl font-bold">Simulator 3D</h2><div class="mt-3">', '</div></section><section class="flex flex-col gap-4 rounded-3xl border-2 border-sisgrid-line bg-white p-6" aria-labelledby="ctl-title"><h2 id="ctl-title" class="text-[26px] font-bold leading-tight">Kontrol Simulator</h2><p class="flex items-start gap-2 rounded-lg bg-sisgrid-bg px-3 py-2 text-xs leading-snug text-gray-700" role="status" data-testid="mode-note"', '><span class="', '" aria-hidden="true"></span><!--$-->', "<!--/--></p><!--$-->", "<!--/--><!--$-->", '<!--/--><button type="button"', ' class="-mt-1 flex items-center justify-center gap-2 rounded-lg border-2 border-sisgrid px-4 py-2.5 text-[15px] font-bold text-sisgrid transition hover:bg-sisgrid hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-sisgrid"><!--$-->', "<!--/--><!--$-->", "<!--/--></button><!--$-->", "<!--/--><!--$-->", '<!--/--><button type="button"', ' class="rounded-lg bg-sisgrid-maroon px-4 py-3 text-[15px] font-bold text-white transition hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid-maroon disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100">Reset Parameter</button></section></div><!--$-->', "<!--/--><!--$-->", '<!--/--><nav aria-label="Praktikum PLTS" class="flex flex-wrap items-center gap-2 text-sm"><span class="font-medium text-gray-600">Buka praktikum:</span><!--$-->', "<!--/--></nav></div>"];
const fe = { tilt: 40, intensity: 800, fan: false, heater: false }, Ge = 1200, Ca = 2500;
function za() {
  const { auth: n } = P(), { command: d$1 } = et(), f = _a(), l = f.online, [_, b] = createSignal(fe.tilt), [j, c] = createSignal(fe.intensity), [t, u] = createSignal(fe.fan), [R, $] = createSignal(fe.heater), [r, g] = createSignal(null);
  let M;
  const Y = () => {
    clearTimeout(M), M = setTimeout(() => g(null), Ca);
  };
  createEffect(on(l, () => {
    clearTimeout(M), g(null);
  }, { defer: true }));
  const G = () => l() ? f.device().tilt : _(), N = () => l() ? f.device().fan : t(), Z = () => l() ? f.device().heater : R(), F = () => {
    var _a2;
    return (_a2 = r()) != null ? _a2 : f.device().dimmer;
  }, re = () => l() ? F() / Pe * Ge : j(), A = (s, H) => d$1(S.pltsPV, { tag: s, value: String(H) }, n().token), se = (s) => l() ? A(ae.command.fan, s ? "1" : "0") : u(s), oe = (s) => l() ? A(ae.command.heater, s ? "1" : "0") : $(s), Q = (s) => A(s > 0 ? ae.command.servoUp : ae.command.servoDown, "1"), te = (s) => {
    l() ? (g(s), clearTimeout(M)) : c(s);
  }, v = (s) => {
    l() && (A(ae.command.dimmer, s), Y());
  }, [W, C] = createSignal(false);
  return ssr(ja, ssrHydrationKey(), escape(createComponent(P$1, { title: "Pembangkit Listrik Tenaga Surya", get icon() {
    return createComponent(ot, { class: "w-11 h-11 lg:w-14 lg:h-14" });
  } })), escape(createComponent(Da, { get state() {
    return { tilt: G(), intensity: re(), fan: N(), heater: Z() };
  }, onSelect: (s) => qt(ee[s == null ? void 0 : s.control]) })), ssrAttribute("data-mode", l() ? "alat" : "simulasi", false), `mt-[3px] h-2.5 w-2.5 shrink-0 rounded-full ${l() ? "bg-emerald-500" : "bg-gray-400"}`, l() ? "Terhubung ke alat. Kontrol mengirim perintah ke alat, dan model 3D mengikuti keadaan alat." : "Mode simulasi: alat belum mengirim data. Kontrol hanya mengubah model 3D dan tidak mengirim perintah ke alat.", l() ? escape(createComponent(Kt, { get id() {
    return ee.tilt;
  }, decreaseLabel: "Turunkan kemiringan panel", increaseLabel: "Naikkan kemiringan panel", label: "Kemiringan Panel", get valueText() {
    return `${Math.round(G())}\xB0`;
  }, get percent() {
    return G() / ye * 100;
  }, onDecrease: () => Q(-1), onIncrease: () => Q(1) })) : escape(createComponent(Ce, { get id() {
    return ee.tilt;
  }, label: "Kemiringan Panel", unit: "\xB0", min: 0, max: ye, get value() {
    return _();
  }, onInput: b })), escape(createComponent(Ce, { get id() {
    return ee.light;
  }, label: "Intensitas Cahaya", get unit() {
    return l() ? "%" : "W/m\xB2";
  }, min: 0, get max() {
    return l() ? Pe : Ge;
  }, get step() {
    return l() ? 1 : 50;
  }, get value() {
    return l() ? F() : j();
  }, onInput: te, onCommit: v })), ssrAttribute("disabled", !l() || W() || F() < 1, true) + ssrAttribute("title", l() ? F() < 1 ? "Naikkan intensitas cahaya lebih dulu" : escape(void 0, true) : "Hanya tersedia saat terhubung ke alat", false), escape(createComponent(vt, { class: "h-5 w-5" })), W() ? "Memicu lampu\u2026" : "Trigger Lampu", escape(createComponent(d, { get id() {
    return ee.fan;
  }, label: "Fan/Kipas", get checked() {
    return N();
  }, onChange: se })), escape(createComponent(d, { get id() {
    return ee.heater;
  }, label: "Heater/Pemanas", get checked() {
    return Z();
  }, onChange: oe })), ssrAttribute("disabled", l(), true) + ssrAttribute("title", l() ? "Hanya untuk mode simulasi; saat terhubung ke alat, atur lewat kontrol di atas" : escape(void 0, true), false), escape(createComponent(Xt, { parameters: ze, defaultKey: Va, get readings() {
    return f.readings;
  }, get history() {
    return f.history;
  }, title: "PLTS Activity", ariaLabel: "Parameter PLTS", selectId: "plts-activity-metric", filePrefix: "plts-activity" })), escape(createComponent(Yt, { plant: "plts", parameters: ze })), escape(createComponent(For, { get each() {
    return Ta.filter((s) => s.url !== "/plts");
  }, children: (s) => createComponent(y, { get href() {
    return s.url;
  }, get title() {
    return s.description;
  }, class: "rounded-full border-2 border-sisgrid px-4 py-1 font-semibold text-sisgrid transition-colors hover:bg-sisgrid hover:text-white", get children() {
    return s.title;
  } }) })));
}
function Qa() {
  const n = Ie(), { auth: d } = P();
  return createComponent(f, { title: "PLTS", bg: "bg-sisgrid-bg", get children() {
    return d() ? createComponent(za, {}) : n(void 0);
  } });
}

export { Qa as default };
//# sourceMappingURL=index22.mjs.map
