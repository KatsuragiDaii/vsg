import { createComponent, ssr, ssrHydrationKey, escape } from 'solid-js/web';
import g from 'moment-timezone';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { createSignal, createEffect } from 'solid-js';
import { S } from '../_/nitro.mjs';
import { o, v, Q, x, N as N$1, J } from './wrapper.histories-BudJrQcM.mjs';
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

var M = ["<td", ' class="p-1"><div class="flex flex-row justify-center items-center w-full ">', "</div></td>"], A = ["<div", ' class=""><table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"><thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"><tr><th scope="col" class="px-6 py-3">No.</th><th scope="col" class="px-6 py-3">Date/Time</th><th scope="col" class="px-6 py-3">Turbine Water Flow</th><th scope="col" class="px-6 py-3">Pressure</th><th scope="col" class="px-6 py-3">Turbine Rotation</th><th scope="col" class="px-6 py-3">Voltage</th><th scope="col" class="px-6 py-3">Current</th></tr></thead><tbody>', "</tbody></table></div>"], P = ["<tr", ' class=""><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></tr>"];
function E(a) {
  const s = (e) => ssr(M, ssrHydrationKey(), escape(e.data));
  return ssr(A, ssrHydrationKey(), a.rows && escape(a.rows.map((e, i) => (console.log(e), ssr(P, ssrHydrationKey(), escape(createComponent(s, { data: i + 1 })), escape(createComponent(s, { get data() {
    return g.tz(e._terminalTime, "Asia/Jakarta").format("DD, MMMM YYYY HH:mm");
  } })), escape(createComponent(s, { get data() {
    return e.TurbineWaterFlow;
  } })), escape(createComponent(s, { get data() {
    return e.Pressure;
  } })), escape(createComponent(s, { get data() {
    return e.TurbineRotation;
  } })), escape(createComponent(s, { get data() {
    return e.voltage;
  } })), escape(createComponent(s, { get data() {
    return e.current;
  } })))))));
}
var R = ["<div", ' class="mt-8 flex flex-row justify-center items-center gap-x-10 w-full"><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"];
function I(a) {
  const [s, e] = createSignal("hh"), [i, b] = createSignal("area"), [m, C] = createSignal([]), [f, T] = createSignal({}), y = (n) => n ? "hh" : "hh:mm";
  return createEffect(() => {
    e(y(a.hourly));
  }), createEffect(() => {
    let n = [], c = [], x = [], t = [], p = [];
    for (var u = a.rows.length - 1; u >= 0; u--) {
      const h = a.rows[u];
      n.push(h.dcVoltage), c.push(h.dcCurrent), x.push(h.acVoltage), t.push(h.acVoltage), p.push(g(h._terminalTime).format(y(a.hourly)));
    }
    C([{ name: "VDC", data: n }, { name: "IDC", data: c }, { name: "VAC", data: x }, { name: "IAC", data: t }]), T({ xaxis: { categories: p }, dataLabels: { enabled: false }, stroke: { width: 1 }, chart: { toolbar: false }, responsive: [{ breakpoint: 1e3, options: { plotOptions: { bar: { horizontal: false } }, legend: { position: "bottom" } } }] });
  }), ssr(R, ssrHydrationKey(), escape(createComponent(x, { title: "Chart Type", flex: "col", get items() {
    return [{ label: N$1.line.value, value: N$1.line.value }, { label: N$1.bar.label, value: N$1.bar.value }, { label: N$1.area.label, value: N$1.area.value }];
  }, get value() {
    return i();
  }, callback: (n) => {
    b(n);
  }, get disable() {
    return a.loading;
  } })), escape(createComponent(J, { get type() {
    return i();
  }, get options() {
    return f();
  }, get series() {
    return m();
  }, width: "800" })));
}
function N() {
  const a = S.pltmh, [s, e] = createSignal(/* @__PURE__ */ new Date()), [i, b] = createSignal(/* @__PURE__ */ new Date()), [m, C] = createSignal(o.daily.value), [f$1, T] = createSignal([]), [y, n] = createSignal(false), [c, x] = createSignal(v.table.value);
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
      return m();
    }, get model() {
      return c();
    }, group: a, get rows() {
      return f$1();
    }, callback: { loading: (t) => n(t), periode: (t) => C(t), firstDate: (t) => {
      const p = g(t.toString()), u = g(i().toString());
      e(t), u.isBefore(p) && b(t);
    }, lastDate: (t) => {
      const p = g(t.toString()), u = g(s().toString());
      b(t), p.isBefore(u) && e(t);
    }, model: (t) => x(t), row: (t) => T(t) }, get children() {
      return c() === v.table.value ? createComponent(E, { get model() {
        return c();
      }, get periode() {
        return m();
      }, get rows() {
        return f$1();
      } }) : createComponent(I, { get model() {
        return c();
      }, get periode() {
        return m();
      }, get rows() {
        return f$1();
      } });
    } });
  } });
}

export { N as default };
//# sourceMappingURL=pltmh22.mjs.map
