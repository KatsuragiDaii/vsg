import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { createSignal, onMount, createEffect } from 'solid-js';
import { b, y } from './GrafikTrent-D7trzM2P.mjs';
import { f as Ie, P, g as et, S } from '../_/nitro.mjs';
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

var $ = ["<div", ' class="flex flex-col items-center justify-center bg-gray-200 rounded shadow-md w-80 h-40"><div class="text-l font-bold text-gray-800 text-center mb-1">Battery Condition</div><div class="relative flex items-center w-60 h-40 bg-gray-300 border-4 border-black rounded-sm"><div class="h-full bg-green-500 transition-all duration-300" style="', '"></div><div class="absolute -right-5 w-4 h-10 bg-black"></div></div><div class="text-xl font-bold text-gray-900 mt-2"><!--$-->', "<!--/-->%</div></div>"];
function w() {
  const [r, t] = createSignal(10);
  return onMount(() => {
    const a = setInterval(() => {
      t((s) => s < 100 ? s + 10 : 0);
    }, 2e3);
    return () => clearInterval(a);
  }), ssr($, ssrHydrationKey(), `width:${escape(r(), true)}%`, escape(r()));
}
var F = ["<div", ' class="flex flex-col justify-center item-center bg-gray-200 p-4 rounded-lg w-[180px] h-[180px] shadow-lg"><h1 class="text-center text-m font-bold text-gray-800 mb-4">', '</h1><div class="flex justify-center items-center h-screen"><div class="relative w-24 h-24"><svg viewBox="0 0 100 100" class="absolute w-full h-full transform rotate-[-90deg]"><circle cx="50" cy="50" r="45" stroke="gray" stroke-width="10" fill="none"></circle><circle cx="50" cy="50" r="45"', ' stroke-width="10" fill="none" stroke-dasharray="282" stroke-dashoffset="', '" stroke-linecap="round"></circle></svg><div class="absolute inset-0 flex flex-col justify-center items-center"><span class="text-lg font-bold">', '</span><span class="text-m font-bold">', "</span></div></div></div></div>"];
const i = (r) => {
  const [t, a] = createSignal(0);
  return createEffect(() => {
    a(r.value);
  }), ssr(F, ssrHydrationKey(), escape(r.label) || "Default Label", ssrAttribute("stroke", escape(r.color, true), false), `${282 - escape(parseInt(t()), true) / 100 * 282}`, escape(createComponent(y, { get value() {
    return t();
  }, cls: ["font-bold text-normal", "font-light text-xs"] })), escape(r.role));
};
var k = ["<div", ' class="', '"><div class="flex justify-center items-start gap-x-10 mt-8"><div class="flex flex-col justify-center items-center gap-2"><!--$-->', "<!--/--><!--$-->", '<!--/--></div><div class="flex flex-col gap-y-8"><div class="flex gap-x-10"><!--$-->', "<!--/--><!--$-->", '<!--/--></div><div class="flex gap-x-10"><!--$-->', "<!--/--><!--$-->", '<!--/--></div><div class="flex gap-x-10"></div></div></div></div>'];
function G(r) {
  const { data: t, seData: a } = et(), [s, B] = createSignal("animate-in fade-in zoom-inxx duration-700"), o = (u) => parseFloat(t() && t()[S.pltsOffGrid] && t()[S.pltsOffGrid][u]);
  return ssr(k, ssrHydrationKey(), `${escape(s(), true)}`, escape(createComponent(w, {})), escape(createComponent(b, {})), escape(createComponent(i, { label: "Battery Voltage", color: "#00FF7F", role: "Volt", get value() {
    return o("batteryVoltage");
  } })), escape(createComponent(i, { label: "Battery Current", color: "#FC74FD", role: "Ampere", get value() {
    return o("batteryCurrent");
  } })), escape(createComponent(i, { label: "SCC Voltage", color: "#87CEEB", role: "Volt", get value() {
    return o("sccVoltage");
  } })), escape(createComponent(i, { label: "SCC Current", color: "#FFA500", role: "Ampere", get value() {
    return o("sccCurrent");
  } })));
}
function L(r) {
  const t = Ie(), { auth: a } = P();
  return createComponent(f, { title: "Off Grid", get children() {
    return a() ? createComponent(G, {}) : t(void 0);
  } });
}

export { L as default };
//# sourceMappingURL=offgrid22.mjs.map
