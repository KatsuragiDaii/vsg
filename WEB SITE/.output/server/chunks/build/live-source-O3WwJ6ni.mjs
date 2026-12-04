import { ssr, ssrHydrationKey, escape, ssrAttribute, createComponent } from 'solid-js/web';
import { createSignal, createMemo, For, createEffect, onCleanup, Show, onMount, batch } from 'solid-js';
import { k as kt$1, _ as _t$1, j as gt$1, P, M as Mt$1, l as it$1, T, g as et } from '../_/nitro.mjs';

var it = ["<div", ' class="absolute inset-0 grid place-items-center text-sm font-medium text-sisgrid" role="status">Memuat model 3D\u2026</div>'], nt = ["<div", ' class="absolute inset-0 flex flex-col"><div class="relative min-h-0 flex-1">', '</div><p class="px-3 pb-2 pt-1 text-center text-xs text-gray-600" data-testid="sim3d-fallback-note">Browser ini tidak mendukung WebGL, jadi yang tampil gambar statis (tidak bisa diputar atau diklik).</p></div>'], rt = ["<div", ' class="absolute right-3 top-3 flex flex-col gap-2"><button type="button"', ' title="Kembali ke tampilan awal" aria-label="Kembali ke tampilan awal">', '</button><button type="button" class="', '" title="Putar otomatis" aria-label="Putar otomatis"', ">", "</button></div>"], lt = ["<div", ' role="group" aria-label="Pilih bagian simulator" class="flex flex-wrap gap-2">', "</div>"], ot = ["<p", ' class="min-h-[2.75rem] text-sm text-gray-700" aria-live="polite" data-testid="part-info">', "</p>"], dt = ["<div", ' class="flex w-full flex-col gap-3 font-poppins"><div class="', '"><div class="absolute inset-0" data-testid="sim3d-host"></div><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--><div aria-hidden="true" data-testid="part-label" class="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-md bg-sisgrid px-2.5 py-1 text-xs font-semibold text-white shadow-md" style="', '"><!--$-->', '<!--/--><span class="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 bg-sisgrid"></span></div></div><!--$-->', "<!--/--></div>"], ct = ["<button", ' type="button"', ' class="', '">', "</button>"], ut = ["<span", ' class="text-gray-500">Seret untuk memutar, scroll atau cubit untuk zoom, klik bagian model untuk melihat namanya.</span>'], mt = ["<span", ' class="font-bold text-sisgrid">Dipilih: <!--$-->', "<!--/--></span>"], bt = ["<span", "> \u2014 <!--$-->", "<!--/--></span>"];
const gt = 5, He = (e, i, n) => Math.min(n, Math.max(i, e)), ge = (e) => {
  for (let i = e; i; i = i.parent) if (!i.visible) return false;
  return true;
};
function Gt(e) {
  var _a;
  let i, n, g = null;
  const [p, u] = createSignal("loading"), [w, y] = createSignal(null), [T, _] = createSignal(false);
  createEffect(() => {
    var _a2;
    return (_a2 = e.onStatus) == null ? void 0 : _a2.call(e, p());
  });
  const Z = (s) => {
    var _a2;
    return (_a2 = e.parts) == null ? void 0 : _a2.find((H) => H.name === s);
  }, z = () => {
    var _a2;
    return w() ? (_a2 = Z(w())) != null ? _a2 : { name: w() } : null;
  };
  let k = null, M = false;
  onCleanup(() => {
    M = true, k == null ? void 0 : k();
  }), createEffect(() => {
    const s = e.state;
    p() === "ready" && g.model.setState(s);
  }), createEffect(() => {
    const s = e.camera;
    p() === "ready" && g.setCamera(s);
  }), onMount(async () => {
    var _a2, _b, _c;
    let s, H;
    try {
      [s, { OrbitControls: H }] = await Promise.all([import('three'), import('three/examples/jsm/controls/OrbitControls.js')]);
    } catch (a) {
      console.error("Gagal memuat Three.js", a), u("fallback");
      return;
    }
    if (M) return;
    const N = (_b = (_a2 = window.matchMedia) == null ? void 0 : _a2.call(window, "(prefers-reduced-motion: reduce)").matches) != null ? _b : false;
    let L;
    try {
      L = new s.WebGLRenderer({ antialias: true, alpha: true });
    } catch (a) {
      console.warn("WebGL tidak tersedia, memakai tampilan cadangan", a), u("fallback");
      return;
    }
    L.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)), L.shadowMap.enabled = true, L.setClearColor(0, 0);
    const l = L.domElement;
    l.className = "block h-full w-full", l.setAttribute("role", "img"), l.setAttribute("aria-label", `${(_c = e.ariaLabel) != null ? _c : "Model 3D simulator"}. Pilih bagiannya lewat tombol di bawah model, atau klik langsung pada model.`), i.appendChild(l);
    const B = new s.Scene(), v = new s.PerspectiveCamera(34, 1, 0.1, 100);
    v.position.set(...e.camera.position);
    const m = new H(v, l);
    m.target.set(...e.camera.target), m.enableDamping = !N, m.minDistance = 2.5, m.maxDistance = 10, m.maxPolarAngle = Math.PI / 2 + 0.1, m.autoRotateSpeed = 1.5, m.update(), B.add(new s.HemisphereLight("#ffffff", "#849da9", 2.8));
    const U = new s.DirectionalLight("#ffffff", 3);
    U.position.set(3, 7, 4), U.castShadow = true, U.shadow.mapSize.set(2048, 2048), Object.assign(U.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }), U.shadow.normalBias = 0.03, B.add(U);
    const ee = new s.Mesh(new s.PlaneGeometry(200, 200), new s.ShadowMaterial({ opacity: 0.12 }));
    ee.rotation.x = -Math.PI / 2, ee.receiveShadow = true, B.add(ee);
    const A = new s.GridHelper(12, 40, "#c9d8d9", "#dbe5e5");
    A.position.y = -5e-3, A.material.transparent = true, A.material.opacity = 0.42, B.add(A);
    const S = e.createModel(s, { reducedMotion: N });
    B.add(S.root), S.setState(e.state, true);
    const P = new s.Group();
    P.visible = false;
    const X = new s.BoxGeometry(1, 1, 1), de = new s.MeshBasicMaterial({ color: "#00a3b8", transparent: true, opacity: 0.14, depthWrite: false }), ce = new s.EdgesGeometry(X), R = new s.LineBasicMaterial({ color: "#007c8e", depthTest: false }), x = new s.LineSegments(ce, R);
    x.renderOrder = 999, P.add(new s.Mesh(X, de), x), B.add(P);
    const C = new s.Box3(), Y = new s.Vector3(), q = new s.Vector3(), te = new s.Vector3();
    let E = null, J = [], $ = true, ae = true, D = null, O = 0, xe = performance.now();
    const ve = () => {
      C.makeEmpty();
      for (const a of J) a.userData.noBounds || !ge(a) || (a.updateWorldMatrix(true, false), C.expandByObject(a));
      if (C.isEmpty()) {
        P.visible = false;
        return;
      }
      C.getCenter(Y), C.getSize(q), P.position.copy(Y), P.scale.set(Math.max(q.x, 0.02) + 0.04, Math.max(q.y, 0.02) + 0.04, Math.max(q.z, 0.02) + 0.04), P.visible = true;
    }, je = () => {
      if (!E || !n) return;
      const a = i.clientWidth, b = i.clientHeight;
      if (te.set(Y.x, C.max.y + 0.03, Y.z).project(v), te.z > 1 || a < 10) {
        n.style.visibility = "hidden";
        return;
      }
      const h = He((te.x * 0.5 + 0.5) * a, 84, Math.max(84, a - 84)), G = He((-te.y * 0.5 + 0.5) * b, 46, Math.max(46, b - 10));
      n.style.visibility = "visible", n.style.transform = `translate3d(${h.toFixed(1)}px, ${G.toFixed(1)}px, 0) translate(-50%, calc(-100% - 10px))`;
    }, we = () => {
      var _a3;
      E && (((_a3 = S.dynamicParts) == null ? void 0 : _a3.has(E)) && ve(), je()), L.render(B, v), $ = false;
    }, ue = () => {
      var _a3;
      E !== null && (E = null, J = [], P.visible = false, y(null), (_a3 = e.onSelect) == null ? void 0 : _a3.call(e, null), $ = true);
    }, ye = (a, b) => {
      var _a3, _b2;
      E = a, J = S.meshesFor(a, b), ve(), y(a), (_b2 = e.onSelect) == null ? void 0 : _b2.call(e, (_a3 = Z(a)) != null ? _a3 : { name: a, control: null }), $ = true;
    }, $e = new s.Raycaster(), ke = new s.Vector2(), Me = (a, b) => {
      var _a3, _b2, _c2;
      const h = l.getBoundingClientRect();
      ke.set((a - h.left) / h.width * 2 - 1, -((b - h.top) / h.height) * 2 + 1), $e.setFromCamera(ke, v);
      const G = $e.intersectObjects(S.pickables.filter(ge), false);
      return (_c2 = (_b2 = (_a3 = G.find((ie) => {
        var _a4;
        return !((_a4 = S.lowPriorityParts) == null ? void 0 : _a4.has(ie.object.userData.partName));
      })) != null ? _a3 : G[0]) == null ? void 0 : _b2.object) != null ? _c2 : null;
    }, F = /* @__PURE__ */ new Map();
    let me = false;
    const Le = (a) => {
      F.size === 0 ? me = false : me = true, F.set(a.pointerId, { x: a.clientX, y: a.clientY }), D = null, l.style.cursor = "grabbing";
    }, Se = (a) => {
      const b = F.get(a.pointerId);
      if (F.delete(a.pointerId), F.size === 0 && (l.style.cursor = "grab"), !b || me || F.size > 0 || a.button !== 0 || Math.hypot(a.clientX - b.x, a.clientY - b.y) > gt) return;
      const h = Me(a.clientX, a.clientY);
      h ? ye(h.userData.partName, h) : ue();
    }, Ce = (a) => {
      F.delete(a.pointerId), F.size === 0 && (l.style.cursor = "grab");
    };
    let se = null;
    const De = (a) => {
      se = a.pointerType === "mouse" && F.size === 0 ? { x: a.clientX, y: a.clientY } : null;
    }, Ee = () => {
      se = null;
    };
    l.addEventListener("pointerdown", Le), l.addEventListener("pointerup", Se), l.addEventListener("pointercancel", Ce), l.addEventListener("pointermove", De), l.addEventListener("pointerleave", Ee), m.addEventListener("change", () => $ = true), l.style.cursor = "grab";
    const Ie = () => {
      const a = i.clientWidth, b = i.clientHeight;
      if (L.setSize(a, b, false), v.aspect = a / b, v.updateProjectionMatrix(), W.fit) {
        const h = Q.distanceTo(j);
        ze();
        const G = Q.distanceTo(j) / h;
        v.position.sub(m.target).multiplyScalar(G).add(m.target), D = null, m.update();
      }
      we();
    }, Pe = new ResizeObserver(Ie);
    Pe.observe(i);
    const Te = new IntersectionObserver(([a]) => {
      ae = a.isIntersecting, ae && ($ = true);
    });
    Te.observe(i);
    const _e = (a) => a.preventDefault(), Be = () => $ = true;
    l.addEventListener("webglcontextlost", _e), l.addEventListener("webglcontextrestored", Be);
    let W = e.camera;
    const Q = new s.Vector3(...e.camera.position), j = new s.Vector3(...e.camera.target), ze = () => {
      if (Q.set(...W.position), j.set(...W.target), !W.fit) return;
      const a = new s.Box3();
      if (W.bounds ? (a.min.set(...W.bounds[0]), a.max.set(...W.bounds[1])) : (S.root.updateMatrixWorld(true), S.root.traverse((le) => {
        le.isMesh && ge(le) && a.expandByObject(le);
      })), a.isEmpty()) return;
      const b = Q.clone().sub(j).normalize(), h = new s.Vector3(0, 1, 0).cross(b).normalize(), G = b.clone().cross(h), Ve = Math.tan(s.MathUtils.degToRad(v.fov / 2));
      let ie = m.minDistance;
      for (const le of [a.min.x, a.max.x]) for (const Ke of [a.min.y, a.max.y]) for (const Xe of [a.min.z, a.max.z]) {
        const be = new s.Vector3(le, Ke, Xe).sub(j), Ye = Math.max(Math.abs(be.dot(h)) / v.aspect, Math.abs(be.dot(G)));
        ie = Math.max(ie, be.dot(b) + Ye * 1.16 / Ve);
      }
      Q.copy(j).addScaledVector(b, ie), m.maxDistance = Math.max(10, ie * 2);
    }, Ae = () => {
      m.enableDamping = false, m.update(), m.enableDamping = !N;
    }, Re = () => {
      if (Ae(), N) {
        v.position.copy(Q), m.target.copy(j), m.update(), $ = true;
        return;
      }
      D = { t: 0, fromPosition: v.position.clone(), fromTarget: m.target.clone() };
    }, Oe = (a) => {
      m.autoRotate = a, a || Ae(), _(a), $ = true;
    }, Ge = (a) => {
      W = a, ue(), Oe(false), ze(), Re();
    }, Fe = (a) => {
      O = requestAnimationFrame(Fe);
      const b = Math.min((a - xe) / 1e3, 0.05);
      if (xe = a, !!ae) {
        if (D) {
          D.t = Math.min(1, D.t + b / 0.6);
          const h = 1 - Math.pow(1 - D.t, 3);
          v.position.lerpVectors(D.fromPosition, Q, h), m.target.lerpVectors(D.fromTarget, j, h), D.t >= 1 && (D = null), $ = true;
        }
        m.update(b), S.busy() && (S.tick(b, a / 1e3), $ = true), se && (l.style.cursor = Me(se.x, se.y) ? "pointer" : "grab", se = null), $ && we();
      }
    };
    O = requestAnimationFrame(Fe), g = { model: S, select: ye, clear: ue, resetCamera: Re, setAutoRotate: Oe, setCamera: Ge }, Ie(), u("ready"), k = () => {
      cancelAnimationFrame(O), Pe.disconnect(), Te.disconnect(), l.removeEventListener("pointerdown", Le), l.removeEventListener("pointerup", Se), l.removeEventListener("pointercancel", Ce), l.removeEventListener("pointermove", De), l.removeEventListener("pointerleave", Ee), l.removeEventListener("webglcontextlost", _e), l.removeEventListener("webglcontextrestored", Be), m.dispose(), S.dispose(), ee.geometry.dispose(), ee.material.dispose(), A.geometry.dispose(), A.material.dispose(), X.dispose(), ce.dispose(), de.dispose(), R.dispose(), L.dispose(), L.forceContextLoss(), l.remove(), g = null;
    };
  });
  const V = "grid h-9 w-9 place-items-center rounded-full border border-sisgrid-line bg-white/90 text-sisgrid shadow-sm transition hover:bg-sisgrid hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid";
  return ssr(dt, ssrHydrationKey(), `relative w-full overflow-hidden rounded-2xl border border-sisgrid-line bg-gradient-to-b from-white to-[#eef4f5] ${(_a = escape(e.class, true)) != null ? _a : "h-[380px]"}`, escape(createComponent(Show, { get when() {
    return p() === "loading";
  }, get children() {
    return ssr(it, ssrHydrationKey());
  } })), escape(createComponent(Show, { get when() {
    return p() === "fallback";
  }, get children() {
    var _a2;
    return ssr(nt, ssrHydrationKey(), escape((_a2 = e.fallback) == null ? void 0 : _a2.call(e)));
  } })), escape(createComponent(Show, { get when() {
    return p() === "ready";
  }, get children() {
    return ssr(rt, ssrHydrationKey(), ssrAttribute("class", escape(V, true), false), escape(createComponent(Mt$1, { class: "h-5 w-5" })), `${escape(V, true)} ${T() ? "!bg-sisgrid !text-white" : ""}`, ssrAttribute("aria-pressed", escape(T(), true), false), escape(createComponent(it$1, { class: "h-5 w-5" })));
  } })), "display:" + (w() ? "block" : "none"), escape(w()), escape(createComponent(Show, { get when() {
    return p() === "ready";
  }, get children() {
    return [ssr(lt, ssrHydrationKey(), escape(createComponent(For, { get each() {
      var _a2;
      return ((_a2 = e.parts) != null ? _a2 : []).filter((s) => s.chip);
    }, children: (s) => ssr(ct, ssrHydrationKey(), ssrAttribute("aria-pressed", escape(w(), true) === escape(s.name, true), false), `rounded-full border-2 border-sisgrid px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid ${w() === s.name ? "bg-sisgrid text-white" : "bg-white text-sisgrid hover:bg-sisgrid/10"}`, escape(s.name)) }))), ssr(ot, ssrHydrationKey(), escape(createComponent(Show, { get when() {
      return z();
    }, get fallback() {
      return ssr(ut, ssrHydrationKey());
    }, children: (s) => [ssr(mt, ssrHydrationKey(), escape(s().name)), createComponent(Show, { get when() {
      return s().description;
    }, get children() {
      return ssr(bt, ssrHydrationKey(), escape(s().description));
    } })] })))];
  } })));
}
var ft = ["<div", ' class="rounded-lg bg-sisgrid px-4 py-3 font-poppins text-white" data-control-box><p class="text-center text-[15px] font-bold">', '</p><div class="mt-2 flex items-center justify-between gap-3"><button type="button"', "", '><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg></button><p class="text-center text-2xl font-bold tabular-nums" aria-live="polite" data-testid="pump-value">', "</p><button", ' type="button"', "", '><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"></path></svg></button></div><div class="mt-3 h-1.5 overflow-hidden rounded-full bg-white/25" aria-hidden="true"><div class="h-full rounded-full bg-emerald-400 transition-[width]" style="', '"></div></div></div>'];
function Kt(e) {
  var _a, _b;
  const i = "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-sisgrid transition hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white";
  return ssr(ft, ssrHydrationKey(), escape(e.label), ssrAttribute("class", escape(i, true), false) + ssrAttribute("aria-label", (_a = escape(e.decreaseLabel, true)) != null ? _a : "Kurangi kecepatan", false), ssrAttribute("disabled", e.minDisabled, true), escape(e.valueText), ssrAttribute("id", escape(e.id, true), false), ssrAttribute("class", escape(i, true), false) + ssrAttribute("aria-label", (_b = escape(e.increaseLabel, true)) != null ? _b : "Tambah kecepatan", false), ssrAttribute("disabled", e.maxDisabled, true), `width:${escape(e.percent, true)}%`);
}
var pt = ["<div", ' class="relative overflow-hidden rounded-2xl border border-sisgrid-line bg-white px-5 py-4 font-poppins"><span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sisgrid-ghost" aria-hidden="true">', '</span><p class="relative text-[15px] sm:text-[17px] font-medium leading-snug text-sisgrid">', '</p><p class="relative mt-1 text-[28px] sm:text-[34px] xl:text-[40px] font-bold leading-none tabular-nums text-sisgrid-ink"><!--$-->', "<!--/--><span", ">", "</span></p></div>"];
function ht(e) {
  return ssr(pt, ssrHydrationKey(), escape(e.icon), escape(e.label), escape(e.value), ssrAttribute("class", String(e.unit).trim().length > 3 ? "text-[0.5em] font-semibold" : "", false), escape(e.unit));
}
var xt = ["<div", ' class="w-full" role="img" aria-label="', '"><div></div></div>'];
function vt(e) {
  let i, n, g = false, p;
  const u = () => {
    const w = e.series, y = e.name, T = e.unit;
    n && (T !== p && (p = T, n.updateOptions({ tooltip: { y: { formatter: (_) => `${_} ${T}` } } }, false, false)), n.updateSeries([{ name: y, data: w }]));
  };
  return createEffect(u), onMount(async () => {
    const { default: w } = await import('apexcharts');
    g || (n = new w(i, { chart: { type: "line", height: e.height || 200, fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif", background: "transparent", toolbar: { show: false }, zoom: { enabled: false }, parentHeightOffset: 0, animations: { enabled: true, easing: "linear", dynamicAnimation: { speed: 800 } } }, series: [{ name: e.name, data: e.series }], colors: ["#004d5c"], stroke: { curve: "smooth", width: 2.5 }, markers: { size: 3, strokeWidth: 0, hover: { sizeOffset: 2 } }, dataLabels: { enabled: false }, legend: { show: false }, grid: { borderColor: "#e5e5e5", xaxis: { lines: { show: false } }, yaxis: { lines: { show: true } }, padding: { left: 8, right: 12 } }, xaxis: { type: "datetime", labels: { datetimeUTC: false, format: "HH:mm:ss", style: { colors: "#6b7f85", fontSize: "11px" } }, axisBorder: { show: true, color: "#004d5c" }, axisTicks: { show: false }, tooltip: { enabled: false } }, yaxis: { min: 0, tickAmount: 4, axisBorder: { show: true, color: "#004d5c" }, labels: { formatter: (y) => y == null ? "" : Number(y).toFixed(1), style: { colors: "#6b7f85", fontSize: "11px" } } }, tooltip: { x: { format: "HH:mm:ss" }, y: { formatter: (y) => `${y} ${e.unit}` } } }), p = e.unit, await n.render(), u());
  }), onCleanup(() => {
    g = true, n && n.destroy();
  }), ssr(xt, ssrHydrationKey(), `Grafik ${escape(e.name, true)} terhadap waktu`);
}
var wt = ["<section", ' class="flex flex-col gap-4"', '><div class="grid grid-cols-2 gap-4 lg:grid-cols-3">', '</div><div class="rounded-2xl border border-sisgrid-line bg-white px-5 py-4 font-poppins"><div class="flex flex-wrap items-center justify-between gap-3"><h2 class="text-lg font-bold text-sisgrid-ink">', '</h2><div class="flex items-center gap-2"><button type="button"', ' class="inline-flex items-center gap-1.5 rounded-md border border-sisgrid px-3 py-1.5 text-xs font-semibold text-sisgrid transition-colors hover:bg-sisgrid hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid disabled:cursor-not-allowed disabled:border-sisgrid-line disabled:text-gray-400 disabled:hover:bg-transparent disabled:hover:text-gray-400"><!--$-->', '<!--/-->Export CSV</button><div class="relative"><label', ' class="sr-only">Parameter grafik</label><select', ' class="cursor-pointer appearance-none rounded-md border border-sisgrid-line bg-white py-1.5 pl-3 pr-8 text-xs text-sisgrid-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid"', ">", "</select><!--$-->", '<!--/--></div></div></div><p class="mt-2 text-xs font-medium text-sisgrid">', "</p><!--$-->", '<!--/--><div class="flex items-center justify-between gap-3 text-xs"><p class="text-gray-500" data-testid="record-count">', '</p><p class="font-medium text-sisgrid">Time</p></div></div></section>'], yt = ["<option", "", ">", "</option>"];
const $t = 30, kt = (e, i = 1) => (Number.isFinite(e) ? e : 0).toFixed(i);
function Xt(e) {
  const [i, n] = createSignal(e.defaultKey), g = () => e.parameters.find((u) => u.key === i()) || e.parameters[0], p = createMemo(() => e.history().slice(-$t).map((u) => ({ x: u.t, y: Math.round(u[g().key] * 100) / 100 })));
  return ssr(wt, ssrHydrationKey(), ssrAttribute("aria-label", escape(e.ariaLabel, true), false), escape(createComponent(For, { get each() {
    return e.parameters;
  }, children: (u) => createComponent(ht, { get label() {
    return u.label;
  }, get value() {
    return kt(e.readings()[u.key], u.decimals);
  }, get unit() {
    return u.unit;
  }, get icon() {
    return createComponent(kt$1, { get name() {
      return u.icon;
    }, class: "h-9 w-9 sm:h-16 sm:w-16" });
  } }) })), escape(e.title), ssrAttribute("disabled", e.history().length === 0, true) + ssrAttribute("title", e.history().length === 0 ? "Belum ada data untuk diexport" : "Unduh semua parameter sebagai file CSV", false), escape(createComponent(_t$1, { class: "h-3.5 w-3.5" })), ssrAttribute("for", escape(e.selectId, true), false), ssrAttribute("id", escape(e.selectId, true), false), ssrAttribute("value", escape(i(), true), false), escape(createComponent(For, { get each() {
    return e.parameters;
  }, children: (u) => ssr(yt, ssrHydrationKey() + ssrAttribute("value", escape(u.key, true), false), ssrAttribute("selected", u.key === i(), true), escape(u.label)) })), escape(createComponent(gt$1, { class: "pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-sisgrid-ink" })), escape(g().chartUnit), escape(createComponent(vt, { get series() {
    return p();
  }, get name() {
    return g().label;
  }, get unit() {
    return g().chartUnit;
  }, height: 200 })), e.history().length === 0 ? "Belum ada data dari alat" : `${escape(e.history().length)} data tercatat sejak halaman ini dibuka`);
}
const Mt = 5e3, We = 7 * 60 * 60 * 1e3, fe = (e = Date.now()) => new Date(e + We).toISOString().slice(0, 10), pe = (e) => Number.isFinite(e) ? new Date(e + We).toISOString().slice(0, 19).replace("T", " ") : "\u2014", Lt = (e, i = 2) => typeof e == "number" && Number.isFinite(e) ? e.toFixed(i) : "\u2014";
var St = ["<p", ' class="rounded-lg bg-red-50 px-3 py-2 text-red-800"><!--$-->', "<!--/--> <!--$-->", "<!--/--></p>"], Ct = ["<p", ' class="mt-2 text-amber-800">Penyimpanan server tertunda. Sebagian pembacaan belum tampil pada log.</p>'], Dt = ["<p", ' class="mt-2 text-amber-800">Ada pembacaan yang tidak tersimpan selama gangguan server. Hubungi pengelola alat.</p>'], Et = ["<p", ' class="mt-2 text-red-800">', "</p>"], It = ["<button", ' type="button"', ">Terbaru</button>"], Pt = ["<section", ' class="min-w-0 rounded-2xl border border-sisgrid-line bg-white p-4 font-poppins sm:p-5" aria-labelledby="', '" data-testid="', '"><div class="flex flex-wrap items-start justify-between gap-4"><div><h2 id="', '" class="text-xl font-bold text-sisgrid-ink">Log Data <!--$-->', '<!--/--></h2><p class="mt-1 text-sm leading-relaxed text-gray-600">Pembacaan terbaru dicatat setiap 5 detik dan tersimpan meskipun halaman ditutup.</p></div><span class="rounded-full bg-sisgrid-bg px-3 py-1.5 text-sm font-semibold text-sisgrid">Interval 5 detik</span></div><div class="mt-4 flex flex-wrap items-end gap-2"><label class="flex flex-col gap-1 text-sm font-medium text-gray-700" for="', '">Tanggal log (WIB)<input id="', '" type="date"', ' class="min-w-0 rounded-lg border border-sisgrid-line bg-white px-3 py-2 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-sisgrid"></label><button type="button"', '>Hari ini</button><button type="button"', "", '>Muat ulang log</button><button type="button" class="', '"', "><!--$-->", "<!--/--><!--$-->", '<!--/--></button></div><div class="mt-3 text-sm leading-relaxed" role="status" aria-live="polite"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--></div><div class="mt-4 overflow-x-auto rounded-xl border border-sisgrid-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-sisgrid" role="region" aria-label="', '" tabindex="0"><table class="w-full min-w-[820px] border-collapse text-sm tabular-nums"><caption class="sr-only">Log data <!--$-->', "<!--/--> tanggal <!--$-->", '<!--/-->, interval 5 detik, waktu Indonesia Barat</caption><thead class="bg-sisgrid-bg text-sisgrid"><tr><th scope="col" class="whitespace-nowrap px-4 py-3 text-left font-semibold">Waktu log (WIB)</th><!--$-->', "<!--/--></tr></thead><tbody>", '</tbody></table></div><div class="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm"><p class="text-gray-600">Halaman <!--$-->', "<!--/--> \xB7 <!--$-->", "<!--/--> baris<!--$-->", '<!--/--></p><div class="flex flex-wrap gap-2" role="group" aria-label="', '"><button type="button"', "", '>Lebih baru</button><button type="button"', "", ">Lebih lama</button><!--$-->", '<!--/--></div></div><p class="mt-3 text-sm leading-relaxed text-gray-500">Tanda \u2014 berarti sensor tidak tersedia. Interval tanpa data baru dilewati. CSV memuat seluruh log pada tanggal terpilih saat unduhan dimulai.</p></section>'], Tt = ["<p", ' class="text-gray-600"><!--$-->', "<!--/--> <!--$-->", "<!--/--></p>"], _t = ["<th", ' scope="col" class="px-4 py-3 text-right font-semibold"><!--$-->', '<!--/--><span class="mt-0.5 block whitespace-nowrap font-normal">', "</span></th>"], Bt = ["<tr", "><td", ' class="px-4 py-10 text-center text-gray-500">', "</td></tr>"], zt = ["<tr", ' class="border-t border-sisgrid-line text-gray-700 even:bg-slate-50/60"><td class="whitespace-nowrap px-4 py-3 font-medium" title="', '">', "</td><!--$-->", "<!--/--></tr>"], At = ["<td", ' class="whitespace-nowrap px-4 py-3 text-right">', "</td>"];
function Yt(e) {
  var _a;
  const { auth: i } = P(), n = createMemo(() => {
    var _a2;
    return (_a2 = i()) == null ? void 0 : _a2.token;
  }), [g, p] = createSignal(fe()), [u, w] = createSignal(true), [y, T$1] = createSignal(null), [_, Z] = createSignal([]), [z, k] = createSignal([]), [M, V] = createSignal(null), [s, H] = createSignal(false), [N, L] = createSignal(""), [l, B] = createSignal(null), [v, m] = createSignal(false), [U, ee] = createSignal(0), [A, S] = createSignal("");
  let P$1;
  const X = () => {
    P$1 == null ? void 0 : P$1.abort(), P$1 = void 0, m(false);
  }, de = (x, C = false) => {
    /^\d{4}-\d{2}-\d{2}$/.test(x) && batch(() => {
      X(), S(""), w(C), Z([]), T$1(null), p(x);
    });
  };
  createEffect(() => {
    const x = n(), C = e.plant, Y = g(), q = y(), te = u();
    let E = true, J = false;
    const $ = new AbortController();
    k([]), V(null), B(null), L(""), H(false);
    const ae = async () => {
      if (!(!E || J || !x)) {
        if (te && fe() !== Y) {
          de(fe(), true);
          return;
        }
        J = true, H(true);
        try {
          const O = await T.log.devicePage({ token: x, plant: C, date: Y, before: q, signal: $.signal });
          if (!E) return;
          k(O.data), V(O.meta), B(O.meta.serverTime), L("");
        } catch (O) {
          E && !$.signal.aborted && L(O.message || "Log belum dapat diperbarui.");
        } finally {
          J = false, E && H(false);
        }
      }
    };
    x ? ae() : L("Masuk untuk membaca log alat yang tersimpan.");
    const D = x && q === null ? setInterval(ae, Mt) : null;
    onCleanup(() => {
      E = false, $.abort(), clearInterval(D);
    });
  }), createEffect(() => {
    n(), onCleanup(X);
  }), onCleanup(X);
  const ce = () => {
    var _a2;
    return ((_a2 = M()) == null ? void 0 : _a2.latestReceivedAt) != null && M().serverTime - M().latestReceivedAt < 8e3;
  }, R = "rounded-lg border border-sisgrid-line bg-white px-3 py-2 text-sm font-semibold text-sisgrid transition-colors hover:bg-sisgrid-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sisgrid disabled:cursor-not-allowed disabled:opacity-40";
  return ssr(Pt, ssrHydrationKey(), `${escape(e.plant, true)}-log-title`, `${escape(e.plant, true)}-device-log`, `${escape(e.plant, true)}-log-title`, escape(e.plant.toUpperCase()), `${escape(e.plant, true)}-log-date`, `${escape(e.plant, true)}-log-date`, ssrAttribute("value", escape(g(), true), false), ssrAttribute("class", escape(R, true), false), ssrAttribute("class", escape(R, true), false), ssrAttribute("disabled", s() || !n(), true), `${escape(R, true)} inline-flex items-center gap-2 sm:ml-auto`, ssrAttribute("disabled", v() || !z().length || !n(), true), escape(createComponent(_t$1, { class: "h-4 w-4" })), v() ? `Mengunduh ${escape(U())} baris\u2026` : "Unduh CSV tanggal ini", escape(createComponent(Show, { get when() {
    return N();
  }, get fallback() {
    return ssr(Tt, ssrHydrationKey(), s() && !z().length ? "Memuat log tersimpan\u2026" : ce() ? "Menerima data alat." : "Menunggu pembacaan baru dari alat.", y() === null ? "Tabel diperbarui setiap 5 detik." : "Sedang menampilkan halaman log yang lebih lama.");
  }, get children() {
    return ssr(St, ssrHydrationKey(), escape(N()), z().length ? "Tabel tetap menampilkan hasil terakhir yang berhasil dimuat." : "");
  } })), escape(createComponent(Show, { get when() {
    var _a2;
    return (_a2 = M()) == null ? void 0 : _a2.storageDelayed;
  }, get children() {
    return ssr(Ct, ssrHydrationKey());
  } })), escape(createComponent(Show, { get when() {
    var _a2;
    return ((_a2 = M()) == null ? void 0 : _a2.droppedSamples) > 0;
  }, get children() {
    return ssr(Dt, ssrHydrationKey());
  } })), escape(createComponent(Show, { get when() {
    return A();
  }, get children() {
    return ssr(Et, ssrHydrationKey(), escape(A()));
  } })), `Tabel log ${escape(e.plant.toUpperCase(), true)}, geser untuk melihat semua parameter`, escape(e.plant.toUpperCase()), escape(g()), escape(createComponent(For, { get each() {
    return e.parameters;
  }, children: (x) => ssr(_t, ssrHydrationKey(), escape(x.label), escape(x.chartUnit)) })), escape(createComponent(For, { get each() {
    return z();
  }, get fallback() {
    return ssr(Bt, ssrHydrationKey(), ssrAttribute("colspan", escape(e.parameters.length, true) + 1, false), s() ? "Memuat data\u2026" : N() ? "Log belum tersedia untuk ditampilkan." : "Belum ada log pada tanggal ini. Data dicatat setelah alat mengirim pembacaan.");
  }, children: (x) => ssr(zt, ssrHydrationKey(), `Diterima server: ${escape(pe(x.receivedAt), true)} WIB`, escape(pe(x.recordedAt).slice(11)), escape(createComponent(For, { get each() {
    return e.parameters;
  }, children: (C) => {
    var _a2;
    return ssr(At, ssrHydrationKey(), escape(Lt(x.readings[C.key], (_a2 = C.decimals) != null ? _a2 : 2)));
  } }))) })), escape(_().length) + 1, escape(z().length), escape(createComponent(Show, { get when() {
    return l();
  }, get children() {
    return [" \xB7 Diperbarui ", pe(l()).slice(11), " WIB"];
  } })), `Navigasi log ${escape(e.plant.toUpperCase(), true)}`, ssrAttribute("class", escape(R, true), false), ssrAttribute("disabled", !_().length || s(), true), ssrAttribute("class", escape(R, true), false), ssrAttribute("disabled", !((_a = M()) == null ? void 0 : _a.hasMore) || s(), true), escape(createComponent(Show, { get when() {
    return _().length;
  }, get children() {
    return ssr(It, ssrHydrationKey(), ssrAttribute("class", escape(R, true), false));
  } })));
}
const Ne = /* @__PURE__ */ new WeakMap();
function qt(e) {
  const i = e ? document.getElementById(e) : null;
  if (!i) return;
  i.focus({ preventScroll: true });
  const n = i.closest("[data-control-box]");
  n && (window.clearTimeout(Ne.get(n)), n.classList.remove("ctl-flash"), n.offsetWidth, n.classList.add("ctl-flash"), Ne.set(n, window.setTimeout(() => n.classList.remove("ctl-flash"), 1600)));
}
const Rt = 2e3, Ot = 3600, Ft = 8e3, Jt = (e) => {
  const i = Number(e);
  return Number.isFinite(i) ? i : 0;
};
function Qt(e, i) {
  const { data: n } = et(), g = createMemo(() => {
    const k = n() && n()[e];
    return k && typeof k == "object" ? k : void 0;
  }), [p, u] = createSignal(0), [w, y] = createSignal(Date.now());
  createEffect(() => {
    g() && u(Date.now());
  }), onMount(() => {
    const k = setInterval(() => y(Date.now()), 1e3);
    onCleanup(() => clearInterval(k));
  });
  const T = createMemo(() => p() > 0 && w() - p() < Ft), _ = createMemo(() => i(g() || {})), [Z, z] = createSignal([]);
  return createEffect(() => {
    if (!g()) return;
    const k = { t: Date.now(), ..._() };
    z((M) => {
      const V = M[M.length - 1];
      return V && k.t - V.t < Rt ? M : [...M, k].slice(-Ot);
    });
  }), { payload: g, online: T, readings: _, history: Z };
}

export { Gt as G, Jt as J, Kt as K, Qt as Q, Xt as X, Yt as Y, qt as q };
//# sourceMappingURL=live-source-O3WwJ6ni.mjs.map
