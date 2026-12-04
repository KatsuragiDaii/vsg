import { ssr, ssrHydrationKey, escape, ssrAttribute, createComponent } from 'solid-js/web';
import { createSignal, onMount, onCleanup, Show } from 'solid-js';
import { P as P$1, i as $t } from '../_/nitro.mjs';

var v = ["<a", ' class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">', "</a>"], x = ["<p", ' class="cursor-pointer block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">', "</p>"], y = ["<div", ' class="', '"><div class="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></div></div>"];
function w(a) {
  const { logout: o } = P$1(), { auth: r } = P$1(), s = (t) => t.url ? ssr(v, ssrHydrationKey() + ssrAttribute("href", escape(t.url, true), false), escape(t.label)) : ssr(x, ssrHydrationKey(), escape(t.label));
  return ssr(y, ssrHydrationKey(), `absolute z-20 right-0 top-full mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 ${a.hidden ? "hidden" : ""}`, escape(createComponent(s, { label: "Profile", url: "/profile" })), escape(createComponent(Show, { get when() {
    return r() && ["root", "admin", "dosen", "asisten"].findIndex((t) => t === r().role) > 0;
  }, get children() {
    return createComponent(s, { label: "Pengaturan User", url: "/users" });
  } })), escape(createComponent(s, { label: "Logout", callback: () => o() })));
}
var k = ["<header", ' class="flex items-center justify-between gap-4 font-poppins"><div class="flex items-center gap-4 min-w-0"><span class="shrink-0 text-sisgrid-ink">', '</span><h1 class="text-2xl sm:text-3xl lg:text-[40px] leading-tight font-bold text-sisgrid-ink">', '</h1></div><div class="relative shrink-0"><button type="button" class="flex items-center gap-3 rounded-full p-1 pr-2 hover:bg-black/5" aria-haspopup="menu"', "><!--$-->", '<!--/--><span class="hidden sm:inline text-sm font-bold text-sisgrid-ink capitalize">', "</span></button><!--$-->", "<!--/--></div></header>"];
function P(a) {
  const { auth: o } = P$1(), [r, s] = createSignal(false);
  return onMount(() => {
    const t = (c) => {
    }, u = (c) => {
      c.key === "Escape" && s(false);
    };
    document.addEventListener("mousedown", t), document.addEventListener("keydown", u), onCleanup(() => {
      document.removeEventListener("mousedown", t), document.removeEventListener("keydown", u);
    });
  }), ssr(k, ssrHydrationKey(), escape(a.icon), escape(a.title), ssrAttribute("aria-expanded", escape(r(), true), false), escape(createComponent($t, { class: "w-10 h-10" })), o() && escape(o().username), escape(createComponent(w, { get hidden() {
    return !r();
  } })));
}

export { P };
//# sourceMappingURL=PageHeader-D4REBsYq.mjs.map
