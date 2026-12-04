import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { P } from '../_/nitro.mjs';
import { createSignal, createMemo, Show } from 'solid-js';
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

var v = ["<label", ' for="se" class="block text-sm font-medium text-gray-700">Role</label>'], h = ["<select", ' id="countries"', ' class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"><option', ">Choose a role</option><option", ' value="admin">Admin</option><option', ' value="dosen">Dosen</option><option', ' value="asisten">Asisten</option><option', ' value="plts">plts</option><option', ' value="pltb">pltb</option><option', ' value="pltmh">pltmh</option></select>'], y = ["<div", ' class="bg-white shadow-lg rounded-lg p-6 w-96 "><form><div class="mb-4"><label for="name" class="block text-sm font-medium text-gray-700">Name</label><input type="text" id="name" name="name" required', ' class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2" placeholder="John Doe"></div><div class="mb-4">', '</div><div class="flex items-center justify-between"><button type="submit" class="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">Save Changes</button></div></form></div>'];
function w(i) {
  const { auth: o } = P(), [u, d] = createSignal(""), [C, p] = createSignal(""), [t, c] = createSignal("");
  return createMemo(() => {
    o() && (d(o().username), p(o().password), c(o().role));
  }), ssr(y, ssrHydrationKey(), ssrAttribute("value", escape(u(), true), false), escape(createComponent(Show, { get when() {
    return o().role !== "praktikan";
  }, get children() {
    return [ssr(v, ssrHydrationKey()), ssr(h, ssrHydrationKey(), ssrAttribute("value", escape(t(), true), false), ssrAttribute("selected", !t(), true), ssrAttribute("selected", t() === "admin", true), ssrAttribute("selected", t() === "dosen", true), ssrAttribute("selected", t() === "asisten", true), ssrAttribute("selected", t() === "plts", true), ssrAttribute("selected", t() === "pltb", true), ssrAttribute("selected", t() === "pltmh", true))];
  } })));
}
var x = ["<div", ' class="h-full w-full flex justify-center items-center">', "</div>"];
function k(i) {
  return ssr(x, ssrHydrationKey(), escape(createComponent(w, {})));
}
function N() {
  return createComponent(f, { title: "User Profile", get children() {
    return createComponent(k, {});
  } });
}

export { N as default };
//# sourceMappingURL=profile2.mjs.map
