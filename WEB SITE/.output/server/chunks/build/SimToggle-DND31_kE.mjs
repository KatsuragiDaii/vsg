import { ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';

var i = ["<div", ' class="', '" data-control-box><span class="flex-1 text-center text-[15px] font-bold">', "</span><button", ' type="button" role="switch"', "", ' class="', '"><span class="', '"></span></button></div>'];
function d(e) {
  return ssr(i, ssrHydrationKey(), `flex items-center rounded-lg bg-sisgrid px-4 py-3 font-poppins text-white ${e.disabled ? "opacity-50" : ""}`, escape(e.label), ssrAttribute("id", escape(e.id, true), false), ssrAttribute("aria-checked", escape(e.checked, true), false) + ssrAttribute("aria-label", escape(e.label, true), false) + ssrAttribute("aria-describedby", escape(e.describedBy, true), false), ssrAttribute("disabled", e.disabled, true), `relative ml-2 h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed ${e.checked ? "bg-emerald-400" : "bg-gray-500"}`, `absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-gray-100 shadow transition-transform ${e.checked ? "translate-x-5" : ""}`);
}

export { d };
//# sourceMappingURL=SimToggle-DND31_kE.mjs.map
