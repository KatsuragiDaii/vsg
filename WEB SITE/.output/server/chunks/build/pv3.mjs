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

var V = ["<td", ' class="p-1"><div class="flex flex-row justify-center items-center w-full ">', "</div></td>"], E = ["<div", ' class="animate-in fade-in duration-700 zoom-inx "><table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"><thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"><tr><th scope="col" class="px-6 py-3">No.</th><th scope="col" class="px-6 py-3">Date/Time</th><th scope="col" class="px-6 py-3">Light Intensity</th><th scope="col" class="px-6 py-3">Humidity</th><th scope="col" class="px-6 py-3">Temp</th><th scope="col" class="px-6 py-3">Voltage</th><th scope="col" class="px-6 py-3">Current</th></tr></thead><tbody>', "</tbody></table></div>"], P = ["<tr", ' class=""><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></tr>"];
function M(s) {
  const o = (e) => ssr(V, ssrHydrationKey(), escape(e.data));
  return ssr(E, ssrHydrationKey(), s.rows && escape(s.rows.map((e, i) => ssr(P, ssrHydrationKey(), escape(createComponent(o, { data: i + 1 })), escape(createComponent(o, { get data() {
    return g.tz(e._terminalTime, "Asia/Jakarta").format("DD, MMMM YYYY HH:mm");
  } })), escape(createComponent(o, { get data() {
    return e.lightIntensity;
  } })), escape(createComponent(o, { get data() {
    return e.Humidity;
  } })), escape(createComponent(o, { get data() {
    return e.temperature;
  } })), escape(createComponent(o, { get data() {
    return e.voltage;
  } })), escape(createComponent(o, { get data() {
    return e.current;
  } }))))));
}
var O = ["<div", ' class="mt-8 flex flex-row justify-center items-center gap-x-10 w-full"><div class="">', "</div><!--$-->", "<!--/--></div>"];
function I(s) {
  const [o$1, e] = createSignal("dd"), [i, h] = createSignal("area"), [g$1, x$1] = createSignal([]), [f, D] = createSignal({}), w = (c) => {
    let a = "hh:mm";
    switch (c) {
      case o.daily.value:
        a = "DD";
        break;
      case o.hourly.value:
        a = "hh";
        break;
      default:
        a = "hh:mm";
        break;
    }
    return a;
  };
  return createEffect(() => {
    e(s.periode);
  }), createEffect(() => {
    let c = [], a = [], y = [], t = [];
    for (var d = s.rows.length - 1; d >= 0; d--) {
      const u = s.rows[d];
      c.push(u.voltage), a.push(u.current), y.push(u.Humidity), t.push(g(u._terminalTime).format(w(s.periode)));
    }
    x$1([{ name: "voltage", data: c.reverse(), type: i() }, { name: "current", data: a.reverse(), type: i() }, { name: "Humidity", data: y.reverse(), type: i() }]), D({ xaxis: { categories: t }, dataLabels: { enabled: false }, stroke: { width: i() === "line" ? 4 : 1 }, chart: { toolbar: false }, responsive: [{ breakpoint: 1e3, options: { plotOptions: { bar: { horizontal: false } }, legend: { position: "bottom" } } }] });
  }), ssr(O, ssrHydrationKey(), escape(createComponent(x, { title: "Chart Type", flex: "col", get items() {
    return [{ label: N.line.value, value: N.line.value }, { label: N.bar.label, value: N.bar.value }, { label: N.area.label, value: N.area.value }];
  }, get value() {
    return i();
  }, callback: (c) => {
    h(c);
  }, get disable() {
    return s.loading;
  } })), escape(createComponent(J$1, { type: "area", get options() {
    return f();
  }, get series() {
    return g$1();
  }, width: "800" })));
}
function J() {
  const s = S.pltsPV, [o$1, e] = createSignal(/* @__PURE__ */ new Date()), [i, h] = createSignal(/* @__PURE__ */ new Date()), [g$1, x] = createSignal(o.daily.value), [f$1, D] = createSignal([]), [w, c] = createSignal(false), [a, y] = createSignal(v.table.value);
  return createComponent(f, { get title() {
    return `${s.toUpperCase()} Histories`;
  }, get children() {
    return createComponent(Q, { get loading() {
      return w();
    }, get firstDate() {
      return o$1();
    }, get lastDate() {
      return i();
    }, get periode() {
      return g$1();
    }, get model() {
      return a();
    }, group: s, get rows() {
      return f$1();
    }, callback: { loading: (t) => c(t), periode: (t) => x(t), firstDate: (t) => {
      const d = g(t.toString()), u = g(i().toString());
      e(t), u.isBefore(d) && h(t);
    }, lastDate: (t) => {
      const d = g(t.toString()), u = g(o$1().toString());
      h(t), d.isBefore(u) && e(t);
    }, model: (t) => y(t), row: (t) => D(t) }, get children() {
      return a() === v.table.value ? createComponent(M, { get model() {
        return a();
      }, get periode() {
        return g$1();
      }, get rows() {
        return f$1();
      } }) : createComponent(I, { get model() {
        return a();
      }, get periode() {
        return g$1();
      }, get rows() {
        return f$1();
      } });
    } });
  } });
}

export { J as default };
//# sourceMappingURL=pv3.mjs.map
