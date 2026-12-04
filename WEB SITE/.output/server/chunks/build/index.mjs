import { ssr, ssrHydrationKey, escape, createComponent } from 'solid-js/web';
import { P } from './auth.context.mjs';
import { I as Ie } from './routing.mjs';
import 'solid-js';

var n=["<div",' class="text-center max-w-3xl h-screen "><div class="flex flex-col justify-center items-center h-full"><h1 class="text-3xl sm:text-4xl md:text-5xl font-light mb-4">Selamat Datang Pada Praktikum Energi Baru Terbarukan</h1><p class="text-lg sm:text-xl md:text-2xl mb-8">Silahkan Login Terlebih Dahulu!</p><button class="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg animate-bounce repeat-infinite">',"</button></div></div>"];function o(){Ie();const{auth:u,isLogin:l}=P();return ssr(n,ssrHydrationKey(),l()?"MORE":"LOGIN")}var c=["<div",' class="relative w-full bg-gray-800"><img src="/update.jpg" alt="Background" class="absolute inset-0 h-full w-full object-cover"><div class="absolute inset-0 bg-black bg-opacity-50"></div><div class="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">',"</div></div>"];const f=()=>ssr(c,ssrHydrationKey(),escape(createComponent(o,{})));

export { f as default };
//# sourceMappingURL=index.mjs.map
