import { createComponent, ssr, ssrHydrationKey, escape, ssrAttribute } from 'solid-js/web';
import { Show, For } from 'solid-js';
import { P as P$1, I as I$1, e as d, w as wt } from '../_/nitro.mjs';
import { P as P$2 } from './PageHeader-D4REBsYq.mjs';
import { m } from './smartgrid-DFx68aFs.mjs';
import { f as f$1 } from './content.layout-CFGC4ZWq.mjs';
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

var b = ["<article", ' class="', '"><div class="dash-card-image"><img', ' alt="', '" width="640" height="360" loading="lazy"><span class="dash-category"><!--$-->', "<!--/--><!--$-->", '<!--/--></span></div><div class="dash-card-body"><div class="dash-card-heading"><h3>', '</h3><span class="dash-card-icon">', "</span></div><p>", '</p><div class="dash-card-tags"><span>Model 3D</span><span>Monitoring & kontrol</span></div><a class="dash-open"', ">Buka <!--$-->", '<!--/--></a><details class="dash-info"><summary>Pelajari praktikum</summary><div>', "</div></details></div></article>"], v = ["<section", ' aria-labelledby="dash-plants-title"><div class="dash-section-heading"><div><h2 id="dash-plants-title">Pilih pembangkit</h2><p>Akses praktikum sesuai penugasan akun Anda.</p></div><span>Model 3D \xB7 Data log 5 detik</span></div><div class="dash-grid">', "</div></section>"], y = ["<section", ' class="dash-smartgrid" aria-labelledby="dash-grid-title"><div class="dash-smartgrid-icon">', '</div><div class="dash-smartgrid-copy"><span class="dash-eyebrow">PRAKTIKUM TERHUBUNG</span><h2 id="dash-grid-title">Smart Grid</h2><p>Pelajari pembagian daya pada 3 cluster dan 9 beban resistif dengan tegangan aktual dari alat.</p><span class="dash-grid-note">Memerlukan telemetri aktif dari pembangkit acuan.</span></div><a href="/smartgrid" class="dash-open">Buka Smart Grid</a></section>'], f = ["<div", ' class="dash-empty">Belum ada praktikum untuk akun ini. Hubungi pengelola untuk penugasan akses.</div>'], P = ["<div", ' class="dash-page font-poppins"><div class="dash-mobile-brand"><a href="/dashboard" aria-label="Dashboard SISGRID"><img src="/sisgrid-logo.svg" alt="Logo SISGRID" width="150" height="48"></a><!--$-->', "<!--/--></div><!--$-->", '<!--/--><section class="dash-welcome" aria-labelledby="dash-welcome-title"><div><span class="dash-eyebrow">LABORATORIUM ENERGI TERBARUKAN</span><h2 id="dash-welcome-title">Mulai praktikum Anda.</h2><p>Jelajahi model 3D, pantau pengukuran, dan kendalikan pembangkit dari satu tempat.</p></div><div class="dash-welcome-note"><strong>Belajar dari alat nyata</strong><p>Periksa koneksi dan kondisi alat pada halaman praktikum sebelum memulai pengujian.</p></div></section><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></div>"];
const w = [{ title: "PLTS", role: "plts", icon: "sun", category: "Tenaga surya", description: "Pelajari panel surya, konversi energi, dan kinerja sistem fotovoltaik.", extraInfo: `Praktikum Pembangkit Listrik Tenaga Surya (PLTS) ini dirancang untuk memberikan pemahaman mendalam mengenai teknologi energi terbarukan, khususnya tenaga surya.
Dalam praktikum ini, mahasiswa akan mempelajari:
1. Komponen utama PLTS seperti panel surya, inverter, baterai, dan pengontrol daya.
2. Prinsip kerja PLTS, mulai dari konversi energi matahari menjadi listrik hingga distribusi ke beban.
3. Perancangan sistem PLTS, perhitungan kebutuhan energi, efisiensi sistem, dan konfigurasi panel.
4. Simulasi dan implementasi sistem PLTS skala kecil.
Dengan memahami teknologi ini, mahasiswa diharapkan dapat mendukung transisi energi bersih di masa depan.`, url: "/plts", imageUrl: "/plts.jpg" }, { title: "PLTB", role: "pltb", icon: "wind", category: "Tenaga bayu", description: "Amati pengaruh aliran angin terhadap putaran turbin dan daya listrik.", extraInfo: `Praktikum PLTB (Pembangkit Listrik Tenaga Bayu) adalah kegiatan pembelajaran praktis untuk memahami prinsip kerja, komponen, dan teknologi yang digunakan dalam pembangkit listrik berbasis energi angin.
Mahasiswa akan mempelajari:
1. Konsep konversi energi angin menjadi energi listrik.
2. Pengoperasian berbagai jenis turbin angin dan sistem PLTB skala kecil.
3. Pengukuran kecepatan angin, daya listrik yang dihasilkan, dan analisis kinerja sistem.
4. Penerapan energi terbarukan dan dampaknya terhadap keberlanjutan lingkungan.
Melalui praktikum ini, mahasiswa tidak hanya belajar teori tetapi juga mendapat pengalaman langsung yang dapat diaplikasikan di dunia nyata.`, url: "/pltb", imageUrl: "/pltb.jpg" }, { title: "PLTMH", role: "pltmh", icon: "drop", category: "Tenaga mikrohidro", description: "Eksplorasi turbin Pelton, Crossflow, Kaplan, dan Francis dalam satu alat.", extraInfo: `Praktikum Pembangkit Listrik Tenaga Mikro Hidro (PLTMH) berfokus pada prinsip kerja, perancangan, instalasi, dan pengoperasian sistem PLTMH.
Dalam praktikum ini, mahasiswa akan mempelajari:
1. Observasi dan analisis lokasi untuk pembangkit mikro hidro.
2. Perancangan sistem PLTMH, termasuk perhitungan daya dan pemilihan turbin.
3. Simulasi atau instalasi sistem PLTMH skala kecil.
4. Evaluasi efisiensi dan kinerja sistem, serta solusi untuk permasalahan teknis.
Melalui praktikum ini, mahasiswa akan mendapatkan wawasan akademik dan keterampilan teknis dalam energi terbarukan.`, url: "/pltmh", imageUrl: "/pltmh.jpg" }];
function j(n) {
  const i = n.item;
  return ssr(b, ssrHydrationKey(), `dash-card dash-card-${escape(i.role, true)}`, ssrAttribute("src", escape(i.imageUrl, true), false), `Ilustrasi pembangkit ${escape(i.title, true)}`, escape(createComponent(wt, { get name() {
    return i.icon;
  }, class: "w-4 h-4" })), escape(i.category), escape(i.title), escape(createComponent(wt, { get name() {
    return i.icon;
  }, class: "w-6 h-6" })), escape(i.description), ssrAttribute("href", escape(i.url, true), false), escape(i.title), escape(i.extraInfo));
}
function T() {
  const { auth: n } = P$1(), i = () => w.filter((l) => {
    var _a, _b;
    return ["root", "admin", "dosen", "asisten"].includes((_a = n()) == null ? void 0 : _a.role) || l.role === ((_b = n()) == null ? void 0 : _b.role);
  });
  return ssr(P, ssrHydrationKey(), escape(createComponent(I$1, { compact: true })), escape(createComponent(P$2, { title: "Dashboard", get icon() {
    return createComponent(d, { class: "w-10 h-10 sm:w-12 sm:h-12" });
  } })), escape(createComponent(Show, { get when() {
    return i().length;
  }, get children() {
    return ssr(v, ssrHydrationKey(), escape(createComponent(For, { get each() {
      return i();
    }, children: (l) => createComponent(j, { item: l }) })));
  } })), escape(createComponent(Show, { get when() {
    var _a;
    return m((_a = n()) == null ? void 0 : _a.role);
  }, get children() {
    return ssr(y, ssrHydrationKey(), escape(createComponent(d, { class: "w-9 h-9" })));
  } })), escape(createComponent(Show, { get when() {
    var _a;
    return !i().length && !m((_a = n()) == null ? void 0 : _a.role);
  }, get children() {
    return ssr(f, ssrHydrationKey());
  } })));
}
var L = ["<div", ' class="flex flex-row justify-center items-center min-h-screen w-full"><h1 class="font-light text-gray-600 text-4xl">Loading .....</h1></div>'];
function I(n) {
  return ssr(L, ssrHydrationKey());
}
function R() {
  const { auth: n } = P$1();
  return createComponent(f$1, { bg: "bg-sisgrid-bg", get children() {
    return createComponent(Show, { get when() {
      var _a;
      return (_a = n()) == null ? void 0 : _a.username;
    }, get fallback() {
      return createComponent(I, {});
    }, get children() {
      return createComponent(T, {});
    } });
  } });
}

export { R as default };
//# sourceMappingURL=dashboard2.mjs.map
