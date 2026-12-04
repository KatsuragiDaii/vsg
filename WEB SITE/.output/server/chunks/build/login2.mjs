import { ssr, ssrHydrationKey, escape, createComponent, ssrAttribute } from 'solid-js/web';
import { onMount, createSignal, Show } from 'solid-js';
import { P, f as Ie, C } from '../_/nitro.mjs';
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

const b = "_formcontainer_v194u_1", g = "_label_v194u_32", p = { formcontainer: b, label: g };
var v = ["<div", ' class=""><h1 class="', '">', "</h1></div>"];
function x(r) {
  const { msg: e, setMsg: s } = C();
  return createComponent(Show, { get when() {
    return e();
  }, get children() {
    return ssr(v, ssrHydrationKey(), "text-sm font-light", escape(e()));
  } });
}
var h = ["<div", ' class="', '"><div class="text-center mb-8"><h1 class="font-serif text-xl font-bold">WELCOME</h1><p class="font-serif text-lg">PRAKTIKUM PENERAPAN SISTEM</p><p class="font-serif text-lg">CERDAS ENERGI BARU TERBARUKAN</p></div><div class="w-full max-w-sm flex flex-col justify-center items-center"><form class="w-full"><label class="block mb-2 font-medium text-gray-700">Username:<input type="text"', ' class="block w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring focus:ring-blue-200"></label><label class="block mb-4 font-medium text-gray-700">Password:<input type="password"', ' class="block w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring focus:ring-blue-200"></label><!--$-->', '<!--/--><button type="submit" class="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300">Login</button></form></div></div>'];
function w() {
  P();
  const [r, e] = createSignal(""), [s, A] = createSignal("");
  return Ie(), ssr(h, ssrHydrationKey(), `${escape(p.formcontainer, true)} min-h-64 flex flex-col p-8 justify-center items-center bg-white shadow-lg rounded-lg`, ssrAttribute("value", escape(r(), true), false), ssrAttribute("value", escape(s(), true), false), escape(createComponent(x, {})));
}
var y = ["<div", ' class="relative h-screen w-full bg-gray-800"><img src="/update.jpg" alt="Background" class="absolute inset-0 h-full w-full object-cover"><div class="absolute inset-0 bg-black bg-opacity-10"></div><div class="relative z-10 flex flex-col items-center justify-center h-full text-white px-4"><div class="flex flex-row-reverse bg-green-300x w-full">', "</div></div></div>"];
function U(r) {
  const { auth: e } = P(), s = Ie();
  return onMount(() => {
    e() && e().username && s("/dashboard");
  }), ssr(y, ssrHydrationKey(), escape(createComponent(w, {})));
}

export { U as default };
//# sourceMappingURL=login2.mjs.map
