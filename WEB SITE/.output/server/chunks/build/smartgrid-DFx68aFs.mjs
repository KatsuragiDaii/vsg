const d = [{ id: 1, key: "plts", name: "PLTS", type: "Tenaga surya", color: "#b77918" }, { id: 0, key: "pltmh", name: "PLTMH", type: "Tenaga mikrohidro", color: "#167e92" }, { id: 2, key: "pltb", name: "PLTB", type: "Tenaga bayu", color: "#6b72b6" }], u = (e) => ["root", "admin", "dosen", "asisten"].includes(e), m = (e) => ["root", "admin", "dosen", "asisten", "praktikan", "plts", "pltmh", "pltb"].includes(e), l = (e, i = 2) => typeof e == "number" && Number.isFinite(e) ? e.toLocaleString("id-ID", { minimumFractionDigits: i, maximumFractionDigits: i }) : "\u2014", g = (e) => {
  var _a;
  return ((_a = d.find((i) => i.id === e)) == null ? void 0 : _a.name) || "Tidak diketahui";
}, f = (e) => ({ 0: "OFF", 1: "ONLINE", 2: "FAULT" })[e] || "Belum ada data", b = (e) => ["publishing", "waiting"].includes(e == null ? void 0 : e.status);
function p(e, i = 5, t = 24) {
  if (typeof e == "string" && !/^\d+(?:\.\d{1,2})?$/.test(e)) return false;
  const n = Number(e);
  return (typeof e == "string" || typeof e == "number") && Number.isFinite(n) && n >= i && n <= t && Math.abs(n * 100 - Math.round(n * 100)) < 1e-7;
}
function y(e, i = 0) {
  var _a;
  return !!((e == null ? void 0 : e.configured) && (e == null ? void 0 : e.connected) && (e == null ? void 0 : e.online) && (e == null ? void 0 : e.snapshot) && !e.telemetryError && Number.isFinite(e.ageMs) && e.ageMs >= 0 && Number.isFinite(i) && Number.isFinite((_a = e.limits) == null ? void 0 : _a.staleAfterMs) && e.limits.staleAfterMs > 0 && e.ageMs + Math.max(0, i) < e.limits.staleAfterMs);
}
function M(e, i, t, n, r = 180) {
  const a = e.at(-1), s = Math.floor(n / 5e3);
  if ((a == null ? void 0 : a.bucket) === s) return e;
  if (!t) return !a || a.gap ? e : [...e, { bucket: s, time: n, gap: true }].slice(-r);
  const c = [...e].reverse().find((o) => !o.gap);
  return !i || (c == null ? void 0 : c.sequence) === i.sequence && (c == null ? void 0 : c.time) === i.receivedAt ? e : [...e, { bucket: s, time: i.receivedAt, sequence: i.sequence, sources: i.sources }].slice(-r);
}
function T(e, i) {
  return d.map((t) => ({ name: t.name, data: e.map((n) => {
    var _a, _b;
    return { x: n.time, y: n.gap ? null : (_b = (_a = n.sources.find((r) => r.id === t.id)) == null ? void 0 : _a[i]) != null ? _b : null };
  }) }));
}
const k = (e) => e == null ? "\u2014" : new Date(e).toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour12: false });

export { M, T, b, d, f, g, k, l, m, p, u, y };
//# sourceMappingURL=smartgrid-DFx68aFs.mjs.map
