import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { f } from './content.layout-CFGC4ZWq.mjs';
import { onMount } from 'solid-js';
import { P as P$1, g as et } from '../_/nitro.mjs';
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

var x = ["<div", ' class="p-4 h-screen"><div class="relative overflow-x-auto"><table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400"><thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"><tr><th scope="col" class="px-6 py-3">User name</th><th scope="col" class="px-6 py-3">Role</th><th scope="col" class="px-6 py-3">Password</th><th scope="col" class="px-6 py-3">Action</th></tr></thead><tbody>', "</tbody></table></div></div>"], y = ["<tr", ' class="bg-white border-b dark:bg-gray-800 dark:border-gray-700"><th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">', '</th><td class="px-6 py-4">', '</td><td class="px-6 py-4"><div class="relative mt-6"><input', ' id="', '"', ' placeholder=" " class="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-500 transition duration-200" required><button type="button" class="absolute right-4 top-2 text-gray-500 focus:outline-none">', '</button></div></td><td class="px-6 py-4"><div class="flex flex-row gap-2"><button class="">Edit</button><button class="">Hapus</button></div></td></tr>'];
function h(b) {
  const { auth: p } = P$1(), { users: r, togglePassword: g, findAllUser: d } = et();
  return onMount(() => {
    d(p().token);
  }), ssr(x, ssrHydrationKey(), r() && escape(r().map((t) => ssr(y, ssrHydrationKey() + ssrAttribute("id", escape(t.id, true), false), escape(t.name), escape(t.role), ssrAttribute("type", t.showPassword ? "text" : "password", false), `${escape(t.id, true)}-password`, ssrAttribute("value", escape(t.password, true), false), t.showPassword ? "Hide" : "Show"))));
}
function P() {
  return createComponent(f, { title: "Pengaturan User", get children() {
    return createComponent(h, {});
  } });
}

export { P as default };
//# sourceMappingURL=users2.mjs.map
