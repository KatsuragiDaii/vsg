import { ssr, ssrHydrationKey, escape, createComponent, ssrAttribute } from 'solid-js/web';
import { u as us } from '../_/apexcharts.esm.mjs';
import { onMount, mergeProps, createEffect, on, onCleanup, createSignal } from 'solid-js';
import { unwrap } from 'solid-js/store';
import { P as P$1, T as T$1, c as defu } from '../_/nitro.mjs';
import g from 'moment-timezone';

var O = ["<div", "></div>"], j = (e) => {
  let l, a;
  const t = mergeProps({ height: "auto", width: "100%", series: [], type: "line" }, e), s = () => {
    var _a;
    const i = { chart: { type: t.type, height: t.height, width: t.width, events: {} }, series: unwrap(t.series) };
    for (const d in e) if (d.startsWith("on")) {
      const f = d.charAt(2).toLowerCase() + d.slice(3);
      i.chart.events[f] = e[d];
    }
    const g = defu(unwrap(t.options), i);
    a = new us(l, g), (_a = e.ref) == null ? void 0 : _a.call(e, a), a.render();
  };
  return onMount(() => {
    s();
  }), createEffect(on(() => t.series, (i) => {
    a.updateSeries(i);
  }, { defer: true })), createEffect(on(() => t.options, (i) => {
    a.updateOptions(i);
  }, { defer: true })), createEffect(on(() => [t.type, t.height, t.width], () => {
    a.destroy(), s();
  }, { defer: true })), onCleanup(() => {
    a.destroy();
  }), ssr(O, ssrHydrationKey());
}, J = j, L = ["<div", ' class="', '"><input id="', '" type="radio"', ' name="', '"', ' class="', '"><label for="', '" class="ms-2 text-sm font-light text-gray-900 dark:text-gray-300">', "</label></div>"], R = ["<div", ' class="font-extralight text-gray-400 text-xs border p-2"><h1 class="font-medium">', '</h1><form action=""><div class="', '">', "</div></form></div>"];
function x(e) {
  const l = (a) => ssr(L, ssrHydrationKey(), `flex flex-row ${a.flex !== "col" ? "justify-center items-center" : ""} w-full h-full`, `radio-${escape(a.id, true)}`, ssrAttribute("value", escape(a.value, true), false), "default-radio", ssrAttribute("checked", a.checked, true), "cursor-pointer text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600", `default-radio-${escape(a.id, true)}`, escape(a.label));
  return ssr(R, ssrHydrationKey(), escape(e.title), `flex flex-${e.flex ? escape(e.flex, true) : "row"} ${e.flex !== "col" ? "items-center justify-center h-full p-2 gap-4" : ""} border`, escape(e.items.map((a, t) => createComponent(l, { id: t, get flex() {
    return e.flex;
  }, get label() {
    return a.label;
  }, get value() {
    return a.value;
  }, get checked() {
    return e.value === a.value;
  }, get callback() {
    return e.callback;
  } }))));
}
const N = { line: { label: "Line", value: "line" }, bar: { label: "Bar", value: "bar" }, area: { label: "Area", value: "area" } }, v = { table: { label: "Table", value: 1 }, graphic: { label: "Graphic", value: 2 } }, o = { daily: { label: "daily", value: 1 }, hourly: { label: "Hourly", value: 2 }, minute: { label: "Minute", value: 3 } };
var P = ["<div", ' class="w-fit"><input type="date"', ' class="block w-full p-2 pl-10 text-sm text-gray-700 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"></div>'];
function D(e) {
  const [l, a] = createSignal(e.data);
  return createEffect(() => {
    a(e.data);
  }), ssr(P, ssrHydrationKey(), ssrAttribute("value", escape(l(), true), false));
}
var Y = ["<div", ' class="flex flex-row justify-center items-center min-h-full w-full"><svg class="animate-spin h-5 w-5 mr-3 ..." fill="currentColor" stroke-width="0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" height="1em" width="1em" style="overflow:visible;color:currentcolor;"><path fill="currentColor" d="M6 2a2 2 0 1 1 3.999-.001A2 2 0 0 1 6 2zm6.359 6a1.641 1.641 0 0 1 3.282 0 1.641 1.641 0 0 1-3.282 0zm-1.602 4.243a1.486 1.486 0 1 1 2.971 0 1.486 1.486 0 0 1-2.971 0zM6.654 14a1.346 1.346 0 1 1 2.693.001A1.346 1.346 0 0 1 6.654 14zm-4.116-1.757a1.22 1.22 0 1 1 2.439 0 1.22 1.22 0 0 1-2.439 0zM.896 8a1.104 1.104 0 1 1 2.207 0A1.104 1.104 0 0 1 .896 8zm1.861-4.243a1 1 0 0 1 2 0 1 1 0 0 1-2 0zm11.297 0a1.811 1.811 0 1 1-3.623 0 1.811 1.811 0 0 1 3.623 0z"></path></svg></div>'];
function H(e) {
  return ssr(Y, ssrHydrationKey());
}
var W = ["<div", ' class="flex flex-row justify-center items-center gap-2"><div class="">', '</div><div class="w-full flex flex-row justify-center"><!--$-->', "<!--/--><!--$-->", '<!--/--></div><div class="">', '</div><div class="flex justify-center items-center h-full"><button class="h-full">', "</button></div></div>"];
function I(e) {
  return ssr(W, ssrHydrationKey(), escape(createComponent(x, { title: "View Mode", get items() {
    return [{ label: v.table.label, value: v.table.value }, { label: v.graphic.label, value: v.graphic.value }];
  }, get value() {
    return e.model.value;
  }, callback: (l) => {
    e.model.callback(l);
  }, get disable() {
    return e.loading;
  } })), escape(createComponent(D, { get data() {
    return e.firstDate.value;
  }, callback: (l) => e.firstDate.callback(l), get disable() {
    return loading();
  } })), escape(createComponent(D, { get data() {
    return e.lastDate.value;
  }, callback: (l) => e.lastDate.callback(l), get disable() {
    return e.loading;
  } })), escape(createComponent(x, { title: "Periode", get items() {
    return [{ label: o.daily.label, value: o.daily.value }, { label: o.hourly.label, value: o.hourly.value }, { label: o.minute.label, value: o.minute.value }];
  }, get value() {
    return e.periode.value;
  }, callback: (l) => {
    e.periode.callback(l);
  }, get disable() {
    return e.loading;
  } })), e.loading ? escape(createComponent(H, {})) : "Refresh");
}
var T = ["<div", ' class=""><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"];
function Q(e) {
  const { auth: l } = P$1();
  onMount(() => {
    a();
  });
  const a = async () => {
    e.callback.loading(true);
    const t = l().token, s = "YYYY-MM-DD";
    let i = e.lastDate;
    for (e.callback.row([]); g(i).isSameOrAfter(e.firstDate); ) await new Promise((g$1, d) => {
      const f = g(i.toString()).format(s);
      T$1.log.findAll(t, e.group, f, e.periode).then((m) => {
        e.callback.row([...e.rows, ...m.data]), i = g(i).add(-1, "days"), g$1(f);
      }).catch((m) => {
        d(m);
      });
    });
    e.callback.loading(false);
  };
  return ssr(T, ssrHydrationKey(), escape(createComponent(I, { get loading() {
    return e.loading;
  }, loadData: () => {
    a();
  }, get periode() {
    return { value: e.periode, callback: (t) => {
      e.callback.periode(t);
    } };
  }, get firstDate() {
    return { value: e.firstDate, callback: (t) => e.callback.firstDate(t) };
  }, get lastDate() {
    return { value: e.lastDate, callback: (t) => e.callback.lastDate(t) };
  }, get model() {
    return { value: e.model, callback: (t) => e.callback.model(t) };
  } })), escape(e.children));
}

export { J, N, Q, o, v, x };
//# sourceMappingURL=wrapper.histories-BudJrQcM.mjs.map
