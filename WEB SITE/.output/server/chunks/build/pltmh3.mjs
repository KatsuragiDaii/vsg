import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { createSignal, onCleanup, createEffect, Show, For, createMemo } from 'solid-js';
import { P as P$1 } from './PageHeader-D4REBsYq.mjs';
import { f as Ie$1, P, g as et, h as u, S } from '../_/nitro.mjs';
import { q as qt, K as Kt, X as Xt, Y as Yt, G as Gt, Q as Qt, J as Jt } from './live-source-O3WwJ6ni.mjs';
import { d } from './SimToggle-DND31_kE.mjs';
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

const De = Object.freeze(["pelton", "crossFlow", "kaplan", "francis"]), ma = Object.freeze(Object.fromEntries(De.map((t) => [t, false])));
function te(t) {
  if (typeof t == "boolean") return t;
  if (typeof t != "number" && typeof t != "string" || String(t).trim() === "") return null;
  const d = Number(t);
  return Number.isFinite(d) && d >= 0 ? d > 0 : null;
}
const $e = (t = {}) => De.filter((d) => te(t[d]) === true);
function Ue(t, d, { pending: p = false, known: x = true } = {}) {
  return !De.includes(d) || p || !x ? false : te(t[d]) === true || $e(t).length === 0;
}
function ba(t, d) {
  return Ue(t, d) ? { ...t, [d]: te(t[d]) !== true } : t;
}
function fa(t, d) {
  return !!t && d.turbinesKnown && te(d.turbines[t.key]) === t.expected;
}
const ga = { position: [-4.1, 3.1, 5.6], target: [-0.12, 1.4, 0], fit: true }, ka = { position: [3.8, 2.9, -5.7], target: [-0.12, 1.4, 0], fit: true }, ha = [{ page: 1, label: "Perspektif depan dan belakang" }, { page: 2, label: "Tampak depan" }, { page: 3, label: "Tampak belakang" }, { page: 4, label: "Jalur pipa dan komponen di balik panel" }, { page: 5, label: "Tampak samping dan atas" }], ae = [{ key: "crossFlow", name: "Cross Flow", x: -1.035, axis: "x", blades: 20 }, { key: "pelton", name: "Pelton", x: -0.345, axis: "x", blades: 16 }, { key: "francis", name: "Francis", x: 0.345, axis: "y", blades: 12 }, { key: "kaplan", name: "Kaplan", x: 1.035, axis: "y", blades: 4 }], ya = /* @__PURE__ */ new Set(["Rangka", "Roda", "Pipa turbin", "Rumah turbin", "Instrumentasi"]), wa = 9, Ke = 0.22, ze = (t, d, p) => {
  const x = Number(t);
  return Number.isFinite(x) ? Math.min(p, Math.max(d, x)) : d;
}, Me = (t) => t === true || typeof t != "boolean" && Number.isFinite(Number(t)) && Number(t) > 0;
function Pa(t, { reducedMotion: d = false } = {}) {
  const p = new t.Group();
  p.name = "PLTMH \u2014 satu rakitan lengkap";
  const x = /* @__PURE__ */ new Map(), X = [], M = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), D = /* @__PURE__ */ new Set(), K = {}, J = new t.Vector3(0, 1, 0), y = (e, s = 0.15, n = 0.48, r = {}) => {
    const c = new t.MeshStandardMaterial({ color: e, metalness: s, roughness: n, ...r });
    return C.add(c), c;
  }, a = { steel: y("#b9c4ce", 0.72, 0.28), polished: y("#e3e8ed", 0.75, 0.22), pvc: y("#83909b", 0.15, 0.43), yellow: y("#e6d52b", 0.05, 0.6), blue: y("#163ba2", 0.3, 0.4), dark: y("#273742", 0.35, 0.4), rubber: y("#252d35", 0, 0.85), cabinet: y("#e7ecee", 0.3, 0.42), screen: y("#153343", 0.1, 0.35), red: y("#e35b4e", 0.15, 0.4), brass: y("#b99848", 0.65, 0.3), runner: y("#82b5c7", 0.65, 0.3, { side: t.DoubleSide }), glass: y("#c6e6ed", 0.05, 0.18, { transparent: true, opacity: 0.14, depthWrite: false, side: t.DoubleSide }), tank: y("#b8d3df", 0.12, 0.35, { transparent: true, opacity: 0.22, depthWrite: false, side: t.DoubleSide }), water: y("#3ca4c6", 0.05, 0.28, { transparent: true, opacity: 0.23, depthWrite: false, side: t.DoubleSide }) }, _ = y("#e6d52b", 0.05, 0.6), k = (e, s = p, n) => {
    const r = new t.Group();
    return r.name = e, n && r.position.set(...n), s.add(r), K[e] = r, r;
  }, S = (e, s, n, r, c = [0, 0, 0], m, o = false) => {
    M.add(e);
    const i = new t.Mesh(e, s);
    return i.position.set(...c), i.castShadow = !s.transparent, i.receiveShadow = !s.transparent, s.transparent && (i.renderOrder = 2), n.add(i), i.userData = { partName: r, detail: m, noBounds: o }, r && (X.push(i), x.has(r) || x.set(r, []), x.get(r).push(i)), i;
  }, q = new t.BoxGeometry(1, 1, 1), ie = /* @__PURE__ */ new Map(), u = (e, s, n, r, c, m, o = false) => {
    const i = S(q, n, r, c, s, m, o);
    return i.scale.set(...e), i;
  }, h = (e, s, n, r, c, m, o = "y", i, F = 24, v = false) => {
    ie.has(F) || ie.set(F, new t.CylinderGeometry(1, 1, 1, F));
    const w = S(ie.get(F), r, c, m, n, i, v);
    return w.scale.set(e, s, e), o === "x" && (w.rotation.z = Math.PI / 2), o === "z" && (w.rotation.x = Math.PI / 2), w;
  }, le = (e, s, n, r, c, m, o) => {
    const i = new t.Vector3(...e), F = new t.Vector3(...s), v = F.clone().sub(i), w = u([n, v.length(), r], i.clone().add(F).multiplyScalar(0.5).toArray(), c, m, o);
    return w.quaternion.setFromUnitVectors(J, v.normalize()), w;
  }, ne = (e, s, n, r, c, m, o, i = "y", F) => {
    const v = new t.Shape();
    v.absarc(0, 0, e, 0, Math.PI * 2, false);
    const w = new t.Path();
    w.absarc(0, 0, s, 0, Math.PI * 2, true), v.holes.push(w);
    const L = new t.ExtrudeGeometry(v, { depth: n, bevelEnabled: false, curveSegments: 20 });
    L.translate(0, 0, -n / 2);
    const ee = S(L, c, m, o, r, F);
    return i === "y" && (ee.rotation.x = -Math.PI / 2), i === "x" && (ee.rotation.y = Math.PI / 2), ee;
  }, de = (e, s = 0.075) => {
    const n = e.map((m) => new t.Vector3(...m)), r = new t.CurvePath();
    let c = n[0];
    for (let m = 1; m < n.length - 1; m++) {
      const o = n[m - 1], i = n[m], F = n[m + 1], v = Math.min(s, o.distanceTo(i) * 0.4, F.distanceTo(i) * 0.4), w = i.clone().lerp(o, v / i.distanceTo(o)), L = i.clone().lerp(F, v / i.distanceTo(F));
      c.distanceTo(w) > 1e-4 && r.add(new t.LineCurve3(c, w)), r.add(new t.QuadraticBezierCurve3(w, i, L)), c = L;
    }
    return r.add(new t.LineCurve3(c, n.at(-1))), r;
  }, Q = (e, s, n, r, c, m) => {
    const o = de(e), i = new t.TubeGeometry(o, Math.max(16, Math.ceil(o.getLength() * 30)), s, 12, false);
    return { curve: o, mesh: S(i, n, r, c, void 0, m) };
  }, g = (e, s, n, r = "z", c = 9e-3) => {
    const m = new t.CylinderGeometry(c, c, 0.012, 6);
    M.add(m);
    const o = new t.InstancedMesh(m, a.polished, e.length), i = new t.Object3D();
    return r === "z" && (i.rotation.x = Math.PI / 2), r === "x" && (i.rotation.z = Math.PI / 2), e.forEach((F, v) => {
      i.position.set(...F), i.updateMatrix(), o.setMatrixAt(v, i.matrix);
    }), o.userData = { partName: n, detail: "fasteners" }, o.castShadow = true, o.receiveShadow = true, s.add(o), X.push(o), x.has(n) || x.set(n, []), x.get(n).push(o), o;
  }, I = k("frame");
  u([2.88, 0.04, 1.42], [0, 0.235, -0.035], a.blue, I, "Rangka bawah");
  for (const e of [-0.75, 0.68]) u([2.96, 0.07, 0.06], [0, 0.23, e], a.steel, I, "Rangka bawah");
  for (const e of [-1.45, 1.45]) {
    u([0.06, 0.07, 1.42], [e, 0.23, -0.035], a.steel, I, "Rangka bawah"), le([e, 0.27, 0.65], [e, 2.75, -0.065], 0.065, 0.065, a.steel, I, "Rangka"), le([e, 0.27, -0.72], [e, 2.75, -0.065], 0.065, 0.065, a.steel, I, "Rangka"), u([0.06, 2.48, 0.06], [e, 1.5, -0.065], a.steel, I, "Rangka"), le([e, 1.25, -0.065], [e, 1.25, 0.63], 0.055, 0.055, a.steel, I, "Rak tengah");
    for (const s of [-0.69, 0.62]) {
      const n = k(`caster-${e}-${s}`, I, [e, 0.08, s]);
      n.userData.detail = "caster", n.rotation.y = e < 0 ? -0.3 : 0.25, h(0.075, 0.045, [0, 0, 0], a.rubber, n, "Roda", "x", "tire"), h(0.035, 0.05, [0, 0, 0], a.steel, n, "Roda", "x");
      for (const r of [-0.034, 0.034]) u([0.012, 0.085, 0.075], [r, 0.06, 0], a.steel, n, "Roda");
      h(0.035, 0.036, [0, 0.119, -0.015], a.polished, n, "Roda"), u([0.11, 0.015, 0.105], [0, 0.143, -0.015], a.steel, n, "Roda"), u([0.035, 0.012, 0.055], [0, 0.06, 0.075], a.dark, n, "Roda", "brake");
    }
  }
  for (const e of [0.31, 0.96, 2.75]) u([2.88, 0.06, 0.055], [0, e, -0.065], a.steel, I, "Rangka");
  u([0.045, 2.42, 0.05], [0, 1.52, -0.065], a.steel, I, "Rangka");
  for (const e of [0.015, 0.61]) u([2.88, 0.055, 0.055], [0, 1.25, e], a.steel, I, "Rak tengah");
  for (const { x: e } of ae) u([0.065, 0.045, 0.6], [e, 1.245, 0.31], a.steel, I, "Rak tengah");
  const Z = k("backboard"), re = new t.Shape();
  re.moveTo(-1.395, 0.29), re.lineTo(1.395, 0.29), re.lineTo(1.395, 2.72), re.lineTo(-1.395, 2.72), re.closePath();
  const Be = [...ae.map((e) => e.x + (e.key === "kaplan" ? 0 : 0.12)).map((e) => ({ x: e, y: 0.92, r: 0.057 })), ...ae.map((e) => ({ x: e.x, y: e.key === "kaplan" ? 2.5 : 2.56, r: e.key === "kaplan" ? 0.071 : 0.038 }))];
  for (const { x: e, y: s, r: n } of Be) {
    const r = new t.Path();
    r.absarc(e, s, n, 0, Math.PI * 2, true), re.holes.push(r), ne(n + 0.013, n, 0.022, [e, s, -0.067], a.dark, Z, "Pipa turbin", "z", "panel-penetration");
  }
  S(new t.ExtrudeGeometry(re, { depth: 0.018, bevelEnabled: false, curveSegments: 16 }), _, Z, "Dinding belakang", [0, 0, -0.076], "perforated-backboard"), g([-1.34, -0.68, 0.68, 1.34].flatMap((e) => [[e, 0.35, -0.047], [e, 2.69, -0.047]]), Z, "Dinding belakang");
  const ue = k("reservoir");
  u([2.65, 0.028, 0.59], [0, 0.269, -0.405], a.steel, ue, "Reservoir", "tank-floor");
  for (const e of [-0.7, -0.11]) u([2.65, 0.48, 0.012], [0, 0.525, e], a.tank, ue, "Reservoir", "tank-wall");
  for (const e of [-1.325, 1.325]) u([0.012, 0.48, 0.59], [e, 0.525, -0.405], a.tank, ue, "Reservoir", "tank-wall");
  for (const e of [-0.7, -0.11]) u([2.68, 0.018, 0.018], [0, 0.77, e], a.steel, ue, "Reservoir");
  for (const e of [-1.325, 1.325]) u([0.018, 0.018, 0.61], [e, 0.77, -0.405], a.steel, ue, "Reservoir");
  const We = S(new t.PlaneGeometry(2.62, 0.56), a.water, ue, "Permukaan air", [0, 0.635, -0.405], "water-surface");
  We.rotation.x = -Math.PI / 2;
  const R = k("pump", p, [-0.76, 0.3, -0.44]);
  h(0.14, 0.085, [0, 0.048, 0], a.dark, R, "Pompa", "y", "intake-base"), h(0.116, 0.07, [0, 0.118, 0], a.blue, R, "Pompa"), h(0.1, 0.25, [0, 0.275, 0], a.cabinet, R, "Pompa", "y", "pump-body"), h(0.104, 0.032, [0, 0.416, 0], a.steel, R, "Pompa");
  for (let e = 0; e < 8; e++) {
    const s = e * Math.PI / 4;
    u([0.037, 0.04, 8e-3], [Math.sin(s) * 0.14, 0.055, Math.cos(s) * 0.14], a.steel, R, "Pompa", "intake-rib").rotation.y = s;
  }
  Q([[-0.07, 0.43, 0], [-0.07, 0.5, 0], [0.07, 0.5, 0], [0.07, 0.43, 0]], 0.012, a.dark, R, "Pompa", "carry-handle"), Q([[0.08, 0.42, 0], [0.17, 0.5, -0.05], [0.2, 0.26, -0.11]], 8e-3, a.rubber, R, "Pompa", "float-cable"), u([0.055, 0.12, 0.04], [0.2, 0.23, -0.11], a.blue, R, "Pompa", "float-switch"), h(0.067, 0.15, [0.12, 0.17, 0], a.blue, R, "Pompa", "x", "pump-outlet");
  const Te = k("cabinet", p, [-1.665, 2.13, -0.045]);
  u([0.38, 1.06, 0.66], [0, 0, 0], a.cabinet, Te, "Kabinet kontrol");
  const O = k("control-door", Te, [-0.198, 0, 0]);
  O.rotation.y = -Math.PI / 2, u([0.64, 1.035, 0.022], [0, 0, 0], a.polished, O, "Kabinet kontrol"), u([0.36, 0.25, 0.024], [0, 0.075, 0.025], a.dark, O, "HMI"), u([0.31, 0.205, 0.01], [0, 0.075, 0.043], a.screen, O, "HMI", "hmi-screen");
  for (const e of [0.13, 0.08, 0.03]) u([0.21, 0.012, 4e-3], [-0.02, e, 0.05], a.runner, O, "HMI");
  const ye = y("#526770", 0.1, 0.35, { emissive: "#093c34", emissiveIntensity: 0 });
  [-0.22, -0.075, 0.075, 0.22].forEach((e, s) => {
    h(0.025, 0.013, [e, 0.35, 0.025], a.dark, O, "HMI", "z"), h(0.017, 0.017, [e, 0.35, 0.035], s === 1 ? ye : s === 0 ? a.red : a.brass, O, "HMI", "z", s === 1 ? "pump-indicator" : "pilot-light");
  });
  for (const e of [-0.39, 0.39]) u([0.025, 0.055, 0.025], [0.315, e, 0.015], a.steel, O, "Kabinet kontrol");
  h(0.023, 0.014, [-0.24, -0.38, 0.025], a.dark, O, "Kabinet kontrol", "z");
  for (let e = 0; e < 7; e++) u([0.2, 9e-3, 4e-3], [0, -0.29 - e * 0.022, 0.016], a.pvc, O, "Kabinet kontrol", "vent");
  const H = k("hydraulic"), Ve = k("flow"), fe = [], _e = new Uint8Array(64 * 4);
  for (let e = 0; e < 64; e++) _e.set([40, 211, 244, e < 22 ? 225 : 0], e * 4);
  const E = (e, s, n, r, c = "Pipa utama", m = true) => {
    const o = de(s), i = Math.max(18, Math.ceil(o.getLength() * 36));
    let F;
    m && (F = S(new t.TubeGeometry(o, i, n, 12, false), a.pvc, H, c, void 0, e));
    const v = new t.DataTexture(_e.slice(), 64, 1);
    v.wrapS = t.RepeatWrapping, v.repeat.set(o.getLength() / Ke, 1), v.needsUpdate = true, D.add(v);
    const w = new t.MeshBasicMaterial({ map: v, color: "#7eeaff", transparent: true, opacity: 0, depthWrite: false, side: t.DoubleSide });
    C.add(w);
    const L = S(new t.TubeGeometry(o, i, n * 1.075, 12, false), w, Ve, null, void 0, `flow-${e}`);
    L.renderOrder = 3, L.visible = false;
    const ee = { id: e, users: r, path: o, shell: F, mesh: L, texture: v, material: w };
    return fe.push(ee), ee;
  }, me = (e, s = 0.043, n = "y", r = "Pipa utama") => {
    h(s * 1.25, 0.044, e, a.polished, H, r, n, "pipe-union", 8), h(s * 1.12, 0.063, e, a.pvc, H, r, n);
  }, we = [-0.345, 0.47, -0.44];
  E("pump-outlet", [[-0.59, 0.47, -0.44], we], 0.045, ae.map((e) => e.key)), E("three-way-riser", [we, [-0.345, 2.4, -0.44], [-0.345, 2.4, -0.33]], 0.033, ["crossFlow", "pelton", "francis"]), E("manifold-left", [[-0.345, 2.4, -0.33], [-1.035, 2.4, -0.33]], 0.033, ["crossFlow"]), E("manifold-right", [[-0.345, 2.4, -0.33], [0.345, 2.4, -0.33]], 0.033, ["francis"]), E("kaplan-riser", [we, [1.035, 0.47, -0.44], [1.035, 2.5, -0.44], [1.035, 2.5, 0.26], [1.035, 1.83, 0.26]], 0.059, ["kaplan"]), [[-0.345, 1.02, -0.44], [-0.345, 2.15, -0.44]].forEach((e) => me(e, 0.033)), [-0.76, 0.04].forEach((e) => me([e, 2.4, -0.33], 0.033, "x")), [[1.035, 0.71, -0.44], [1.035, 2.2, -0.44]].forEach((e) => me(e, 0.059)), Q([[-1.48, 2.57, -0.14], [-0.55, 2.57, -0.14], [-0.55, 1.96, -0.16], [-0.19, 1.96, -0.16], [-0.19, 1.88, -0.44]], 8e-3, a.dark, H, "Instrumentasi", "sensor-cable"), u([0.09, 0.13, 0.07], [-0.19, 1.88, -0.44], a.dark, H, "Instrumentasi");
  const se = ae.map((e) => {
    const { key: s, name: n, x: r, axis: c, blades: m } = e, o = k(`turbine-${s}`, p, [r, 0, 0.26]);
    o.userData.turbineKey = s;
    const i = k(`rotor-${s}`, o, [0, 1.53, 0]);
    if (i.userData.rotationAxis = c, i.userData.detail = `${s}-runner`, s !== "kaplan") {
      for (const l of [-0.231, 0.231]) u([0.43, 0.59, 8e-3], [0, 1.56, l], a.glass, o, "Rumah turbin", `housing-${s}`);
      for (const l of [-0.215, 0.215]) u([8e-3, 0.59, 0.46], [l, 1.56, 0], a.glass, o, "Rumah turbin");
      for (const [l, b] of [[1.86, 0.032], [1.27, 0.048]]) {
        const f = new t.Shape();
        f.moveTo(-0.215, -0.23), f.lineTo(0.215, -0.23), f.lineTo(0.215, 0.23), f.lineTo(-0.215, 0.23), f.closePath();
        const T = new t.Path();
        T.absarc(0, l > 1.5 ? 0.16 : 0, b, 0, Math.PI * 2, true), f.holes.push(T);
        const W = new t.ExtrudeGeometry(f, { depth: 8e-3, bevelEnabled: false, curveSegments: 16 });
        W.rotateX(-Math.PI / 2), S(W, a.glass, o, "Rumah turbin", [0, l, 0], "housing-lid");
      }
      for (const l of [1.27, 1.86]) {
        for (const b of [-0.235, 0.235]) u([0.46, 0.018, 0.018], [0, l, b], a.steel, o, n);
        for (const b of [-0.224, 0.224]) u([0.018, 0.018, 0.47], [b, l, 0], a.steel, o, n);
      }
      for (const l of [-0.222, 0.222]) for (const b of [-0.233, 0.233]) u([0.012, 0.58, 0.012], [l, 1.56, b], a.steel, o, n);
      g([-0.195, 0.195].flatMap((l) => [1.3, 1.83].map((b) => [l, b, 0.245])), o, n), E(`${s}-inlet`, [[r, 2.4, -0.33], [r, 2.56, -0.33], [r, 2.56, 0.1], [r, 1.83, 0.1]], 0.028, [s], "Pipa turbin"), me([r, 2.25, 0.1], 0.028, "y", "Pipa turbin");
    } else {
      S(new t.CylinderGeometry(0.155, 0.155, 0.57, 40, 1, true), a.glass, o, "Rumah turbin", [0, 1.565, 0], "housing-kaplan");
      for (const l of [1.27, 1.86]) ne(0.174, 0.142, 0.09, [0, l, 0], a.steel, o, n, "y", "kaplan-flange"), g(Array.from({ length: 8 }, (b, f) => [Math.sin(f * Math.PI / 4) * 0.157, l + 0.05, Math.cos(f * Math.PI / 4) * 0.157]), o, n, "y");
      for (const [l, b, f] of [[1.96, 0.063, 0.155], [1.17, 0.155, 0.063]]) S(new t.CylinderGeometry(b, f, 0.13, 32, 1, true), a.steel, o, n, [0, l, 0], "conical-reducer");
    }
    if (s === "crossFlow") {
      for (const f of [-0.106, 0.106]) ne(0.151, 0.115, 0.014, [f, 0, 0], a.steel, i, n, "x", "runner-end-ring");
      const l = new t.Shape();
      l.absarc(0, 0, 0.047, -0.95, 0.95, false), l.absarc(0, 0, 0.039, 0.95, -0.95, true), l.closePath();
      const b = new t.ExtrudeGeometry(l, { depth: 0.2, bevelEnabled: false, curveSegments: 8 });
      b.translate(0, 0, -0.1), b.rotateY(Math.PI / 2);
      for (let f = 0; f < m; f++) {
        const T = f * Math.PI * 2 / m;
        S(b, a.runner, i, n, [0, Math.cos(T) * 0.113, Math.sin(T) * 0.113], "crossflow-vane", true).rotation.x = T;
      }
    } else if (s === "pelton") {
      h(0.108, 0.025, [0, 0, 0], a.steel, i, n, "x", "runner-disc", 32, true);
      const l = new t.SphereGeometry(1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
      for (let b = 0; b < m; b++) {
        const f = b * Math.PI * 2 / m, T = new t.Group();
        T.position.set(0, Math.cos(f) * 0.126, Math.sin(f) * 0.126), T.rotation.x = f, i.add(T);
        for (const W of [-0.025, 0.025]) {
          const V = S(l, a.runner, T, n, [W, 0, 0], "pelton-cup", true);
          V.scale.set(0.031, 0.034, 0.045), V.rotation.x = Math.PI / 2, V.material = a.runner;
        }
        u([7e-3, 0.027, 0.06], [0, 0, 4e-3], a.steel, T, n, "bucket-splitter", true);
      }
      Q([[0, 1.83, -0.16], [0, 1.7, -0.16], [0, 1.68, -0.04]], 0.022, a.pvc, o, n, "pelton-nozzle");
    } else if (s === "francis") {
      ne(0.153, 0.055, 0.014, [0, -0.059, 0], a.steel, i, n, "y", "runner-band"), h(0.063, 0.12, [0, 0, 0], a.steel, i, n, "y", "runner-crown", 24, true);
      for (let l = 0; l < m; l++) {
        const b = l * Math.PI * 2 / m, f = [], T = [];
        for (let V = 0; V <= 10; V++) {
          const ge = V / 10, ke = 0.143 - ge * 0.079, he = b + ge * 0.55;
          if (f.push(Math.sin(he) * ke, -0.054 + ge * 0.035, Math.cos(he) * ke), f.push(Math.sin(he + 0.04) * ke, 0.035 + ge * 0.026, Math.cos(he + 0.04) * ke), V < 10) {
            const pe = V * 2;
            T.push(pe, pe + 2, pe + 1, pe + 1, pe + 2, pe + 3);
          }
        }
        const W = new t.BufferGeometry();
        W.setAttribute("position", new t.Float32BufferAttribute(f, 3)), W.setIndex(T), W.computeVertexNormals(), S(W, a.runner, i, n, [0, 0, 0], "francis-curved-vane", true);
      }
    } else {
      h(0.045, 0.13, [0, 0, 0], a.steel, i, n, "y", "runner-hub", 24, true);
      const l = new t.Shape();
      l.moveTo(0.025, -0.027), l.bezierCurveTo(0.072, -0.044, 0.12, -0.02, 0.136, 0.017), l.bezierCurveTo(0.125, 0.052, 0.07, 0.047, 0.031, 0.025), l.closePath();
      const b = new t.ExtrudeGeometry(l, { depth: 7e-3, bevelEnabled: true, bevelSegments: 1, steps: 1, bevelSize: 2e-3, bevelThickness: 2e-3 });
      b.rotateX(Math.PI / 2);
      for (let f = 0; f < m; f++) {
        const T = new t.Group();
        T.rotation.y = f * Math.PI / 2, i.add(T), S(b, a.runner, T, n, [0, 0, 0], "kaplan-propeller", true).rotation.x = -0.32;
      }
    }
    if (h(0.018, c === "x" ? 0.56 : s === "kaplan" ? 1.04 : 0.43, [0, c === "y" ? s === "kaplan" ? 1.99 : 1.72 : 1.53, 0], a.polished, o, n, c, "shaft"), c === "x") {
      for (const l of [-0.245, 0.245]) u([0.028, 0.085, 0.09], [l, 1.53, 0], a.dark, o, n, "bearing-block"), h(0.029, 0.035, [l, 1.53, 0], a.brass, o, n, "x", "bearing");
      u([0.065, 0.07, 0.065], [-0.29, 1.53, 0], a.dark, o, "Instrumentasi", "shaft-sensor"), Q([[-0.29, 1.53, 0], [-0.29, 1.53, -0.18], [-0.29, 2.53, -0.18]], 6e-3, a.dark, o, "Instrumentasi", "sensor-lead"), u([0.09, 0.12, 0.07], [-0.29, 2.53, -0.18], a.cabinet, o, "Instrumentasi");
    } else {
      const l = s === "kaplan" ? 2.6 : 1.97;
      h(0.075, 0.018, [0, l, 0], a.dark, o, n, "y", "shaft-pulley"), h(0.032, 0.018, [0.225, l, 0], a.dark, o, n, "y", "driven-pulley");
      for (const b of [-0.034, 0.034]) le([0, l, b * 1.85], [0.225, l, b], 9e-3, 9e-3, a.rubber, o, n);
      h(0.047, 0.11, [0.225, l - 0.075, 0], a.cabinet, o, "Instrumentasi", "y", "shaft-instrument"), u([0.29, 0.018, 0.08], [0.095, l - 0.02, 0], a.steel, o, n), Q([[-0.15, 1.57, 0.18], [-0.28, 1.57, 0.18], [-0.28, 2.5, -0.15]], 6e-3, a.dark, o, "Instrumentasi");
    }
    const F = y("#45565e", 0.2, 0.4, { emissive: "#175c45", emissiveIntensity: 0 }), v = `Katup ${n}`, w = s === "kaplan" ? [r, 2.47, -0.44] : [r, 2.49, -0.33];
    h(s === "kaplan" ? 0.087 : 0.052, 0.065, w, a.brass, H, v, "y", "valve-body", 8), u([0.08, 0.095, 0.075], [w[0] + 0.058, w[1] + 0.04, w[2]], a.dark, H, v, "solenoid"), u([0.04, 0.024, 8e-3], [w[0] + 0.058, w[1] + 0.07, w[2] - 0.043], F, H, v, "valve-indicator"), u([0.31, 0.075, 0.07], [0, 2.59, -0.18], a.cabinet, o, "Instrumentasi", "instrument-strip"), [-0.1, -0.035, 0.035, 0.1].forEach((l, b) => {
      h(0.015, 0.01, [l, 2.59, -0.139], b === 1 ? a.red : a.dark, o, "Instrumentasi", "z"), h(6e-3, 0.016, [l, 2.59, -0.131], a.brass, o, "Instrumentasi", "z");
    }), g([[-0.139, 2.59, -0.139], [0.139, 2.59, -0.139]], o, "Instrumentasi", "z", 6e-3), E(`${s}-runner`, [[r, 1.83, s === "kaplan" ? 0.26 : 0.1], [r, 1.65, s === "kaplan" ? 0.26 : 0.1], [r, 1.53, 0.26], [r, 1.27, 0.26]], 0.022, [s], n, false);
    const L = r + (s === "kaplan" ? 0 : 0.12), ee = s === "kaplan" ? [[r, 1.27, 0.26], [r, 0.92, 0.26], [r, 0.92, -0.36], [r, 0.615, -0.36]] : [[r, 1.27, 0.26], [r, 1.1, 0.26], [L, 1.1, 0.26], [L, 0.92, 0.26], [L, 0.92, -0.36], [L, 0.615, -0.36]];
    return E(`${s}-return`, ee, s === "kaplan" ? 0.05 : 0.044, [s], "Pipa turbin"), me([L, 0.73, -0.36], 0.045, "y", "Pipa turbin"), { ...e, assembly: o, rotor: i, valveMaterial: F };
  }), z = { pump: 0, on: Object.fromEntries(ae.map((e) => [e.key, false])) }, $ = { pump: 0, spin: Object.fromEntries(ae.map((e) => [e.key, 0])) };
  let Pe = true, B = false, ve = null;
  const xe = /* @__PURE__ */ new Set(["Rumah turbin", "Reservoir", "Permukaan air"]), Ye = /* @__PURE__ */ new Set(), be = (e) => ve === e ? z.pump : 0, Le = () => {
    ye.color.set($.pump > 1e-3 ? "#4dc7a1" : "#526770"), ye.emissiveIntensity = $.pump * 0.6;
    for (const e of se) e.valveMaterial.color.set(z.on[e.key] ? "#54c697" : "#45565e"), e.valveMaterial.emissiveIntensity = z.on[e.key] ? 0.35 : 0;
    for (const e of fe) {
      const s = Math.max(...e.users.map((n) => $.spin[n]));
      e.mesh.visible = Pe && s > 2e-3, e.material.opacity = Math.min(1, s * 4) * 0.85;
    }
  }, Ae = (e = {}, s = false) => {
    "pump" in e && (z.pump = ze(e.pump, 0, 1));
    for (const { key: r } of se) r in e && (z.on[r] = Me(e[r]));
    const n = $e(z.on);
    ve = n.length === 1 ? n[0] : null;
    for (const { key: r } of se) r !== ve && ($.spin[r] = 0);
    if ("showFlow" in e && (Pe = Me(e.showFlow)), "panelTransparent" in e && (B = Me(e.panelTransparent), _.transparent = B, _.opacity = B ? 0.13 : 1, _.depthWrite = !B, _.side = B ? t.DoubleSide : t.FrontSide, _.needsUpdate = true, Z.traverse((r) => {
      r.material === _ && (r.castShadow = !B, r.receiveShadow = !B, r.renderOrder = B ? 2 : 0);
    }), B ? xe.add("Dinding belakang") : xe.delete("Dinding belakang")), s || d) {
      $.pump = z.pump;
      for (const { key: r } of se) $.spin[r] = be(r);
    }
    Le();
  }, Xe = (e) => {
    const s = ze(e, 0, 0.1), n = 1 - Math.exp(-s * 5);
    $.pump += (z.pump - $.pump) * n, Math.abs(z.pump - $.pump) < 1e-3 && ($.pump = z.pump);
    for (const r of se) {
      const { key: c, axis: m, rotor: o } = r;
      $.spin[c] += (be(c) - $.spin[c]) * n, Math.abs(be(c) - $.spin[c]) < 1e-3 && ($.spin[c] = be(c)), d || (o.rotation[m] -= s * $.spin[c] * wa);
    }
    if (!d && Pe) for (const r of fe) {
      const c = Math.max(...r.users.map((m) => $.spin[m]));
      r.texture.offset.x = (r.texture.offset.x - s * c * 0.65 / Ke) % 1;
    }
    Le();
  }, Je = () => Math.abs($.pump - z.pump) > 1e-3 || se.some(({ key: e }) => Math.abs($.spin[e] - be(e)) > 1e-3 || !d && $.spin[e] > 1e-3), qe = (e, s) => ya.has(e) && s ? [s] : x.get(e) || [];
  let Ce = false;
  const Qe = () => {
    Ce || (Ce = true, p.traverse((e) => {
      e.isInstancedMesh && e.dispose();
    }), M.forEach((e) => e.dispose()), C.forEach((e) => e.dispose()), D.forEach((e) => e.dispose()));
  };
  return Ae({}, true), { root: p, parts: x, pickables: X, groups: K, turbines: se, segments: fe, setState: Ae, tick: Xe, busy: Je, meshesFor: qe, dispose: Qe, dynamicParts: Ye, lowPriorityParts: xe };
}
const Se = { pump: "ctl-pump", pelton: "ctl-pelton", crossFlow: "ctl-crossflow", kaplan: "ctl-kaplan", francis: "ctl-francis" }, va = [{ name: "Cross Flow", chip: true, control: "crossFlow", description: "Rumah kotak paling kiri: runner berbentuk drum dengan sudu melengkung, poros mendatar, bantalan, dan saluran balik. Berputar ketika pompa dan katup Cross Flow aktif." }, { name: "Pelton", chip: true, control: "pelton", description: "Rumah kotak kedua: roda dengan pasangan mangkuk, pembelah di tengah, dan nosel. Berputar ketika pompa dan katup Pelton aktif." }, { name: "Francis", chip: true, control: "francis", description: "Rumah kotak ketiga: runner bersudu melengkung pada poros vertikal, dengan dudukan dan transmisi di bagian atas. Berputar ketika pompa dan katup Francis aktif." }, { name: "Kaplan", chip: true, control: "kaplan", description: "Tabung transparan paling kanan: propeler pada poros vertikal, flensa baut, reducer atas\u2013bawah, dan pipa suplai belakang yang lebih besar. Berputar ketika pompa dan katup Kaplan aktif." }, { name: "Pompa", chip: true, control: "pump", description: "Pompa di dalam bak belakang, lengkap dengan rumah motor, saringan dasar, pegangan, outlet, dan kabel pelampung. Tampilan belakang memperlihatkan posisinya." }, { name: "Reservoir", chip: true, control: null, description: "Bak terbuka di belakang rangka. Empat saluran balik berakhir di dalam bak; pompa mengembalikan air ke jalur suplai. Ketinggian air pada model bersifat ilustratif." }, { name: "Pipa utama", chip: true, control: null, description: "Riser dan manifold di belakang panel, dengan sambungan union serta jalur besar menuju tabung kanan. Jejak aliran muncul hanya pada jalur menuju turbin aktif ketika pompa berjalan." }, { name: "Kabinet kontrol", chip: true, control: null, description: "Kabinet di sisi kiri dengan daun pintu, engsel, kunci, kisi, dan panel HMI yang menghadap ke samping." }, { name: "HMI", control: null, description: "Panel kontrol di sisi luar kabinet. Layar berisi skema ilustratif; lampu hijau menunjukkan pompa aktif. Nilai sensor ditampilkan pada monitoring website." }, { name: "Rumah turbin", control: null, description: "Tiga rumah kotak dan satu tabung transparan. Seluruh rumah tetap terpasang saat rotor dan jalur air diperiksa." }, { name: "Instrumentasi", control: null, description: "Strip konektor, kotak instrumen, sambungan poros, dan jalur kabel mengikuti bentuk yang tampak dalam PDF. Jenis sensor tidak ditetapkan oleh gambar referensi." }, { name: "Permukaan air", control: null, description: "Permukaan air ilustratif di dalam reservoir; bukan pembacaan sensor ketinggian." }, ...[["Cross Flow", "crossFlow"], ["Pelton", "pelton"], ["Francis", "francis"], ["Kaplan", "kaplan"]].map(([t, d]) => ({ name: `Katup ${t}`, control: d, description: `Katup pada jalur ${t}. Indikator hijau berarti katup aktif; air baru divisualisasikan mengalir ketika pompa juga berjalan.` })), { name: "Pipa turbin", control: null, description: "Pipa masuk dan saluran balik tiap rumah, dengan elbow, union, serta lubang tembus panel menuju bak belakang." }, { name: "Rak tengah", control: null, description: "Rel dan penyangga terbuka di bawah keempat rumah turbin, memberi ruang bagi pipa keluaran." }, { name: "Dinding belakang", control: null, description: "Panel kuning dengan lubang masuk dan balik pipa. Dapat dibuat transparan untuk memeriksa komponen di kedua sisi tanpa melepasnya." }, { name: "Rangka", control: null, description: "Rangka logam dengan kaki miring pada sisi, tiang tengah, dan pengikat melintang." }, { name: "Rangka bawah", control: null, description: "Bingkai dasar dengan pelat biru yang menopang rangka, reservoir, dan keseluruhan alat." }, { name: "Roda", control: null, description: "Empat caster dengan ban, hub, garpu, dudukan putar, dan pedal rem." }];
var xa = ["<div", ' class="flex flex-wrap gap-2" role="group" aria-label="Inspeksi alat PLTMH"><button type="button"', '>Dari depan</button><button type="button"', '>Dari belakang</button><button type="button"', '>Panel transparan</button><button type="button"', ">Jejak aliran air</button></div>"], Ma = ["<p", ' class="text-xs leading-relaxed text-gray-500" aria-live="polite"><!--$-->', "<!--/-->Seluruh bagian tetap terpasang; gerak rotor merupakan ilustrasi, bukan pembacaan RPM.</p>"], Sa = ["<p", ' class="mt-3 leading-relaxed">Kelima halaman dipakai bersama untuk menyusun bagian depan, belakang, samping, dan jalur pipa alat yang sama.</p>'], Ia = ["<div", ' class="mt-3 grid gap-3 sm:grid-cols-2">', "</div>"], Fa = ["<p", ' class="mt-3"><a href="/models/pltmh-reference/design-3d-pltmh.pdf" target="_blank" rel="noopener noreferrer" class="font-semibold text-sisgrid underline">Buka PDF lengkap PLTMH</a></p>'], Da = ["<p", ' class="mt-2 leading-relaxed">PDF tidak memuat dimensi atau label jenis turbin. Proporsi, detail sudu, dan pemetaan jenis turbin mengikuti bentuk yang terlihat pada gambar. Data pengukuran tetap berasal dari monitoring alat.</p>'], $a = ["<div", ' class="flex flex-col gap-3"><p class="text-sm leading-relaxed text-gray-600" data-testid="pltmh-assembly-note">Empat rumah turbin, rangka, kabinet kontrol, pipa, pompa, dan bak belakang tersusun sebagai satu alat. Putar model untuk memeriksa seluruh rakitan.</p><!--$-->', "<!--/--><!--$-->", '<!--/--><details class="rounded-xl border border-sisgrid-line bg-sisgrid-bg/40 px-3 py-2 text-xs text-gray-600"><summary class="cursor-pointer font-semibold text-sisgrid focus-visible:outline focus-visible:outline-2 focus-visible:outline-sisgrid">Acuan PDF untuk satu model PLTMH</summary><!--$-->', "<!--/--></details></div>"], Ta = ["<img", ' src="/models/pltmh-reference/page-1.png" alt="Gambar referensi depan dan belakang alat PLTMH dari PDF; gambar statis" class="h-full w-full object-contain p-3">'], _a = ["<figure", ' class="rounded-lg border border-sisgrid-line bg-white p-2"><img src="', '" alt="', '" loading="lazy" class="w-full rounded"><figcaption class="mt-1 font-medium"><!--$-->', "<!--/--> \xB7 halaman <!--$-->", "<!--/--></figcaption></figure>"];
function La(t) {
  const [d, p] = createSignal(false), [x, X] = createSignal(false), [M, C] = createSignal(true), [D, K] = createSignal(false), [J, y] = createSignal("loading"), a = (k) => {
    var _a2, _b;
    ["Pompa", "Reservoir", "Pipa utama", "Permukaan air"].includes(k == null ? void 0 : k.name) || ((_a2 = k == null ? void 0 : k.name) == null ? void 0 : _a2.startsWith("Katup ")) ? p(true) : ae.some((S) => S.name === (k == null ? void 0 : k.name)) && p(false), (_b = t.onSelect) == null ? void 0 : _b.call(t, k);
  }, _ = (k) => `rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid ${k ? "border-sisgrid bg-sisgrid text-white" : "border-sisgrid-line bg-white text-sisgrid hover:bg-sisgrid-bg"}`;
  return ssr($a, ssrHydrationKey(), escape(createComponent(Show, { get when() {
    return J() === "ready";
  }, get children() {
    return [ssr(xa, ssrHydrationKey(), ssrAttribute("class", escape(_(!d()), true), false) + ssrAttribute("aria-pressed", !d(), false), ssrAttribute("class", escape(_(d()), true), false) + ssrAttribute("aria-pressed", escape(d(), true), false), ssrAttribute("class", escape(_(x()), true), false) + ssrAttribute("aria-pressed", escape(x(), true), false), ssrAttribute("class", escape(_(M()), true), false) + ssrAttribute("aria-pressed", escape(M(), true), false)), ssr(Ma, ssrHydrationKey(), M() ? "Jejak biru mengikuti pompa dan satu turbin yang aktif. " : "Jejak aliran disembunyikan. ")];
  } })), escape(createComponent(Gt, { class: "h-[430px] sm:h-[530px]", createModel: Pa, get camera() {
    return d() ? ka : ga;
  }, parts: va, ariaLabel: "Model satu alat PLTMH lengkap berdasarkan lima halaman PDF", get state() {
    return { ...t.state, panelTransparent: x(), showFlow: M() };
  }, onSelect: a, onStatus: y, fallback: () => ssr(Ta, ssrHydrationKey()) })), escape(createComponent(Show, { get when() {
    return D();
  }, get children() {
    return [ssr(Sa, ssrHydrationKey()), ssr(Ia, ssrHydrationKey(), escape(createComponent(For, { each: ha, children: (k) => ssr(_a, ssrHydrationKey(), `/models/pltmh-reference/page-${escape(k.page, true)}.png`, `Acuan PLTMH: ${escape(k.label, true)}`, escape(k.label), escape(k.page)) }))), ssr(Fa, ssrHydrationKey()), ssr(Da, ssrHydrationKey())];
  } })));
}
const Ne = [{ key: "flow", label: "Turbine Water Flow", unit: " m\xB3/s", chartUnit: "m\xB3/s", icon: "drop" }, { key: "voltage", label: "Voltage", unit: " V", chartUnit: "V", icon: "bolt" }, { key: "current", label: "Current", unit: " A", chartUnit: "A", icon: "bolt" }, { key: "pressure", label: "Pressure", unit: " psi/bar", chartUnit: "psi/bar", icon: "gauge" }, { key: "rpm", label: "Turbine Rotation", unit: " RPM", chartUnit: "RPM", icon: "rotate" }, { key: "power", label: "Power", unit: " W", chartUnit: "W", icon: "bolt" }], Aa = "voltage", oe = { field: { pelton: "peltonButton", crossFlow: "crossButton", kaplan: "kaplanButton", francis: "francisButton", turbinWaterFlow: "turbinWaterFlow", pumpStep: "pumpStep", pumpSpeed: "pumpSpeed", pumpWaterFlow: "pumpWaterFlow", pressure: "Pressure", voltage: "voltage", current: "current", rpm: "rpm", flow: "flow" }, command: { pelton: "SOL_PELTON", crossFlow: "SOL_CROSS", kaplan: "SOL_KAPLAN", francis: "SOL_FRANCIS", pumpUp: "PUMP_UP", pumpDown: "PUMP_DOWN", pumpStep: "PUMP_STEP", maxStep: "MAX_STEP", stepMultiply: "STEP_MULTIPLY" } }, Ca = 1e4, Re = 50, U = oe.field;
function Ka() {
  const { payload: t, online: d, readings: p, history: x } = Qt(S.pltmh, (M) => {
    const C = Jt(M[U.voltage]), D = Jt(M[U.current]);
    return { flow: Jt(M[U.flow]), voltage: C, current: D, pressure: Jt(M[U.pressure]), rpm: Jt(M[U.rpm]), power: C * D };
  }), X = createMemo(() => {
    const M = t() || {}, C = Math.min(1, Math.max(0, Jt(M[U.pumpSpeed]) / Ca)), D = { pelton: te(M[U.pelton]), crossFlow: te(M[U.crossFlow]), kaplan: te(M[U.kaplan]), francis: te(M[U.francis]) };
    return { pumpFraction: C, pumpHz: C * Re, turbinesKnown: Object.values(D).every((K) => K !== null), turbines: Object.fromEntries(Object.entries(D).map(([K, J]) => [K, J === true])) };
  });
  return { online: d, device: X, readings: p, history: x };
}
var za = ["<p", ' role="status" class="text-xs leading-relaxed text-amber-800">', "</p>"], Na = ["<div", ' class="font-poppins text-sisgrid-ink animate-in fade-in duration-500 flex flex-col gap-5 px-2 py-5 sm:px-6"><!--$-->', '<!--/--><div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,342px)]"><section class="rounded-3xl border-2 border-sisgrid-line bg-white p-6" aria-labelledby="sim-title"><h2 id="sim-title" class="text-2xl font-bold">Simulator 3D</h2><div class="mt-3">', '</div></section><section class="flex flex-col gap-4 rounded-3xl border-2 border-sisgrid-line bg-white p-6" aria-labelledby="ctl-title"><h2 id="ctl-title" class="text-[26px] font-bold leading-tight">Kontrol PLTMH</h2><p class="flex items-start gap-2 rounded-lg bg-sisgrid-bg px-3 py-2 text-xs leading-snug text-gray-700" role="status" data-testid="mode-note"', '><span class="', '" aria-hidden="true"></span><!--$-->', "<!--/--></p><!--$-->", '<!--/--><p id="pltmh-interlock-note" role="status" class="rounded-lg border border-sisgrid-line bg-sisgrid-bg px-3 py-2 text-xs leading-relaxed text-gray-700" data-testid="pltmh-interlock-note">', "</p><!--$-->", "<!--/--><!--$-->", '<!--/--><button type="button"', ' class="rounded-lg bg-sisgrid-maroon px-4 py-3 text-[15px] font-bold text-white transition hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid-maroon disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100">Reset Simulasi</button></section></div><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"];
const Ie = 10, je = [{ key: "pelton", label: "Pelton", command: oe.command.pelton }, { key: "crossFlow", label: "Cross Flow", command: oe.command.crossFlow }, { key: "kaplan", label: "Kaplan", command: oe.command.kaplan }, { key: "francis", label: "Francis", command: oe.command.francis }];
function ja() {
  const { auth: t } = P(), { command: d$1 } = et(), p = Ka(), [x, X] = createSignal(0), [M, C] = createSignal(ma), [D, K] = createSignal(null), [J, y] = createSignal("");
  let a, _ = true;
  onCleanup(() => {
    _ = false, clearTimeout(a);
  });
  const k = () => p.online() ? p.device().pumpFraction : x() / Ie, S$1 = () => p.online() ? p.device().turbines : M(), q = (g) => S$1()[g], ie = (g) => Ue(S$1(), g, { pending: p.online() && !!D(), known: !p.online() || p.device().turbinesKnown }), u$1 = () => $e(S$1()), h = (g) => {
    var _a2;
    return (_a2 = je.find((I) => I.key === g)) == null ? void 0 : _a2.label;
  }, le = () => p.online() && !p.device().turbinesKnown ? "Menunggu status lengkap keempat turbin dari alat sebelum kontrol dapat digunakan." : p.online() && D() ? `Menunggu konfirmasi ${h(D().key)} ${D().expected ? "menyala" : "mati"}. Kontrol turbin dikunci sementara.` : u$1().length > 1 ? "Alat melaporkan lebih dari satu turbin aktif. Matikan turbin yang tidak digunakan; penambahan turbin dan animasi aliran dihentikan." : u$1().length === 1 ? `${h(u$1()[0])} aktif. Matikan terlebih dahulu untuk memilih jenis turbin lain.` : "Hanya satu jenis turbin dapat menyala. Pilih Pelton, Cross Flow, Kaplan, atau Francis.";
  createEffect(() => {
    !p.online() || !fa(D(), p.device()) || (clearTimeout(a), K(null), y(""));
  });
  const ne = (g) => d$1(S.pltmh, { tag: g, value: "1" }, t().token), de = (g) => {
    p.online() ? ne(g > 0 ? oe.command.pumpUp : oe.command.pumpDown) : X((I) => Math.min(Ie, Math.max(0, I + g)));
  }, Q = async (g) => {
    if (!ie(g.key)) return;
    if (!p.online()) {
      C((Z) => ba(Z, g.key));
      return;
    }
    const I = { key: g.key, expected: !q(g.key) };
    y(""), K(I), a = setTimeout(() => {
      _ && D() === I && y("Konfirmasi belum diterima. Tunggu pembaruan status alat; perintah tidak dikirim ulang secara otomatis.");
    }, 12e3);
    try {
      const Z = await ne(g.command);
      _ && D() === I && (Z == null ? void 0 : Z.error) && (clearTimeout(a), K(null), y("Perintah ditolak server. Status turbin mengikuti data terakhir dari alat."));
    } catch {
      _ && D() === I && y("Pengiriman belum dapat dipastikan. Kontrol turbin menunggu konfirmasi status alat.");
    }
  };
  return ssr(Na, ssrHydrationKey(), escape(createComponent(P$1, { title: "Pembangkit Listrik Tenaga Mikro Hidro", get icon() {
    return createComponent(u, { class: "w-11 h-11 lg:w-14 lg:h-14" });
  } })), escape(createComponent(La, { get state() {
    return { pump: k(), pelton: q("pelton"), crossFlow: q("crossFlow"), kaplan: q("kaplan"), francis: q("francis") };
  }, onSelect: (g) => qt(Se[g == null ? void 0 : g.control]) })), ssrAttribute("data-mode", p.online() ? "alat" : "simulasi", false), `mt-[3px] h-2.5 w-2.5 shrink-0 rounded-full ${p.online() ? "bg-emerald-500" : "bg-gray-400"}`, p.online() ? "Terhubung ke alat. Tombol mengirim perintah ke alat, dan model 3D mengikuti keadaan alat." : "Mode simulasi: alat belum mengirim data. Kontrol hanya mengubah model 3D dan tidak mengirim perintah ke alat.", escape(createComponent(Kt, { get id() {
    return Se.pump;
  }, decreaseLabel: "Kurangi kecepatan pompa", increaseLabel: "Tambah kecepatan pompa", label: "Pump Speed Control", get valueText() {
    return `${(k() * Re).toFixed(2)} Hz`;
  }, get percent() {
    return k() * 100;
  }, get minDisabled() {
    return !p.online() && x() === 0;
  }, get maxDisabled() {
    return !p.online() && x() === Ie;
  }, onDecrease: () => de(-1), onIncrease: () => de(1) })), escape(le()), escape(createComponent(Show, { get when() {
    return p.online() && J();
  }, get children() {
    return ssr(za, ssrHydrationKey(), escape(J()));
  } })), escape(je.map((g) => createComponent(d, { get id() {
    return Se[g.key];
  }, get label() {
    return g.label;
  }, get checked() {
    return q(g.key);
  }, get disabled() {
    return !ie(g.key);
  }, describedBy: "pltmh-interlock-note", onChange: () => Q(g) }))), ssrAttribute("disabled", p.online(), true) + ssrAttribute("title", p.online() ? "Hanya untuk mode simulasi; saat terhubung ke alat, atur lewat tombol di atas" : escape(void 0, true), false), escape(createComponent(Xt, { parameters: Ne, defaultKey: Aa, get readings() {
    return p.readings;
  }, get history() {
    return p.history;
  }, title: "PLTMH Activity", ariaLabel: "Parameter PLTMH", selectId: "pltmh-activity-metric", filePrefix: "pltmh-activity" })), escape(createComponent(Yt, { plant: "pltmh", parameters: Ne })));
}
function Ha() {
  const t = Ie$1(), { auth: d } = P();
  return createComponent(f, { title: "PLTMH", bg: "bg-sisgrid-bg", get children() {
    return d() ? createComponent(ja, {}) : t(void 0);
  } });
}

export { Ha as default };
//# sourceMappingURL=pltmh3.mjs.map
