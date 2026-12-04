import { ssr, ssrHydrationKey, escape, createComponent } from 'solid-js/web';
import { y } from './components-SsghoEtJ.mjs';
import 'solid-js';
import '../_/nitro.mjs';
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

var a = ["<main", ' class="text-center mx-auto text-gray-700 p-4"><h1 class="max-6-xs text-6xl text-sky-700 font-thin uppercase my-16">Not Found</h1><p class="mt-8">Visit <a href="https://solidjs.com" target="_blank" class="text-sky-600 hover:underline">solidjs.com</a> to learn how to build Solid apps.</p><p class="my-4"><!--$-->', "<!--/--> - <!--$-->", "<!--/--></p></main>"];
function p() {
  return ssr(a, ssrHydrationKey(), escape(createComponent(y, { href: "/", class: "text-sky-600 hover:underline", children: "Home" })), escape(createComponent(y, { href: "/about", class: "text-sky-600 hover:underline", children: "About Page" })));
}

export { p as default };
//# sourceMappingURL=_...404_2.mjs.map
