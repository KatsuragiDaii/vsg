import { createComponent, ssr, ssrHydrationKey, escape } from 'solid-js/web';
import g from 'moment-timezone';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { createSignal, createEffect } from 'solid-js';
import { o, v, Q, x, N, J as J$1 } from './wrapper.histories-BudJrQcM.mjs';
import { S } from '../_/nitro.mjs';
import '../_/apexcharts.esm.mjs';
import 'solid-js/store';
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
import 'socket.io-client';
import 'node:path';

var H = ["<td", ' class="p-1"><div class="flex flex-row justify-center items-center w-full ">', "</div></td>"], I = ["<div", ' class=""><table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"><thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"><tr><th scope="col" class="px-6 py-3">No.</th><th scope="col" class="px-6 py-3">Date/Time</th><th scope="col" class="px-6 py-3">AC Current</th><th scope="col" class="px-6 py-3">AC Voltage</th><th scope="col" class="px-6 py-3">DC Voltage</th><th scope="col" class="px-6 py-3">DC Current</th></tr></thead><tbody>', "</tbody></table></div>"], E = ["<tr", ' class=""><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></tr>"];
function G(o) {
  const a = (e) => ssr(H, ssrHydrationKey(), escape(e.data));
  return ssr(I, ssrHydrationKey(), o.rows && escape(o.rows.map((e, i) => ssr(E, ssrHydrationKey(), escape(createComponent(a, { data: i + 1 })), escape(createComponent(a, { get data() {
    return g.tz(e._terminalTime, "Asia/Jakarta").format("DD, MMMM YYYY HH:mm");
  } })), escape(createComponent(a, { get data() {
    return e.acCurrent;
  } })), escape(createComponent(a, { get data() {
    return e.acVoltage;
  } })), escape(createComponent(a, { get data() {
    return e.dcCurrent;
  } })), escape(createComponent(a, { get data() {
    return e.dcVoltage;
  } })), escape(createComponent(a, { get data() {
    return e.voltage;
  } })), escape(createComponent(a, { get data() {
    return e.current;
  } }))))));
}
var L = ["<div", ' class="mt-8 flex flex-row justify-center items-center gap-x-10 w-full"><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"];
function R(o) {
  const [a, e] = createSignal("hh"), [i, D] = createSignal("area"), [m, v] = createSignal([]), [f, $] = createSignal({}), y = (n) => n ? "hh" : "hh:mm";
  return createEffect(() => {
    e(y(o.hourly));
  }), createEffect(() => {
    let n = [], c = [], C = [], t = [], d = [];
    for (var u = o.rows.length - 1; u >= 0; u--) {
      const h = o.rows[u];
      n.push(h.dcVoltage), c.push(h.dcCurrent), C.push(h.acVoltage), t.push(h.acVoltage), d.push(g(h._terminalTime).format(y(o.hourly)));
    }
    v([{ name: "VDC", data: n }, { name: "IDC", data: c }, { name: "VAC", data: C }, { name: "IAC", data: t }]), $({ xaxis: { categories: d }, dataLabels: { enabled: false }, stroke: { width: 1 }, chart: { toolbar: false }, responsive: [{ breakpoint: 1e3, options: { plotOptions: { bar: { horizontal: false } }, legend: { position: "bottom" } } }] });
  }), ssr(L, ssrHydrationKey(), escape(createComponent(x, { title: "Chart Type", flex: "col", get items() {
    return [{ label: N.line.value, value: N.line.value }, { label: N.bar.label, value: N.bar.value }, { label: N.area.label, value: N.area.value }];
  }, get value() {
    return i();
  }, callback: (n) => {
    D(n);
  }, get disable() {
    return o.loading;
  } })), escape(createComponent(J$1, { get type() {
    return i();
  }, get options() {
    return f();
  }, get series() {
    return m();
  }, width: "800" })));
}
function J() {
  const o$1 = S.pltsOnGrid, [a, e] = createSignal(/* @__PURE__ */ new Date()), [i, D] = createSignal(/* @__PURE__ */ new Date()), [m, v$1] = createSignal(o.daily.value), [f$1, $] = createSignal([]), [y, n] = createSignal(false), [c, C] = createSignal(v.table.value);
  return createComponent(f, { get title() {
    return `${o$1.toUpperCase()} Histories`;
  }, get children() {
    return [createComponent(Q, { get loading() {
      return y();
    }, get firstDate() {
      return a();
    }, get lastDate() {
      return i();
    }, get periode() {
      return m();
    }, get model() {
      return c();
    }, group: o$1, get rows() {
      return f$1();
    }, callback: { loading: (t) => n(t), periode: (t) => v$1(t), firstDate: (t) => {
      const d = g(t.toString()), u = g(i().toString());
      e(t), u.isBefore(d) && D(t);
    }, lastDate: (t) => {
      const d = g(t.toString()), u = g(a().toString());
      D(t), d.isBefore(u) && e(t);
    }, model: (t) => C(t), row: (t) => $(t) }, get children() {
      return c() === v.table.value ? createComponent(G, { get model() {
        return c();
      }, get periode() {
        return m();
      }, get rows() {
        return f$1();
      } }) : createComponent(R, { get model() {
        return c();
      }, get periode() {
        return m();
      }, get rows() {
        return f$1();
      } });
    } }), "?"];
  } });
}

export { J as default };
//# sourceMappingURL=ongrid3.mjs.map
