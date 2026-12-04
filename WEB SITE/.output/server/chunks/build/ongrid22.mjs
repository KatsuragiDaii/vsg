import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { createSignal, createEffect } from 'solid-js';
import { f as Ie, P, g as et, S } from '../_/nitro.mjs';
import { b, y as y$1 } from './GrafikTrent-D7trzM2P.mjs';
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

var h = ["<div", ' class="flex flex-col justify-center item-center bg-gray-00 p-4 rounded-lg w-full md:w-[180px] h-[180px] shadow-lg"><h1 class="text-center text-m font-bold text-gray-800 mb-4">', '</h1><div class="flex justify-center items-center h-screen"><div class="relative w-60 md:w-24 h-24"><svg viewBox="0 0 100 100" class="absolute w-full h-full transform rotate-[-90deg]"><circle cx="50" cy="50" r="45" stroke="gray" stroke-width="10" fill="none"></circle><circle cx="50" cy="50" r="45"', ' stroke-width="10" fill="none" stroke-dasharray="282" stroke-dashoffset="', '" stroke-linecap="round"></circle></svg><div class="absolute inset-0 flex flex-col justify-center items-center"><span class="text-lg font-bold">', '</span><span class="text-m font-bold">', "</span></div></div></div></div>"];
const o = (l) => {
  const [r, s] = createSignal(0);
  return createEffect(() => {
    s(l.value);
  }), ssr(h, ssrHydrationKey(), escape(l.label) || "Metering", ssrAttribute("stroke", escape(l.color, true), false), `${282 - escape(parseInt(r()), true) / 100 * 282}`, escape(createComponent(y$1, { get value() {
    return r();
  }, cls: ["font-bold text-normal", "font-light text-xs"] })), escape(l.role));
};
var y = ["<div", ' class="', '"><div class="flex flex-col items-center"><div class="mt-8 flex flex-col gap-y-4 gap-x-10 md:flex-row"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--></div><div class="mt-8 flex flex-col gap-x-10 md:flex-row"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--></div><div class="mt-8 flex gap-x-10">', "</div></div></div>"];
function F(l) {
  const { data: r } = et(), [s, w] = createSignal("animate-in fade-in zoom-inxx duration-700"), a = (d) => r() && r()[S.pltsOnGrid] && r()[S.pltsOnGrid][d];
  return ssr(y, ssrHydrationKey(), `${escape(s(), true)}`, escape(createComponent(o, { label: "DC Current", color: "#FFD700", role: "Ampere", get value() {
    return a("dcCurrent");
  } })), escape(createComponent(o, { label: "DC Voltage", color: "#40E0D0", role: "Volt", get value() {
    return a("dcVoltage");
  } })), escape(createComponent(o, { label: "PV Power", color: "#FF69B4", role: "Watt", get value() {
    return a("pvPower");
  } })), escape(createComponent(o, { label: "AC Current", color: "#1F51FF", role: "Ampere", get value() {
    return a("acCurrent");
  } })), escape(createComponent(o, { label: "AC Voltage", color: "#32CD32", role: "Volt", get value() {
    return a("acVoltage");
  } })), escape(createComponent(o, { label: "AC Frequency", color: "#FF5733", role: "Hz", get value() {
    return a("acFrequency");
  } })), escape(createComponent(b, {})));
}
function j() {
  const l = Ie(), { auth: r } = P();
  return createComponent(f, { title: "On Grid", get children() {
    return r() ? createComponent(F, {}) : l(void 0);
  } });
}

export { j as default };
//# sourceMappingURL=ongrid22.mjs.map
