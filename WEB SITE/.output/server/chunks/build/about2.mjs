import { ssr, ssrHydrationKey, escape } from 'solid-js/web';
import { createSignal, onMount, onCleanup } from 'solid-js';

var b = ["<div", ' class="relative h-screen w-full bg-gray-800"><img src="/update.jpg" alt="Background" class="absolute inset-0 h-full w-full object-cover"><div class="absolute inset-0 bg-black bg-opacity-50"></div><div class="relative z-10 flex flex-col items-center justify-center h-full text-white px-4"><div class="text-center max-w-3xl"><h1 class="text-3xl md:text-4xl font-extralight mb-4">', '</h1><p class="text-lg md:text-xl font-light leading-relaxed">', '</p></div><div class="absolute inset-x-0 top-1/2 transform -translate-y-1/2 flex justify-between px-8"><button class="p-2 bg-gray-700 hover:bg-gray-600 rounded-full">\u276E</button><button class="p-2 bg-gray-700 hover:bg-gray-600 rounded-full">\u276F</button></div><div class="mt-4 flex space-x-2">', "</div></div></div>"], c = ["<span", ' class="', '"></span>'];
function v() {
  const [a, l] = createSignal(0), [m, h] = createSignal(false);
  let g;
  const e = [{ title: "Selamat datang di Praktikum Energi Baru Terbarukan!", description: "Praktikum ini dirancang untuk memberikan pengalaman langsung dan mendalam tentang teknologi pembangkit listrik berbasis energi baru terbarukan, yang menjadi solusi masa depan untuk kebutuhan energi berkelanjutan. Dalam laboratorium kami yang canggih, Anda akan mengeksplorasi, menganalisis, dan mengoperasikan tiga jenis pembangkit listrik utama: Pembangkit Listrik Tenaga Surya (PLTS), Pembangkit Listrik Tenaga Bayu (PLTB), dan Pembangkit Listrik Tenaga Mikrohidro (PLTMH)." }, { title: "Fitur Unggulan Praktikum", description: "Praktikum ini memberikan pengalaman komprehensif pada tiga jenis pembangkit listrik berbasis energi baru terbarukan, yaitu PLTS, PLTB, dan PLTMH, yang dirancang untuk melatih mahasiswa memahami teknologi dan penerapan sistem energi berkelanjutan. Pada PLTS, mahasiswa akan mempelajari teknologi Photovoltaic (PV) untuk memahami konversi energi menjadi listrik, menguasai sistem On-Grid untuk integrasi dengan jaringan utama serta pengelolaan surplus daya, dan mendalami sistem Off-Grid yang memungkinkan pengelolaan energi mandiri menggunakan baterai." }, { title: "Tujuan Utama Praktikum", description: "Tujuan utama dari praktikum ini adalah untuk membekali mahasiswa dengan keterampilan praktis dan pemahaman mendalam mengenai perancangan, pengoperasian, dan pengelolaan sistem pembangkit listrik berbasis energi baru terbarukan, seperti PLTS, PLTB, dan PLTMH, sehingga mereka mampu memahami prinsip kerja, efisiensi, serta tantangan teknis yang terkait." }], u = () => {
    l((a() + 1) % e.length);
  };
  let i;
  const d = () => {
    i = setInterval(() => {
      m() || u();
    }, 1500);
  };
  return onMount(() => {
    d();
  }), onCleanup(() => {
    clearInterval(i), clearTimeout(g);
  }), ssr(b, ssrHydrationKey(), escape(e[a()].title), escape(e[a()].description), escape(e.map((f, k) => ssr(c, ssrHydrationKey(), `h-3 w-3 rounded-full ${a() === k ? "bg-white" : "bg-gray-500"}`))));
}

export { v as default };
//# sourceMappingURL=about2.mjs.map
