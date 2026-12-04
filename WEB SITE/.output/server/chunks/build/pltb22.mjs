import { createComponent, ssr, ssrHydrationKey, escape } from 'solid-js/web';
import g from 'moment-timezone';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { createSignal, createEffect } from 'solid-js';
import { S } from '../_/nitro.mjs';
import { o, v, Q as Q$1, x, N, J } from './wrapper.histories-BudJrQcM.mjs';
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
import '../_/apexcharts.esm.mjs';

var P = ["<div", ' class="mt-8 flex flex-row justify-center items-center gap-x-10 w-full"><div class="">', "</div><!--$-->", "<!--/--></div>"];
function R(n) {
  const [a, t] = createSignal("dd"), [i, h] = createSignal("line"), [m, D] = createSignal([]), [f, $] = createSignal({}), k = (s) => {
    let o$1 = "hh:mm";
    switch (s) {
      case o.daily.value:
        o$1 = "DD";
        break;
      case o.hourly.value:
        o$1 = "hh";
        break;
      default:
        o$1 = "hh:mm";
        break;
    }
    return o$1;
  };
  return createEffect(() => {
    t(n.periode);
  }), createEffect(() => {
    let s = [], o = [], x = [], e = [];
    for (var d = n.rows.length - 1; d >= 0; d--) {
      const b = n.rows[d];
      s.push(b.voltage), o.push(b.current), x.push(b.irradiance), e.push(g(b._terminalTime).format(k(n.periode)));
    }
    const u = Math.max(...s), w = Math.min(...s), M = s.indexOf(u), S = s.indexOf(w);
    D([{ name: "voltage", data: s.reverse(), type: i() }, { name: "current", data: o.reverse(), type: i() }, { name: "irradiance", data: x.reverse(), type: i() }]), $({ xaxis: { categories: e }, annotations: { points: [{ x: e[M], y: u, marker: { size: 6, fillColor: "#ff0000" }, label: { text: `Max: ${u}V`, style: { background: "#ff0000", color: "#fff" } } }, { x: e[S], y: w, marker: { size: 6, fillColor: "#0000ff" }, label: { text: `Min: ${w}V`, style: { background: "#0000ff", color: "#fff" } } }] }, dataLabels: { enabled: false }, stroke: { width: i() === "line" ? 4 : 1 }, chart: { toolbar: false }, responsive: [{ breakpoint: 1e3, options: { plotOptions: { bar: { horizontal: false } }, legend: { position: "bottom" } } }] });
  }), ssr(P, ssrHydrationKey(), escape(createComponent(x, { title: "Chart Type", flex: "col", get items() {
    return [{ label: N.line.value, value: N.line.value }, { label: N.bar.label, value: N.bar.value }, { label: N.area.label, value: N.area.value }];
  }, get value() {
    return i();
  }, callback: (s) => h(s), get disable() {
    return n.loading;
  } })), escape(createComponent(J, { get type() {
    return i();
  }, get options() {
    return f();
  }, get series() {
    return m();
  }, width: "800" })));
}
var B = ["<td", ' class="p-1"><div class="flex flex-row justify-center items-center w-full ">', "</div></td>"], I = ["<div", ' class=""><table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"><thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"><tr><th scope="col" class="px-6 py-3">No.</th><th scope="col" class="px-6 py-3">Date/Time</th><th scope="col" class="px-6 py-3">Wind Speed</th><th scope="col" class="px-6 py-3">current</th><th scope="col" class="px-6 py-3">voltage</th><th scope="col" class="px-6 py-3">RPM</th></tr></thead><tbody>', "</tbody></table></div>"], Y = ["<tr", ' class=""><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></tr>"];
function z(n) {
  const a = (t) => ssr(B, ssrHydrationKey(), escape(t.data));
  return ssr(I, ssrHydrationKey(), n.rows && escape(n.rows.map((t, i) => (console.log(t), ssr(Y, ssrHydrationKey(), escape(createComponent(a, { data: i + 1 })), escape(createComponent(a, { get data() {
    return g.tz(t._terminalTime, "Asia/Jakarta").format("DD, MMMM YYYY HH:mm");
  } })), escape(createComponent(a, { get data() {
    return t.acCurrent;
  } })), escape(createComponent(a, { get data() {
    return t.acVoltage;
  } })), escape(createComponent(a, { get data() {
    return t.dcCurrent;
  } })), escape(createComponent(a, { get data() {
    return t.dcVoltage;
  } })), escape(createComponent(a, { get data() {
    return t.voltage;
  } })), escape(createComponent(a, { get data() {
    return t.current;
  } })))))));
}
function Q() {
  const n = S.pltb, [a, t] = createSignal(/* @__PURE__ */ new Date()), [i, h] = createSignal(/* @__PURE__ */ new Date()), [m, D] = createSignal(o.daily.value), [f$1, $] = createSignal([]), [k, s] = createSignal(false), [o$1, x] = createSignal(v.table.value);
  return createComponent(f, { get title() {
    return `${n.toUpperCase()} Histories`;
  }, get children() {
    return createComponent(Q$1, { get loading() {
      return k();
    }, get firstDate() {
      return a();
    }, get lastDate() {
      return i();
    }, get periode() {
      return m();
    }, get model() {
      return o$1();
    }, group: n, get rows() {
      return f$1();
    }, callback: { loading: (e) => s(e), periode: (e) => D(e), firstDate: (e) => {
      const d = g(e.toString()), u = g(i().toString());
      t(e), u.isBefore(d) && h(e);
    }, lastDate: (e) => {
      const d = g(e.toString()), u = g(a().toString());
      h(e), d.isBefore(u) && t(e);
    }, model: (e) => x(e), row: (e) => $(e) }, get children() {
      return o$1() === v.table.value ? createComponent(z, { get model() {
        return o$1();
      }, get periode() {
        return m();
      }, get rows() {
        return f$1();
      } }) : createComponent(R, { get model() {
        return o$1();
      }, get periode() {
        return m();
      }, get rows() {
        return f$1();
      } });
    } });
  } });
}

export { Q as default };
//# sourceMappingURL=pltb22.mjs.map
