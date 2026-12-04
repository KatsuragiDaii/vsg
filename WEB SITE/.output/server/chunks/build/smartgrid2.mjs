import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { createSignal, createMemo, createEffect, onCleanup, Show, For, onMount, Index } from 'solid-js';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { P as P$1 } from './PageHeader-D4REBsYq.mjs';
import { P, e as d, o as ot, h as u, m } from '../_/nitro.mjs';
import { T, M, k, l, g, d as d$1, f as f$1, u as u$1, m as m$1, y, b, p } from './smartgrid-DFx68aFs.mjs';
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

var Ge = ["<div", ' class="sg-trend" role="img" aria-label="', '"><div></div></div>'];
function Oe(a) {
  let t, i, r = false;
  const l$1 = () => {
    const o = a.series, y = a.unit;
    i && i.updateOptions({ yaxis: { min: 0, title: { text: y }, labels: { formatter: (s) => l(s, 1) } }, tooltip: { x: { formatter: (s) => `${k(s)} WIB` }, y: { formatter: (s) => `${l(s)} ${y}` } }, series: o }, false, false);
  };
  return createEffect(l$1), onMount(async () => {
    const { default: o } = await import('apexcharts');
    r || (i = new o(t, { chart: { type: "line", height: 270, fontFamily: "Poppins, sans-serif", toolbar: { show: false }, animations: { enabled: false }, zoom: { enabled: false }, parentHeightOffset: 0 }, series: a.series, colors: d$1.map((y) => y.color), stroke: { width: 2.5, curve: "straight" }, markers: { size: 2 }, dataLabels: { enabled: false }, legend: { position: "top", horizontalAlign: "left", fontSize: "14px" }, grid: { borderColor: "#e5ecee" }, xaxis: { type: "datetime", labels: { formatter: (y, s) => k(s) } }, noData: { text: "Menunggu sampel dari alat\u2026" } }), await i.render(), r || l$1());
  }), onCleanup(() => {
    r = true, i == null ? void 0 : i.destroy(), i = null;
  }), ssr(Ge, ssrHydrationKey(), `Grafik keluaran PLTS, PLTMH, PLTB dalam ${escape(a.unit, true)}, waktu WIB`);
}
const ne = Object.freeze({ voltage: [0, 24], resistance: [6, 120], heatmapMax: 24, maxRecords: 30 }), de = Object.freeze(["A", "B", "C"]), re = Object.freeze(de.flatMap((a) => [1, 2, 3].map((t) => Object.freeze({ id: `${a}${t}`, cluster: a, name: `Beban ${a}${t}` })))), Q = Object.freeze(["#2563eb", "#06b6d4", "#22c55e", "#f59e0b", "#ef4444"]), Be = (a, [t, i]) => typeof a == "number" && Number.isFinite(a) && a >= t && a <= i, be = (a) => Be(a, ne.resistance);
function he() {
  return { voltage: 12, powerOn: true, loads: Object.fromEntries(re.map((a, t) => [a.id, { enabled: true, resistance: [12, 24, 48][t % 3] }])) };
}
function ge(a, t) {
  if (typeof t != "number" || !Number.isFinite(t) || t < 0 || t > 655.35) throw new Error("Tegangan pengukuran tidak valid.");
  return Fe({ ...a, powerOn: true, voltage: t }, t);
}
function Fe(a, t) {
  const i = re.map((s) => {
    const u = a.loads[s.id];
    if (!u || !be(u.resistance) || typeof u.enabled != "boolean") throw new Error("Konfigurasi beban tidak valid.");
    const _ = a.powerOn && u.enabled && t > 0, w = u.enabled ? t / u.resistance : 0, T = t * w;
    return { ...s, ...u, energized: _, voltage: u.enabled ? t : 0, current: w, power: T, color: We(T, _) };
  }), r = i.reduce((s, u) => s + u.power, 0), l = i.reduce((s, u) => s + u.current, 0), o = i.reduce((s, u) => s + (u.enabled ? 1 / u.resistance : 0), 0), y = de.map((s) => {
    const u = i.filter((w) => w.cluster === s), _ = u.reduce((w, T) => w + T.power, 0);
    return { id: s, loads: u, power: _, current: u.reduce((w, T) => w + T.current, 0), share: r > 0 ? _ / r * 100 : 0, enabledCount: u.filter((w) => w.enabled).length };
  });
  return { voltage: t, setVoltage: a.voltage, powerOn: a.powerOn, loads: i, clusters: y, totalPower: r, totalCurrent: l, equivalentResistance: o > 0 ? 1 / o : null, energizedCount: i.filter((s) => s.energized).length };
}
function We(a, t = true) {
  if (!t) return "#64748b";
  const r = Math.max(0, Math.min(1, Number.isFinite(a) ? a / ne.heatmapMax : 0)) * (Q.length - 1), l = Math.min(Q.length - 2, Math.floor(r)), o = parseInt(Q[l].slice(1), 16), y = parseInt(Q[l + 1].slice(1), 16), s = (u) => Math.round((o >> u & 255) + ((y >> u & 255) - (o >> u & 255)) * (r - l));
  return "#" + [s(16), s(8), s(0)].map((u) => u.toString(16).padStart(2, "0")).join("");
}
function Ne(a) {
  const t = new a.Group();
  t.name = "Virtual parallel load bank";
  const i = [], r = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), o = (x) => new a.MeshLambertMaterial({ color: x }), y = o("#284655"), s = o("#8aa8b8"), u = o("#132f3d"), _ = o("#edf4f2"), w = o("#c88954"), T = new a.BoxGeometry(1, 1, 1), H = new a.CylinderGeometry(1, 1, 1, 8), b = (x, m, c, A) => {
    const S = new a.Mesh(T, A);
    return S.position.set(...m), S.scale.set(...c), x.add(S), S;
  }, V = (x, m, c) => {
    const A = new a.BufferGeometry().setFromPoints(m.map((B) => new a.Vector3(...B))), S = new a.Line(A, new a.LineBasicMaterial({ color: c, linewidth: 2 }));
    return x.add(S), S;
  };
  b(t, [0, 0.12, 0], [10.4, 0.24, 6.5], y), b(t, [0, 0.255, 0], [10.1, 0.03, 6.2], u), b(t, [0, 0.36, 2.7], [9.3, 0.1, 0.1], w), b(t, [0, 0.36, 2.95], [9.3, 0.1, 0.1], s);
  for (const [x, m] of ["A", "B", "C"].entries()) {
    const c = (x - 1) * 3.25;
    b(t, [c, 0.32, -0.2], [3, 0.1, 5.1], y);
    const A = c - 1.23, S = c + 1.23;
    V(t, [[A, 0.44, 2.7], [A, 0.44, -2.3]], "#d8996b"), V(t, [[S, 0.44, 2.95], [S, 0.44, -2.3]], "#8eb8cc");
    const B = new a.Object3D();
    B.position.set(c, 2.1, -2.95), t.add(B), l.set(m, B);
    for (const [f, k] of re.filter((h) => h.cluster === m).entries()) {
      const h = -1.6 + f * 1.48, L = new a.Group();
      L.name = k.id, L.position.set(c, 0.4, h), t.add(L), b(L, [0, 0.07, 0], [2.12, 0.14, 1.05], s), b(L, [0, 0.2, 0], [1.92, 0.15, 0.88], u);
      const C = new a.MeshBasicMaterial({ color: "#64748b" }), G = b(L, [0, 0.43, 0], [1.55, 0.35, 0.65], C);
      for (let P = 0; P < 6; P++) b(L, [0, 0.64, -0.28 + P * 0.112], [1.55, 0.08, 0.035], C);
      for (const P of [-1, 1]) {
        b(L, [P * 0.88, 0.43, 0], [0.19, 0.28, 0.7], _);
        const j = new a.Mesh(H, w);
        j.position.set(P * 0.95, 0.65, 0), j.scale.set(0.075, 0.18, 0.075), L.add(j);
        const K = V(t, [[P < 0 ? A : S, 0.44, h], [c + P * 0.95, 0.44, h], [c + P * 0.95, 1.05, h]], P < 0 ? "#d8996b" : "#8eb8cc");
        K.userData.loadId = k.id, K.userData.terminal = P < 0 ? "positive" : "return";
      }
      const z = b(L, [0.9, 0.26, 0.42], [0.12, 0.07, 0.12], new a.MeshBasicMaterial({ color: "#64748b" })), F = new a.LineSegments(new a.EdgesGeometry(new a.BoxGeometry(2.2, 0.8, 1.13)), new a.LineBasicMaterial({ color: "#f7fafc", linewidth: 2 }));
      F.position.y = 0.38, F.visible = false, L.add(F), L.traverse((P) => {
        P.isMesh && (P.userData.loadId = k.id, i.push(P));
      });
      const W = new a.Object3D();
      W.position.set(0, 0.93, 0), L.add(W), l.set(k.id, W), r.set(k.id, { group: L, resistor: G, heatMaterial: C, indicator: z, outline: F });
    }
  }
  let N = false;
  return { root: t, pickables: i, loads: r, anchors: l, setState(x, m) {
    for (const c of x.loads) {
      const A = r.get(c.id);
      A && (A.heatMaterial.color.set(c.color), A.indicator.material.color.set(c.energized ? "#7ce6be" : "#64748b"), A.outline.visible = c.id === m);
    }
  }, dispose() {
    if (N) return;
    N = true;
    const x = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
    t.traverse((c) => {
      c.geometry && x.add(c.geometry), c.material && m.add(c.material);
    }), x.forEach((c) => c.dispose()), m.forEach((c) => c.dispose());
  } };
}
var ze = ["<div", ' class="vg-scene-message">Memuat model 3D\u2026</div>'], Re = ["<span", ' class="vg-bus-label">VOUT ACUAN \xB7 <!--$-->', "<!--/--> V</span>"], je = ["<p", ' class="vg-scene-warning" role="status">', "</p>"], Ue = ["<div", ' class="vg-scene-wrap"><div class="vg-scene-toolbar"><span>Model bank beban 3D</span><div role="group" aria-label="Kamera simulasi"><button type="button"', '>Perspektif</button><button type="button"', '>Atas</button><button type="button"', ' aria-label="Perbesar model">+</button><button type="button"', ' aria-label="Perkecil model">\u2212</button></div></div><div class="vg-scene" aria-label="Simulasi 3D tiga cluster dengan sembilan beban resistif" role="group"><!--$-->', "<!--/--><!--$-->", "<!--/--></div><!--$-->", '<!--/--><p class="vg-scene-hint">Seret untuk memutar \xB7 gulir atau cubit untuk zoom \xB7 pilih beban untuk mengatur resistansi.</p></div>'], Ke = ["<span", ' class="vg-cluster-label">CLUSTER <!--$-->', "<!--/--></span>"], Ee = ["<button", ' type="button" class="', '" aria-label="', '"', "><strong>", "</strong><span><!--$-->", "<!--/--> W</span></button>"];
function qe(a) {
  let t, i, r = false, l$1;
  const o = /* @__PURE__ */ new Map(), [y, s] = createSignal("loading"), [u, _] = createSignal("perspective"), [w, T] = createSignal("");
  createEffect(() => {
    const b = a.result, V = a.selected;
    y() === "ready" && (i.model.setState(b, V), i.draw());
  }), onCleanup(() => {
    r = true, l$1 == null ? void 0 : l$1();
  }), onMount(async () => {
    var _a, _b;
    let b, V, N, x, m, c = () => {
    }, A = 0;
    l$1 = () => {
      var _a2;
      cancelAnimationFrame(A), N == null ? void 0 : N.disconnect(), c(), V == null ? void 0 : V.dispose(), x == null ? void 0 : x.dispose(), (_a2 = b == null ? void 0 : b.dispose) == null ? void 0 : _a2.call(b), m == null ? void 0 : m.remove();
    };
    try {
      const [S, { OrbitControls: B }] = await Promise.all([import('three'), import('three/examples/jsm/controls/OrbitControls.js')]);
      if (r) return;
      try {
        b = new S.WebGLRenderer({ antialias: true, alpha: false });
      } catch {
        const { SVGRenderer: n } = await import('three/examples/jsm/renderers/SVGRenderer.js');
        if (r) return;
        b = new n(), b.setPrecision(2);
      }
      if (r) {
        (_a = b.dispose) == null ? void 0 : _a.call(b);
        return;
      }
      b.setClearColor("#102b39"), (_b = b.setPixelRatio) == null ? void 0 : _b.call(b, Math.min(window.devicePixelRatio || 1, 2)), m = b.domElement, m.setAttribute("aria-hidden", "true"), m.style.display = "block", m.style.touchAction = "none", t.prepend(m);
      const f = new S.Scene();
      f.add(new S.AmbientLight("#ffffff", 1.2));
      const k = new S.DirectionalLight("#ffffff", 2.1);
      k.position.set(-5, 12, 10), f.add(k);
      const h = new S.OrthographicCamera(-7, 7, 5, -5, 0.1, 100);
      h.position.set(5, 10, 13), V = new B(h, m), V.target.set(0, 0.25, 0), V.enableDamping = false, V.enablePan = false, V.minZoom = 0.7, V.maxZoom = 2.5, V.minPolarAngle = 0.01, V.maxPolarAngle = Math.PI * 0.45, V.update(), x = Ne(S), f.add(x.root), x.setState(a.result, a.selected);
      const L = new S.Vector3(), C = () => {
        if (A = 0, !r) {
          b.render(f, h);
          for (const [M, n] of x.anchors) {
            const I = o.get(M);
            if (!I) continue;
            n.getWorldPosition(L).project(h);
            const R = (L.x * 0.5 + 0.5) * t.clientWidth, Y = (-L.y * 0.5 + 0.5) * t.clientHeight;
            I.style.transform = `translate(${R}px,${Y}px) translate(-50%,-100%)`, I.style.visibility = Math.abs(L.x) > 1.08 || Math.abs(L.y) > 1.08 || L.z > 1 ? "hidden" : "visible";
          }
        }
      }, G = () => {
        !A && !r && (A = requestAnimationFrame(C));
      }, z = () => {
        const M = Math.max(1, t.clientWidth), n = Math.max(1, t.clientHeight), I = M / n, R = Math.max(9, 13 / I);
        h.left = -R * I / 2, h.right = R * I / 2, h.top = R / 2, h.bottom = -R / 2, h.updateProjectionMatrix(), b.setSize(M, n), G();
      }, F = new S.Raycaster(), W = new S.Vector2();
      let P = null;
      const j = (M) => {
        P = M.isPrimary === false ? null : { x: M.clientX, y: M.clientY, id: M.pointerId };
      }, K = (M) => {
        if (!P || M.pointerId !== P.id || Math.hypot(M.clientX - P.x, M.clientY - P.y) > 5) {
          P = null;
          return;
        }
        P = null;
        const n = m.getBoundingClientRect();
        W.set((M.clientX - n.left) / n.width * 2 - 1, -(M.clientY - n.top) / n.height * 2 + 1), F.setFromCamera(W, h);
        const I = F.intersectObjects(x.pickables, false)[0];
        I && a.onSelect(I.object.userData.loadId);
      }, X = () => {
        P = null;
      }, J = (M) => {
        M.preventDefault(), T("Tampilan 3D terhenti. Kontrol dan perhitungan tetap tersedia; muat ulang halaman untuk membuka model kembali.");
      };
      m.addEventListener("pointerdown", j), m.addEventListener("pointerup", K), m.addEventListener("pointercancel", X), m.addEventListener("webglcontextlost", J), V.addEventListener("change", G), c = () => {
        m.removeEventListener("pointerdown", j), m.removeEventListener("pointerup", K), m.removeEventListener("pointercancel", X), m.removeEventListener("webglcontextlost", J), V.removeEventListener("change", G);
      }, N = new ResizeObserver(z), N.observe(t), i = { model: x, draw: G, camera(M) {
        _(M), h.position.set(...M === "top" ? [0, 16, 0.15] : [5, 10, 13]), h.zoom = 1, h.updateProjectionMatrix(), V.target.set(0, 0.25, 0), V.update(), G();
      }, zoom(M) {
        h.zoom = Math.min(2.5, Math.max(0.7, h.zoom * M)), h.updateProjectionMatrix(), G();
      } }, t.clientWidth < 400, s("ready"), z();
    } catch {
      l$1(), s("error"), T("Tampilan 3D belum dapat dimuat. Pilih beban melalui kartu cluster; perhitungan virtual tetap berjalan.");
    }
  });
  const H = (b) => a.result.loads.find((V) => V.id === b);
  return ssr(Ue, ssrHydrationKey(), ssrAttribute("disabled", y() !== "ready", true) + ssrAttribute("aria-pressed", escape(u(), true) === "perspective", false), ssrAttribute("disabled", y() !== "ready", true) + ssrAttribute("aria-pressed", escape(u(), true) === "top", false), ssrAttribute("disabled", y() !== "ready", true), ssrAttribute("disabled", y() !== "ready", true), escape(createComponent(Show, { get when() {
    return y() === "loading";
  }, get children() {
    return ssr(ze, ssrHydrationKey());
  } })), escape(createComponent(Show, { get when() {
    return y() === "ready";
  }, get children() {
    return [createComponent(For, { each: de, children: (b) => ssr(Ke, ssrHydrationKey(), escape(b)) }), createComponent(For, { each: re, children: (b) => {
      var _a;
      return ssr(Ee, ssrHydrationKey(), `vg-load-label ${a.selected === b.id ? "is-selected" : ""}`, `Pilih beban ${escape(b.id, true)} pada model 3D`, ssrAttribute("aria-pressed", escape(a.selected, true) === escape(b.id, true), false), escape(b.id), escape(l((_a = H(b.id)) == null ? void 0 : _a.power, 1)));
    } }), ssr(Re, ssrHydrationKey(), escape(l(a.result.voltage, 2)))];
  } })), escape(createComponent(Show, { get when() {
    return w();
  }, get children() {
    return ssr(je, ssrHydrationKey(), escape(w()));
  } })));
}
function He(a, t, i = 0, r = "") {
  var _a;
  const l = (y) => ({ ready: false, reason: y, sourceId: t, name: g(t), voltage: null });
  if (r) return l("Koneksi API terputus. Praktikum menunggu data alat terbaru.");
  if (!a) return l("Menunggu koneksi dan pembacaan alat.");
  if (!a.configured) return l("Koneksi Smart Grid belum dikonfigurasi pada server.");
  if (!a.connected) return l("Koneksi alat terputus. Praktikum dihentikan sementara.");
  if (a.telemetryError) return l("Data alat tidak valid. Menunggu paket pengukuran yang valid.");
  if (!y(a, i)) return l("Data alat sudah kedaluwarsa. Menunggu pembacaan baru.");
  if (![0, 1, 2].includes(t)) return l("Pilih pembangkit ONLINE sebagai acuan tegangan aktual.");
  const o = (_a = a.snapshot.sources) == null ? void 0 : _a.find((y) => y.id === t);
  return !o || ![0, 1, 2].includes(o.status) ? l("Status pembangkit acuan belum valid.") : o.status !== 1 ? l(`${g(t)} ${o.status === 2 ? "FAULT" : "OFF"}. Praktikum menunggu sumber ONLINE.`) : a.snapshot.overloadSource === t ? l(`${g(t)} melaporkan overload. Praktikum dihentikan sementara.`) : typeof o.vout != "number" || !Number.isFinite(o.vout) || o.vout < 0 || o.vout > 655.35 ? l("Pengukuran Vout tidak valid.") : { ready: true, reason: "Terhubung ke pengukuran alat", sourceId: t, name: g(t), voltage: o.vout, source: { ...o }, receivedAt: a.snapshot.receivedAt, sequence: a.snapshot.sequence, targetVoltage: a.snapshot.targetVoltage };
}
function Xe(a, t) {
  if (t.ready) return { ...ge(a, t.voltage), available: true };
  const i = ge(a || he(), 0), r = i.loads.map((l) => ({ ...l, voltage: null, current: null, power: null }));
  return { ...i, available: false, voltage: null, setVoltage: null, totalCurrent: null, totalPower: null, energizedCount: null, loads: r, clusters: i.clusters.map((l) => ({ ...l, current: null, power: null, share: null, loads: r.filter((o) => o.cluster === l.id) })) };
}
var Ye = ["<p", ' class="vg-small">Batas 30 percobaan tercapai. Unduh CSV sebelum menghapus catatan untuk memulai sesi baru.</p>'], Ze = ["<div", ' class="sg-table-scroll" tabindex="0" aria-label="Hasil percobaan virtual"><table><thead><tr><th>Percobaan / WIB</th><th>Acuan / Vout (V)</th><th>A (W)</th><th>B (W)</th><th>C (W)</th><th>Total (A)</th><th>Total (W)</th></tr></thead><tbody>', "</tbody></table></div>"], Je = ["<div", ' class="vg-record-footer"><span>CSV menyertakan sumber, waktu telemetri, Vout aktual, dan hasil perhitungan 9 beban. Unduh sebelum meninggalkan halaman.</span><button type="button" class="sg-secondary">Hapus catatan sesi</button></div>'], Qe = ["<section", ' class="vg-lab" aria-labelledby="vg-title"><div class="vg-intro"><div><span class="vg-eyebrow">PRAKTIKUM TERHUBUNG</span><h2 id="vg-title">Heatmap daya \xB7 3 cluster, 9 beban</h2><p>Beban simulasi mengikuti tegangan keluaran aktual pembangkit yang Anda pilih.</p></div><span class="', '">', '</span></div><div class="vg-topology-note">Vout pembangkit terpilih menjadi acuan bersama sembilan beban paralel. Arus dan daya beban adalah hasil perhitungan, bukan pembacaan sensor beban.</div><div class="', '" role="status"><!--$-->', "<!--/--><!--$-->", '<!--/--></div><div class="vg-workbench"><div class="vg-visual"><!--$-->', '<!--/--><div class="vg-legend"><div><strong>Heatmap daya listrik (W)</strong><span>Abu-abu: tanpa daya atau data tidak tersedia</span></div><div class="vg-gradient"></div><div class="vg-legend-ticks"><span>0</span><span>6</span><span>12</span><span>18</span><span>\u226524 W</span></div><p>Warna menunjukkan daya, bukan suhu. Daya \u226524 W memakai warna tertinggi; angka tetap menunjukkan hasil sebenarnya.</p></div></div><aside class="vg-editor" aria-label="Pengaturan praktikum virtual"><div class="vg-reference"><h3>Acuan dari alat</h3><label for="vg-reference">Tegangan keluaran aktual</label><select id="vg-reference"', '><option value="">Pilih pembangkit</option><!--$-->', '<!--/--></select><div class="vg-actual"><strong>', '</strong><span>V</span></div><p class="vg-small">Nilai diperbarui dari sensor. Tegangan acuan tidak dapat diketik di simulasi.</p><p class="vg-small">Vout ini bukan pengukuran bus beban gabungan. Pilih sumber sesuai percobaan.</p></div><div class="vg-selected"><span class="vg-eyebrow">BEBAN TERPILIH</span><div class="vg-editor-heading"><h3>Cluster <!--$-->', "<!--/--> \xB7 <!--$-->", '<!--/--></h3><button type="button"', ' role="switch" aria-label="', '"', ' class="', '">', '</button></div><div class="vg-input-row"><label for="vg-resistance">Resistansi (\u03A9)</label><input id="vg-resistance"', ' type="number" min="6" max="120" step="0.1" inputmode="decimal"', ' aria-describedby="vg-resistance-help"></div><input class="vg-range"', ' type="range" min="6" max="120" step="0.1"', ' aria-label="', '"><p id="vg-resistance-help"', ">", '</p><dl class="vg-load-readings"><div><dt>Tegangan model</dt><dd><!--$-->', "<!--/--> <small>V</small></dd></div><div><dt>Arus hitung</dt><dd><!--$-->", "<!--/--> <small>A</small></dd></div><div><dt>Daya hitung</dt><dd><!--$-->", '<!--/--> <small>W</small></dd></div></dl></div><div class="vg-formula"><strong>I = V / R &nbsp; \xB7 &nbsp; P = V\xB2 / R</strong><p>Pada tegangan tetap, resistansi lebih kecil menghasilkan arus dan daya lebih besar.</p></div></aside></div><div class="vg-summary"><div><span>Vout acuan aktual</span><strong><!--$-->', "<!--/--> <small>V</small></strong></div><div><span>Total arus hitung</span><strong><!--$-->", "<!--/--> <small>A</small></strong></div><div><span>Total daya hitung</span><strong><!--$-->", "<!--/--> <small>W</small></strong></div><div><span>Beban dialiri daya</span><strong><!--$-->", '<!--/--><small> / 9</small></strong></div></div><div class="vg-presets"><span>Skenario cepat</span><div role="group" aria-label="Skenario praktikum virtual"><button type="button"', '>Seimbang</button><button type="button"', '>Cluster A dominan</button><button type="button"', '>Semua beban OFF</button></div><p>Skenario hanya mengubah resistor simulasi. Tegangan selalu mengikuti Vout alat; simulasi tidak menambah beban fisik.</p></div><div class="vg-clusters">', '</div><details class="vg-guide"><summary>Panduan praktikum virtual</summary><ol><li>Pastikan alat terhubung dan pilih pembangkit ONLINE sebagai acuan Vout. Pilih skenario Seimbang.</li><li>Pilih beban A1, ubah resistansinya dari 12 \u03A9 menjadi 24 \u03A9. Amati arus, daya, dan warna heatmap.</li><li>Pengelola dapat mengirim target 5\u201324 V melalui kontrol alat di halaman ini. Amati perubahan Vout aktual; heatmap mengikuti hasil ukur, bukan angka target yang baru dikirim.</li><li>Matikan satu beban. Bandingkan perhitungan arus total. Perubahan Vout alat juga akan memengaruhi cabang lain.</li><li>Gunakan skenario Cluster A dominan, catat hasil, lalu bandingkan distribusi daya dengan skenario Seimbang.</li></ol><p>Model memakai resistor ideal paralel: tanpa rugi kabel, perubahan resistansi akibat suhu, penurunan tegangan sumber, atau batas kapasitas pembangkit. Beban OFF merupakan cabang terbuka. Resistansi dan sakelar ini hanya milik model. Koneksi putus, data kedaluwarsa, sumber OFF/FAULT, atau overload sumber acuan menghentikan praktikum; data kosong ditampilkan sebagai \u2014. Pengaturan beban dipertahankan dan perhitungan dilanjutkan ketika data valid kembali.</p></details><section class="vg-records" aria-labelledby="vg-record-heading"><div class="vg-record-heading"><div><h3 id="vg-record-heading">Catatan percobaan</h3><p>Disimpan selama sesi halaman ini \xB7 maksimum 30 percobaan</p></div><button type="button" class="sg-secondary"', '>Unduh CSV percobaan</button></div><div class="vg-record-form"><label for="vg-trial-name">Nama percobaan</label><input id="vg-trial-name"', ' maxlength="80" placeholder="', '"><button type="button" class="sg-primary"', ">Catat hasil</button></div><!--$-->", '<!--/--><p class="vg-small" role="status">', "</p><!--$-->", "<!--/--></section></section>"], ea = ["<option", "><!--$-->", "<!--/--> \xB7 Vout</option>"], aa = ["<article", ' class="vg-cluster-card" aria-label="', '"><header><div><h3>Cluster <!--$-->', "<!--/--></h3><p><!--$-->", "<!--/--> A \xB7 <!--$-->", "<!--/-->% dari total daya</p></div><strong><!--$-->", '<!--/--> <small>W</small></strong></header><div class="vg-share-track"><span style="', '"></span></div><!--$-->', '<!--/--><button class="vg-cluster-toggle" type="button"', "><!--$-->", "<!--/--> semua beban <!--$-->", "<!--/--></button></article>"], ta = ["<div", ' class="', '"><button class="vg-load-select" type="button" aria-label="', '"', '><span class="vg-swatch" style="', '"></span><span><strong>', "</strong><small><!--$-->", '<!--/--> \u03A9</small></span><span class="vg-load-power"><!--$-->', '<!--/--> W</span></button><button type="button"', ' role="switch" aria-label="', '"', ' class="', '">', "</button></div>"], na = ["<p", ' class="vg-record-empty">Belum ada catatan. Atur beban, lalu pilih Catat hasil untuk menyimpan titik pengamatan.</p>'], sa = ["<tr", "><th><!--$-->", "<!--/--><small>", "</small></th><td><!--$-->", "<!--/--><small><!--$-->", "<!--/--> V \xB7 data <!--$-->", "<!--/--></small></td><!--$-->", "<!--/--><td>", "</td><td>", "</td></tr>"], ra = ["<td", ">", "</td>"];
function ia(a) {
  var _a, _b;
  const [t, i] = createSignal(he()), [r, l$1] = createSignal("A1"), [o, y] = createSignal("12"), [s, u] = createSignal(null), _ = createMemo(() => He(a.state, s(), a.elapsedMs, a.error)), w = () => _().ready, [T, H] = createSignal([]), [b, V] = createSignal(""), [N, x] = createSignal(""), m = createMemo(() => Xe(t(), _())), c = () => m().loads.find((f) => f.id === r()), A = () => o().trim() !== "" && be(Number(o())), S = () => w() && A(), B = createMemo(() => t().loads[r()].resistance);
  return createEffect(() => {
    r(), y(String(B()));
  }), ssr(Qe, ssrHydrationKey(), `vg-virtual-badge ${w() ? "" : "vg-paused"}`, w() ? "Mengikuti alat" : "Praktikum dijeda", `vg-connection ${w() ? "is-live" : "is-paused"}`, escape(_().reason), w() ? ` \xB7 ${escape(_().name)} \xB7 ${escape(k(_().receivedAt))} WIB` : " Pengaturan beban dan pencatatan dikunci.", escape(createComponent(qe, { get result() {
    return m();
  }, get selected() {
    return r();
  }, onSelect: l$1 })), ssrAttribute("value", (_a = escape(s(), true)) != null ? _a : "", false), escape(createComponent(For, { each: d$1, children: (f) => ssr(ea, ssrHydrationKey() + ssrAttribute("value", escape(f.id, true), false), escape(f.name)) })), escape(l(_().voltage, 2)), escape(c().cluster), escape(r()), ssrAttribute("disabled", !w(), true), `Sakelar beban terpilih ${escape(r(), true)}`, ssrAttribute("aria-checked", escape(c().enabled, true), false), `vg-switch ${c().enabled ? "is-on" : ""}`, c().enabled ? "ON" : "OFF", ssrAttribute("disabled", !w(), true), ssrAttribute("value", escape(o(), true), false) + ssrAttribute("aria-invalid", !A(), false), ssrAttribute("disabled", !w(), true), ssrAttribute("value", escape(c().resistance, true), false), `Slider resistansi ${escape(r(), true)}`, ssrAttribute("class", A() ? "vg-small" : "vg-invalid", false), A() ? "6\u2013120 \u03A9 \xB7 pilih beban melalui model atau kartu cluster" : "Masukkan 6\u2013120 \u03A9. Perhitungan memakai nilai valid terakhir.", escape(l(c().voltage, 1)), escape(l(c().current, 3)), escape(l(c().power, 2)), escape(l(m().voltage, 1)), escape(l(m().totalCurrent, 3)), escape(l(m().totalPower, 2)), (_b = escape(m().energizedCount)) != null ? _b : "\u2014", ssrAttribute("disabled", !w(), true), ssrAttribute("disabled", !w(), true), ssrAttribute("disabled", !w(), true), escape(createComponent(Index, { get each() {
    return m().clusters;
  }, children: (f) => {
    var _a2;
    return ssr(aa, ssrHydrationKey(), `Kontrol Cluster ${escape(f().id, true)}`, escape(f().id), escape(l(f().current, 3)), escape(l(f().share, 1)), escape(l(f().power, 2)), `width:${(_a2 = escape(f().share, true)) != null ? _a2 : 0}%`, escape(createComponent(Index, { get each() {
      return f().loads;
    }, children: (k) => ssr(ta, ssrHydrationKey(), `vg-load-row ${r() === k().id ? "is-selected" : ""}`, `Atur beban ${escape(k().id, true)}`, ssrAttribute("aria-pressed", escape(r(), true) === escape(k().id, true), false), "background:" + escape(k().color, true), escape(k().id), escape(l(k().resistance, 1)), escape(l(k().power, 2)), ssrAttribute("disabled", !w(), true), `Sakelar beban ${escape(k().id, true)}`, ssrAttribute("aria-checked", escape(k().enabled, true), false), `vg-switch ${k().enabled ? "is-on" : ""}`, k().enabled ? "ON" : "OFF") })), ssrAttribute("disabled", !w(), true), f().enabledCount === 3 ? "Matikan" : "Aktifkan", escape(f().id));
  } })), ssrAttribute("disabled", !T().length, true), ssrAttribute("value", escape(b(), true), false), `Percobaan ${escape(T().length, true) + 1}`, ssrAttribute("disabled", !S() || T().length >= ne.maxRecords, true), escape(createComponent(Show, { get when() {
    return T().length >= ne.maxRecords;
  }, get children() {
    return ssr(Ye, ssrHydrationKey());
  } })), escape(N()), escape(createComponent(Show, { get when() {
    return T().length;
  }, get fallback() {
    return ssr(na, ssrHydrationKey());
  }, get children() {
    return [ssr(Ze, ssrHydrationKey(), escape(createComponent(For, { get each() {
      return T();
    }, children: (f) => ssr(sa, ssrHydrationKey(), escape(f.label), escape(k(f.at)), escape(f.reference.name), escape(l(f.voltage, 2)), escape(k(f.reference.receivedAt)), escape(createComponent(For, { get each() {
      return f.clusters;
    }, children: (k) => ssr(ra, ssrHydrationKey(), escape(l(k.power, 2))) })), escape(l(f.totalCurrent, 3)), escape(l(f.totalPower, 2))) }))), ssr(Je, ssrHydrationKey())];
  } })));
}
async function le(a, t, i, r) {
  const l = new AbortController(), o = () => l.abort();
  (r == null ? void 0 : r.aborted) && l.abort(), r == null ? void 0 : r.addEventListener("abort", o, { once: true });
  const y = setTimeout(o, 7e3);
  try {
    const s = await fetch(`undefined/smartgrid/${a}`, { method: i ? "POST" : "GET", cache: "no-store", signal: l.signal, headers: { Authorization: t, ...i ? { "Content-Type": "application/json" } : {} }, ...i ? { body: JSON.stringify(i) } : {} }), u = await s.json().catch(() => null);
    if (!s.ok || !u) throw new Error((u == null ? void 0 : u.message) || "Layanan Smart Grid tidak dapat diakses.");
    return u;
  } catch (s) {
    throw s.name === "AbortError" ? new Error("Permintaan melewati batas waktu atau dibatalkan.") : s instanceof TypeError ? new Error("Tidak dapat terhubung ke API Smart Grid. Periksa koneksi server.") : s;
  } finally {
    clearTimeout(y), r == null ? void 0 : r.removeEventListener("abort", o);
  }
}
const la = { state: (a, t) => le("state", a, void 0, t), target: (a, t, i) => le("target", a, { voltage: t }, i), reset: (a, t, i) => le("reset", a, { sourceId: t }, i) };
var oa = ["<div", ' class="sg-reading"><dt>', "</dt><dd><!--$-->", "<!--/--> <small>", "</small></dd></div>"], da = ["<div", ' class="sg-intro"><p>Monitoring alat, kontrol tegangan, dan praktikum 3D dalam satu koneksi.</p><span class="', '"><i></i><!--$-->', "<!--/--></span></div>"], ua = ["<div", ' class="sg-notice sg-error" role="alert">', "</div>"], ca = ["<div", ' class="sg-notice">Koneksi Smart Grid belum dikonfigurasi. Atur topik telemetri dan perintah pada server sesuai ESP32 atau gateway.</div>'], ga = ["<div", ' class="sg-notice sg-error" role="alert"><!--$-->', "<!--/--> Kontrol dinonaktifkan sampai data valid diterima.</div>"], pa = ["<div", ' class="sg-notice">Data terakhir: <!--$-->', "<!--/--> WIB. Nilai di bawah belum diperbarui; kontrol menunggu telemetri aktif.</div>"], ma = ["<p", ' class="sg-notice">Akun praktikan dapat memantau alat dan mengatur beban simulasi. Pengiriman target tegangan serta reset alat dilakukan pengelola praktikum.</p>'], ba = ["<p", ' class="sg-inline-error" role="alert">', "</p>"], ha = ["<div", ' class="', '" role="status"><strong>', "</strong><span>", "</span></div>"], va = ["<section", ' class="sg-regulation" aria-labelledby="sg-target-heading"><div class="sg-control"><span class="sg-eyebrow">KONTROL TEGANGAN GLOBAL</span><h2 id="sg-target-heading">Satu target, tiga pembangkit</h2><p>Atur setpoint keluaran konverter menuju beban. Tegangan aktual setiap pembangkit ditampilkan pada Vout.</p><form><div class="sg-target-row"><label for="sg-voltage">Target baru <span>(V DC)</span></label><input id="sg-voltage" type="number" inputmode="decimal"', ' step="0.01"', "", ' aria-describedby="sg-voltage-help"', '></div><input type="range" class="sg-slider" aria-label="Atur target tegangan global"', ' step="0.1"', "", '><div class="sg-range-labels"><span><!--$-->', "<!--/--> V</span><span>Maksimum <!--$-->", '<!--/--> V</span></div><div class="sg-action-row"><button type="submit" class="sg-primary"', ">", '</button><span id="sg-voltage-help">', "</span></div></form><!--$-->", "<!--/--><!--$-->", '<!--/--></div><aside class="sg-confirmed"><span class="sg-eyebrow">TARGET TERBACA DI ALAT</span><div class="sg-target-number"><!--$-->', "<!--/--> <span>V</span></div><p>", '</p><div class="sg-limit"><span>Batas pengaturan website</span><strong>24 V DC</strong></div><p class="sg-explain">Setpoint adalah target pengaturan. Vout menunjukkan hasil pengukuran aktual.</p></aside></section>'], ka = ["<div", ' class="sg-section-heading"><h2>Keluaran pembangkit</h2><span>', "</span></div>"], fa = ["<div", ' class="sg-sources">', "</div>"], ya = ["<p", ' class="sg-footnote">\xB9 Daya dihitung dari Vout \xD7 Iout. Tegangan ketiga pembangkit tidak dijumlahkan.</p>'], wa = ["<section", ' class="sg-sharing" aria-labelledby="sg-sharing-heading"><div><h2 id="sg-sharing-heading">Pembagian beban</h2><p>Indikator dan rekomendasi dari alat.</p></div><div><span>Pembangkit overload</span><strong', ">", "</strong></div><div><span>Saran donor</span><strong>", '</strong></div><p class="sg-sharing-note">Rekomendasi donor ditampilkan dari ESP32; perpindahan beban tidak diperintahkan oleh halaman ini.</p></section>'], $a = ["<section", ' class="sg-card"><div class="sg-section-heading"><div><h2>Tren keluaran</h2><p>Sampel setiap 5 detik selama halaman dibuka \xB7 maksimum 180 sampel \xB7 WIB</p></div><div class="sg-tabs" role="group" aria-label="Parameter grafik">', "</div></div><!--$-->", "<!--/--></section>"], Aa = ["<details", ' class="sg-card sg-details"><summary>Parameter PID dan proteksi <span>Hanya baca</span></summary><p>Nilai dibaca dari register ESP32. Perubahan tuning dan batas proteksi belum tersedia di halaman ini.</p><div class="sg-table-scroll" tabindex="0" aria-label="Tabel PID dan proteksi"><table><thead><tr><th>Pembangkit</th><th>Kp</th><th>Ki</th><th>Kd</th><th>OVP (V)</th><th>OCP (A)</th></tr></thead><tbody>', "</tbody></table></div></details>"], Pa = ["<details", ' class="sg-card sg-details"><summary>Referensi panel alat <span>HMI dan cluster beban</span></summary><div class="sg-reference"><img src="/images/smartgrid-panel.webp" alt="Referensi panel Smart Grid: HMI, indikator PLTS, PLTMH, PLTB, serta Cluster A, B, dan C" width="266" height="320" loading="lazy"><div><h3>Panel HMI Smart Grid</h3><p>Urutan pembangkit mengikuti panel: PLTS, PLTMH, lalu PLTB. Warna lampu pada foto merupakan referensi fisik, bukan status telemetri saat ini.</p><p>Sembilan beban pada heatmap merupakan simulasi yang memakai Vout pembangkit sebagai acuan aktual. Register alat belum memuat sensor bus beban atau kontrol tiap resistor; perubahan resistansi dan sakelar model tidak mengubah beban fisik.</p></div></div></details>'], Sa = ["<div", ' class="sg-page font-poppins"><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"], Ma = ["<div", ' class="sg-notice sg-error">Akun ini belum memiliki akses praktikum Smart Grid.</div>'], Va = ["<article", ' class="sg-source" style="', '"><header><span class="sg-source-icon">', "</span><div><h3>", "</h3><p>", '</p></div><span class="', '">', '</span></header><div class="sg-vout"><span>Tegangan keluaran \xB7 Vout</span><strong><!--$-->', '<!--/--> <small>V</small></strong></div><dl class="sg-readings"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></dl><footer><span>", '</span><button type="button" class="sg-secondary" aria-label="', '"', ">Reset FAULT</button></footer></article>"], La = ["<button", ' type="button"', ">", "</button>"], Ta = ["<div", ' class="sg-empty">Grafik akan muncul setelah sampel pertama diterima dari alat.</div>'], xa = ["<tr", "><th>", "</th><td>", "</td><td>", "</td><td>", "</td><td>", "</td><td>", "</td></tr>"];
function Ca(a) {
  return a.id === 1 ? createComponent(ot, { class: "w-7 h-7" }) : a.id === 0 ? createComponent(u, { class: "w-7 h-7" }) : createComponent(m, { class: "w-7 h-7" });
}
function ee(a) {
  var _a;
  return ssr(oa, ssrHydrationKey(), escape(a.label), escape(l(a.value, (_a = a.digits) != null ? _a : 2)), escape(a.unit));
}
function Na() {
  const { auth: a } = P(), [t, i] = createSignal(null), [r, l$1] = createSignal(0), [o, y$1] = createSignal(Date.now()), [s, u] = createSignal(""), [_, w] = createSignal(""), [T$1, H] = createSignal("12.00"), [b$1, V] = createSignal(false), [N, x] = createSignal(false), [m, c] = createSignal([]), [A, S] = createSignal("vout"), B = () => {
    var _a;
    return u$1((_a = a()) == null ? void 0 : _a.role);
  }, f$2 = () => {
    var _a;
    return m$1((_a = a()) == null ? void 0 : _a.role);
  }, k$1 = () => {
    var _a;
    return (_a = t()) == null ? void 0 : _a.snapshot;
  }, h = () => !s() && y(t(), o() - r()), L = () => {
    var _a;
    return N() || b((_a = t()) == null ? void 0 : _a.command);
  }, C = (n) => {
    var _a;
    return (_a = k$1()) == null ? void 0 : _a.sources.find((I) => I.id === n);
  }, G = () => {
    var _a, _b;
    return (_b = (_a = t()) == null ? void 0 : _a.limits.minVoltage) != null ? _b : 5;
  }, z = () => {
    var _a, _b;
    return (_b = (_a = t()) == null ? void 0 : _a.limits.maxVoltage) != null ? _b : 24;
  }, F = () => p(T$1(), G(), z()), W = () => B() && h() && !L(), P$2 = () => {
    var _a;
    return Number(T$1()) === ((_a = k$1()) == null ? void 0 : _a.targetVoltage);
  }, j = createMemo(() => T(m(), A())), K = () => ({ vout: "V", iout: "A", power: "W" })[A()];
  let X = 0;
  const J = (n, I = Date.now()) => {
    (!t() || n.serverTime >= t().serverTime) && (i(n), l$1(I), y$1(Date.now()), !b$1() && n.snapshot && H(n.snapshot.targetVoltage.toFixed(2)));
  };
  createEffect(() => {
    var _a;
    const n = (_a = a()) == null ? void 0 : _a.token;
    if (!n || !f$2()) return;
    const I = ++X, R = new AbortController();
    let Y = false, ie = false;
    const ue = async () => {
      if (!Y) {
        Y = true;
        try {
          const Z = Date.now(), ye = await la.state(n, R.signal);
          ie || (J(ye, Z), u(""));
        } catch (Z) {
          ie || u(Z.message);
        } finally {
          Y = false;
        }
      }
    };
    ue();
    const ve = setInterval(ue, 2e3), ke = setInterval(() => y$1(Date.now()), 500), fe = setInterval(() => c((Z) => M(Z, k$1(), h(), Date.now())), 5e3);
    onCleanup(() => {
      ie = true, R.abort(), clearInterval(ve), clearInterval(ke), clearInterval(fe), X === I && (X++, i(null), c([]), x(false));
    });
  });
  const M$1 = () => s() ? "API tidak terhubung" : t() ? t().configured ? t().telemetryError ? "Data tidak valid" : h() ? "Telemetri aktif" : "Menunggu telemetri" : "Belum dikonfigurasi" : "Memuat status\u2026";
  return createComponent(f, { bg: "bg-sisgrid-bg", get children() {
    return ssr(Sa, ssrHydrationKey(), escape(createComponent(P$1, { title: "Smart Grid", get icon() {
      return createComponent(d, { class: "w-12 h-12" });
    } })), escape(createComponent(Show, { get when() {
      return f$2();
    }, get fallback() {
      return ssr(Ma, ssrHydrationKey());
    }, get children() {
      var _a, _b, _c, _d, _e2, _f, _g;
      return [ssr(da, ssrHydrationKey(), `sg-pill ${h() ? "sg-online" : "sg-neutral"}`, escape(M$1())), createComponent(Show, { get when() {
        return s();
      }, get children() {
        return ssr(ua, ssrHydrationKey(), escape(s()));
      } }), createComponent(Show, { get when() {
        return t() && !t().configured;
      }, get children() {
        return ssr(ca, ssrHydrationKey());
      } }), createComponent(Show, { get when() {
        var _a2;
        return (_a2 = t()) == null ? void 0 : _a2.telemetryError;
      }, get children() {
        return ssr(ga, ssrHydrationKey(), escape(t().telemetryError));
      } }), createComponent(Show, { get when() {
        return k$1() && !h();
      }, get children() {
        return ssr(pa, ssrHydrationKey(), escape(k(k$1().receivedAt)));
      } }), createComponent(Show, { get when() {
        return !B();
      }, get children() {
        return ssr(ma, ssrHydrationKey());
      } }), ssr(va, ssrHydrationKey(), ssrAttribute("min", escape(G(), true), false) + ssrAttribute("max", escape(z(), true), false), ssrAttribute("value", escape(T$1(), true), false), ssrAttribute("disabled", !W(), true), ssrAttribute("aria-invalid", !F(), false), ssrAttribute("min", escape(G(), true), false) + ssrAttribute("max", escape(z(), true), false), ssrAttribute("value", F() ? escape(Number(T$1()), true) : escape(G(), true), false), ssrAttribute("disabled", !W(), true), escape(G()), escape(z()), ssrAttribute("disabled", !W() || !F() || P$2(), true), L() ? "Menunggu konfirmasi\u2026" : "Terapkan tegangan", F() ? h() ? "Perubahan dikirim setelah tombol ditekan." : "Kontrol tersedia bagi pengelola saat telemetri aktif." : `Masukkan ${escape(G())}\u2013${escape(z())} V, maksimal 2 desimal.`, escape(createComponent(Show, { get when() {
        return _();
      }, get children() {
        return ssr(ba, ssrHydrationKey(), escape(_()));
      } })), escape(createComponent(Show, { get when() {
        var _a2;
        return (_a2 = t()) == null ? void 0 : _a2.command;
      }, get children() {
        return ssr(ha, ssrHydrationKey(), `sg-command sg-command-${escape(t().command.status, true)}`, t().command.kind === "target" ? `Target ${escape(l(t().command.value / 100))} V` : `Reset FAULT ${escape(g(t().command.value))}`, escape(t().command.message));
      } })), escape(l((_a = k$1()) == null ? void 0 : _a.targetVoltage)), h() ? "Pembacaan ESP32 aktif" : "Menunggu data terbaru"), createComponent(ia, { get state() {
        return t();
      }, get elapsedMs() {
        return o() - r();
      }, get fetchedAt() {
        return r();
      }, get error() {
        return s();
      } }), ssr(ka, ssrHydrationKey(), k$1() ? `Pembaruan ${escape(k(k$1().receivedAt))} WIB` : "Belum ada pembacaan alat"), ssr(fa, ssrHydrationKey(), escape(createComponent(For, { each: d$1, children: (n) => {
        var _a2, _b2, _c2, _d2, _e3, _f2, _g2;
        return ssr(Va, ssrHydrationKey(), "--source-color:" + escape(n.color, true), escape(createComponent(Ca, { get id() {
          return n.id;
        } })), escape(n.name), escape(n.type), `sg-pill ${h() && ((_a2 = C(n.id)) == null ? void 0 : _a2.status) === 1 ? "sg-online" : ((_b2 = C(n.id)) == null ? void 0 : _b2.status) === 2 && h() ? "sg-fault" : "sg-neutral"}`, h() ? escape(f$1((_c2 = C(n.id)) == null ? void 0 : _c2.status)) : "\u2014", escape(l((_d2 = C(n.id)) == null ? void 0 : _d2.vout)), escape(createComponent(ee, { label: "Tegangan masuk", get value() {
          var _a3;
          return (_a3 = C(n.id)) == null ? void 0 : _a3.vin;
        }, unit: "V" })), escape(createComponent(ee, { label: "Arus keluaran", get value() {
          var _a3;
          return (_a3 = C(n.id)) == null ? void 0 : _a3.iout;
        }, unit: "A", digits: 3 })), escape(createComponent(ee, { label: "Daya keluaran\xB9", get value() {
          var _a3;
          return (_a3 = C(n.id)) == null ? void 0 : _a3.power;
        }, unit: "W" })), escape(createComponent(ee, { label: "Efisiensi", get value() {
          var _a3;
          return (_a3 = C(n.id)) == null ? void 0 : _a3.efficiency;
        }, unit: "%" })), h() ? ((_e3 = C(n.id)) == null ? void 0 : _e3.status) === 2 ? "FAULT terdeteksi" : ((_f2 = C(n.id)) == null ? void 0 : _f2.status) === 1 ? "Konverter online" : "Konverter OFF" : "Status belum terkonfirmasi", `Reset FAULT ${escape(n.name, true)}`, ssrAttribute("disabled", !W() || ((_g2 = C(n.id)) == null ? void 0 : _g2.status) !== 2, true));
      } }))), ssr(ya, ssrHydrationKey()), ssr(wa, ssrHydrationKey(), ssrAttribute("class", h() && ((_b = k$1()) == null ? void 0 : _b.overloadSource) !== 99 ? "sg-alert-text" : "", false), h() ? ((_c = k$1()) == null ? void 0 : _c.overloadSource) === 99 ? "Tidak ada overload" : escape(g((_d = k$1()) == null ? void 0 : _d.overloadSource)) : "Belum diketahui", h() ? ((_e2 = k$1()) == null ? void 0 : _e2.suggestedDonor) === 99 ? "Tidak ada saran" : ((_f = k$1()) == null ? void 0 : _f.suggestedDonor) === 88 ? "Semua pembangkit penuh" : escape(g((_g = k$1()) == null ? void 0 : _g.suggestedDonor)) : "Belum diketahui"), ssr($a, ssrHydrationKey(), escape(createComponent(For, { each: [["vout", "Tegangan"], ["iout", "Arus"], ["power", "Daya"]], children: ([n, I]) => ssr(La, ssrHydrationKey(), ssrAttribute("aria-pressed", escape(A(), true) === escape(n, true), false) + ssrAttribute("class", A() === n ? "is-selected" : "", false), escape(I)) })), escape(createComponent(Show, { get when() {
        return m().some((n) => !n.gap);
      }, get fallback() {
        return ssr(Ta, ssrHydrationKey());
      }, get children() {
        return createComponent(Oe, { get series() {
          return j();
        }, get unit() {
          return K();
        } });
      } }))), ssr(Aa, ssrHydrationKey(), escape(createComponent(For, { each: d$1, children: (n) => {
        var _a2, _b2, _c2, _d2, _e3;
        return ssr(xa, ssrHydrationKey(), escape(n.name), escape(l((_a2 = C(n.id)) == null ? void 0 : _a2.kp, 1)), escape(l((_b2 = C(n.id)) == null ? void 0 : _b2.ki, 1)), escape(l((_c2 = C(n.id)) == null ? void 0 : _c2.kd, 1)), escape(l((_d2 = C(n.id)) == null ? void 0 : _d2.ovp)), escape(l((_e3 = C(n.id)) == null ? void 0 : _e3.ocp, 3)));
      } }))), ssr(Pa, ssrHydrationKey())];
    } })));
  } });
}

export { Na as default };
//# sourceMappingURL=smartgrid2.mjs.map
