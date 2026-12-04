import { ssr, ssrHydrationKey, escape } from 'solid-js/web';
import { onMount, createEffect, onCleanup, createSignal } from 'solid-js';

var f = ["<p", ' class="', '"><!--$-->', '<!--/-->.<span class="', '">', "</span></p>"];
function y(e) {
  const [s, t] = createSignal(0), [n, l] = createSignal(0);
  return createEffect(() => {
    if (e.value && typeof e.value < "u") {
      const i = typeof e.value == "string" ? e.value.split(".") : e.value.toFixed(2).split(".");
      t(i[0] ? i[0] : 0), l(i[1] ? i[1] : 0);
    }
  }), ssr(f, ssrHydrationKey(), ` ${e.cls && e.cls[0] ? escape(e.cls[0], true) : "text-semibold text-4xl"}`, escape(s()), ` ${e.cls && e.cls[1] ? escape(e.cls[1], true) : "text-semibold text-2xl"}`, escape(n()));
}
var x = ["<div", ' class="w-full"><div></div></div>'];
function b(e) {
  let s, t;
  return onMount(async () => {
    const l = (await import('apexcharts')).default, i = { chart: { type: e.type || "line", height: e.height || 350, animations: { enabled: true, easing: "linear", dynamicAnimation: { speed: 1e3 } }, toolbar: { show: false }, zoom: { enabled: false } }, series: e.series || [], stroke: { curve: "smooth", width: 3 }, xaxis: e.xaxis || { type: "datetime" }, yaxis: e.yaxis || { title: { text: "Nilai" } }, ...e.options };
    t = new l(s, i), t.render();
  }), createEffect(() => {
    t && e.series && t.updateSeries(e.series);
  }), onCleanup(() => {
    t && t.destroy();
  }), ssr(x, ssrHydrationKey());
}

export { b, y };
//# sourceMappingURL=GrafikTrent-D7trzM2P.mjs.map
