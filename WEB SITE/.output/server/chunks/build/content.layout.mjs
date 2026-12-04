import { createComponent, ssr, ssrHydrationKey, escape } from 'solid-js/web';
import { createSignal, onMount, Show } from 'solid-js';

var c=["<div",' class="','">',"</div>"];function f(e){const[n,r]=createSignal(!1);return onMount(()=>{r(!0);}),createComponent(Show,{get when(){return n()},get children(){return ssr(c,ssrHydrationKey(),`min-h-full min-w-0 w-full px-4 py-2 ${escape(e.bg,!0)||"bg-gray-100"}`,escape(e.children))}})}

export { f };
//# sourceMappingURL=content.layout.mjs.map
