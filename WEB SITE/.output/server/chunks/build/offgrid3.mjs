import { createComponent, ssr, ssrHydrationKey, escape } from 'solid-js/web';
import g from 'moment-timezone';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { createSignal, createEffect } from 'solid-js';
import { S } from '../_/nitro.mjs';
import { o, v, Q, x, N, J as J$1 } from './wrapper.histories-BudJrQcM.mjs';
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

var H = ["<td", ' class="p-1"><div class="flex flex-row justify-center items-center w-full ">', "</div></td>"], A = ["<div", ' class=""><table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"><thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"><tr><th scope="col" class="px-6 py-3">No.</th><th scope="col" class="px-6 py-3">Date/Time</th><th scope="col" class="px-6 py-3">BATT. CONDITION</th><th scope="col" class="px-6 py-3">BATT. Voltage</th><th scope="col" class="px-6 py-3">BATT. Current</th><th scope="col" class="px-6 py-3">SCC VOLTAGE</th><th scope="col" class="px-6 py-3">SCC CURRENT</th></tr></thead><tbody>', "</tbody></table></div>"], G = ["<tr", ' class=""><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></tr>"];
function L(a) {
  const s = (e) => ssr(H, ssrHydrationKey(), escape(e.data));
  return ssr(A, ssrHydrationKey(), a.rows && escape(a.rows.map((e, i) => ssr(G, ssrHydrationKey(), escape(createComponent(s, { data: i + 1 })), escape(createComponent(s, { get data() {
    return g.tz(e._terminalTime, "Asia/Jakarta").format("DD, MMMM YYYY HH:mm");
  } })), escape(createComponent(s, { get data() {
    return e.batteryCondition;
  } })), escape(createComponent(s, { get data() {
    return e.batteryVoltage;
  } })), escape(createComponent(s, { get data() {
    return e.batteryCurrent;
  } })), escape(createComponent(s, { get data() {
    return e.sccVoltage;
  } })), escape(createComponent(s, { get data() {
    return e.sccCurrent;
  } }))))));
}
var R = ["<div", ' class="mt-8 flex flex-row justify-center items-center gap-x-10 w-full"><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"];
function M(a) {
  const [s, e] = createSignal("hh"), [i, b] = createSignal("area"), [f, D] = createSignal([]), [h, T] = createSignal({}), y = (n) => n ? "hh" : "hh:mm";
  return createEffect(() => {
    e(y(a.hourly));
  }), createEffect(() => {
    let n = [], c = [], C = [], t = [], u = [], p = [];
    for (var w = a.rows.length - 1; w >= 0; w--) {
      const d = a.rows[w];
      n.push(d.batteryCondition), c.push(d.batteryVoltage), C.push(d.batteryCurrent), t.push(d.sccVoltage), u.push(d.sccCurrent), p.push(g(d._terminalTime).format(y(a.hourly)));
    }
    D([{ name: "Batt.Cond", data: n }, { name: "Batt.Volt", data: c }, { name: "Batt.Current", data: C }, { name: "SCC.Volt", data: t }, { name: "SCC.Current", data: u }]), T({ xaxis: { categories: p }, dataLabels: { enabled: false }, stroke: { width: 1 }, chart: { toolbar: false }, responsive: [{ breakpoint: 1e3, options: { plotOptions: { bar: { horizontal: false } }, legend: { position: "bottom" } } }] });
  }), ssr(R, ssrHydrationKey(), escape(createComponent(x, { title: "Chart Type", flex: "col", get items() {
    return [{ label: N.line.value, value: N.line.value }, { label: N.bar.label, value: N.bar.value }, { label: N.area.label, value: N.area.value }];
  }, get value() {
    return i();
  }, callback: (n) => {
    b(n);
  }, get disable() {
    return a.loading;
  } })), escape(createComponent(J$1, { get type() {
    return i();
  }, get options() {
    return h();
  }, get series() {
    return f();
  }, width: "800" })));
}
function J() {
  const a = S.pltsOffGrid, [s, e] = createSignal(/* @__PURE__ */ new Date()), [i, b] = createSignal(/* @__PURE__ */ new Date()), [f$1, D] = createSignal(o.daily.value), [h, T] = createSignal([]), [y, n] = createSignal(false), [c, C] = createSignal(v.table.value);
  return createComponent(f, { get title() {
    return `${a.toUpperCase()} Histories`;
  }, get children() {
    return createComponent(Q, { get loading() {
      return y();
    }, get firstDate() {
      return s();
    }, get lastDate() {
      return i();
    }, get periode() {
      return f$1();
    }, get model() {
      return c();
    }, group: a, get rows() {
      return h();
    }, callback: { loading: (t) => n(t), periode: (t) => D(t), firstDate: (t) => {
      const u = g(t.toString()), p = g(i().toString());
      e(t), p.isBefore(u) && b(t);
    }, lastDate: (t) => {
      const u = g(t.toString()), p = g(s().toString());
      b(t), u.isBefore(p) && e(t);
    }, model: (t) => C(t), row: (t) => T(t) }, get children() {
      return c() === v.table.value ? createComponent(L, { get model() {
        return c();
      }, get periode() {
        return f$1();
      }, get rows() {
        return h();
      } }) : createComponent(M, { get model() {
        return c();
      }, get periode() {
        return f$1();
      }, get rows() {
        return h();
      } });
    } });
  } });
}

export { J as default };
//# sourceMappingURL=offgrid3.mjs.map
