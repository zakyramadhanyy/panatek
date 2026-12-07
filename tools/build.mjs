// Pembuat halaman situs Panatek.
// Header, footer, CTA penutup, dan data produk/artikel ada di sini; semua halaman dibuat ulang dari file ini.
// Jalankan dari folder proyek: node tools/build.mjs
// index.html ditulis tangan; skrip ini hanya mengganti header, footer, rail produk, dan kartu artikel di dalamnya.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const V = '20261207';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- Foto (Wikimedia Commons, kredit di footer) ---------- */
const C = 'https://upload.wikimedia.org/wikipedia/commons/thumb/';
const PH = {
  welder: { d: 'f/fe', f: 'Welder_at_work_%28Unsplash%29.jpg', w: 4608, h: 3440, alt: 'Juru las memotong pelat baja dengan obor, nyala api oranye' },
  warehouse: { d: 'a/a2', f: 'Modern_warehouse_with_pallet_rack_storage_system.jpg', w: 2400, h: 1870, alt: 'Gudang modern dengan rak palet bertingkat penuh barang' },
  gmaw: { d: 'a/aa', f: 'GMAW.welding.af.ncs.jpg', w: 1960, h: 2213, alt: 'Juru las mengelas MIG dengan percikan api' },
  pegboard: { d: '8/87', f: 'Various_tools_hanging_on_a_pegboard_in_a_workshop_setting_with_natural_light_filtering_in.jpg', w: 6016, h: 4016, alt: 'Tang, kunci, dan obeng tergantung di papan perkakas bengkel' },
  drill: { d: 'd/d9', f: 'Drill_bits_2017_G1.jpg', w: 5600, h: 3500, alt: 'Deretan mata bor spiral berjajar rapat' },
  pipes: { d: '9/9e', f: 'Assortment_of_rusty_pipes_1.jpg', w: 5311, h: 3276, alt: 'Tumpukan pipa baja di halaman gudang' },
  fall: { d: '4/41', f: 'Residential_construction_fall_arrest_%289256408986%29.jpg', w: 2736, h: 3648, alt: 'Pekerja naik tangga di rangka dinding kayu' },
  hinge: { d: 'f/f0', f: 'Hinge_on_blue_dumpster.jpg', w: 4832, h: 3614, alt: 'Engsel baja pada pintu logam biru' },
};
function img(key, { sizes = '100vw', pos = '', eager = false } = {}) {
  const p = PH[key], u = (n) => `${C}${p.d}/${p.f}/${n}px-${p.f}`;
  return `<img src="${u(1280)}" srcset="${u(960)} 960w, ${u(1280)} 1280w, ${u(1920)} 1920w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}${pos ? ` style="object-position: ${pos}"` : ''}>`;
}

/* ---------- Data produk (6 halaman detail) ---------- */
// Spesifikasi sengaja kosong: isi dari katalog resmi. Jangan menebak angka.
const PRODUCTS = [
  { slug: 'rilon-mesin-las-inverter', brand: 'Rilon', name: 'Mesin las inverter', div: 'teknik', cat: 'Mesin las',
    logos: [['rilon', 241, 104]],
    desc: 'Mesin las inverter Rilon untuk bengkel las, fabrikasi, dan pekerjaan di lokasi proyek. Bodinya ringkas sehingga mudah dibawa berpindah tempat.',
    specs: ['Tegangan input', 'Rentang arus las', 'Duty cycle', 'Diameter elektroda', 'Berat', 'Dimensi'],
    apps: ['Bengkel las dan fabrikasi', 'Pagar, teralis, dan konstruksi baja ringan', 'Perawatan mesin di pabrik'],
    models: [] },
  { slug: 'nantong-999-mesin-las-trafo', brand: 'Nantong 999', name: 'Mesin las trafo', div: 'teknik', cat: 'Mesin las',
    logos: [],
    desc: 'Mesin las trafo Nantong 999 untuk bengkel dengan pemakaian harian dan pekerjaan las berat.',
    specs: ['Tegangan input', 'Rentang arus las', 'Duty cycle', 'Diameter elektroda', 'Berat', 'Dimensi'],
    apps: ['Bengkel las dengan pemakaian harian', 'Fabrikasi konstruksi baja', 'Pekerjaan las pelat tebal'],
    models: [] },
  { slug: 'west-lake-mesin-bor-zwg-4', brand: 'West Lake', name: 'Mesin bor ZWG-4', div: 'teknik', cat: 'Mesin bor',
    logos: [['west-lake', 640, 136]],
    desc: 'Mesin bor West Lake seri ZWG-4 untuk pengeboran di bengkel, fabrikasi, dan perawatan pabrik.',
    specs: ['Daya', 'Kapasitas bor', 'Kecepatan putar', 'Tegangan', 'Berat'],
    apps: ['Pengeboran logam di bengkel', 'Fabrikasi dan perakitan', 'Perawatan pabrik'],
    models: ['ZWG-4'] },
  { slug: 'maxton-peralatan-teknik', brand: 'Maxton', name: 'Peralatan teknik', div: 'teknik', cat: 'Peralatan teknik',
    logos: [['maxton', 640, 152]],
    desc: 'Rangkaian peralatan teknik Maxton untuk bengkel, proyek, dan toko teknik.',
    specs: ['Jenis produk', 'Ukuran tersedia', 'Bahan', 'Kemasan'],
    apps: ['Bengkel umum dan otomotif', 'Proyek konstruksi', 'Stok toko teknik'],
    models: [] },
  { slug: 'alpha-azura-avalon-aksesoris-bangunan', brand: 'Alpha, Azura, dan Avalon', name: 'Aksesoris bangunan', div: 'bangunan', cat: 'Aksesoris bangunan',
    logos: [['alpha', 640, 159], ['azura', 640, 215], ['avalon', 640, 161]],
    desc: 'Aksesoris bangunan dari tiga brand, Alpha, Azura, dan Avalon, untuk proyek perumahan, renovasi, dan stok toko bangunan.',
    specs: ['Jenis produk', 'Bahan', 'Finishing', 'Ukuran tersedia'],
    apps: ['Proyek perumahan', 'Renovasi rumah dan kantor', 'Stok toko bangunan'],
    models: [] },
  { slug: 'karcher-k2-420-wd2-filter-kit', brand: 'Kärcher', name: 'K 2.420 dan WD 2 Filter Kit', div: 'teknik', cat: 'Alat pembersih',
    logos: [],
    desc: 'Kärcher K 2.420, pembersih bertekanan tinggi, dan WD 2 Filter Kit untuk penyedot debu basah dan kering WD 2.',
    specs: ['Tekanan', 'Debit air', 'Daya', 'Kapasitas tangki (WD 2)', 'Berat'],
    apps: ['Membersihkan lantai kerja dan area parkir', 'Membersihkan kendaraan dan peralatan', 'Kebersihan bengkel dan gudang'],
    models: ['K 2.420', 'WD 2 Filter Kit'] },
];
const fullName = (p) => `${p.name} ${p.brand}`;
// Huruf pertama kecil, kecuali kata yang memang kapital (K 2.420, ZWG-4)
const lcFirst = (t) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
const divName = { teknik: 'Peralatan teknik', bangunan: 'Aksesoris bangunan' };

/* ---------- Artikel ---------- */
const ARTICLES = [
  { slug: 'mesin-las-inverter-atau-trafo', cat: 'panduan', catName: 'Panduan memilih mesin', title: 'Mesin las inverter atau trafo: mana yang cocok untuk bengkel Anda?', photo: 'gmaw', live: true },
  { slug: '', cat: 'tips', catName: 'Tips pengelasan', title: 'Memilih elektroda sesuai ketebalan pelat', photo: 'pipes' },
  { slug: '', cat: 'perawatan', catName: 'Perawatan alat teknik', title: 'Merawat mesin las agar awet dipakai', photo: 'drill' },
  { slug: '', cat: 'bangunan', catName: 'Aksesoris bangunan', title: 'Memilih aksesoris pintu untuk proyek perumahan', photo: 'fall' },
];
const ART_CATS = [['tips', 'Tips pengelasan'], ['panduan', 'Panduan memilih mesin'], ['perawatan', 'Perawatan alat teknik'], ['bangunan', 'Aksesoris bangunan']];

const CITIES = [['Jakarta', 106.85, -6.2, -0.5, 'end'], ['Bandung', 107.6, -6.95, 1.1], ['Pekanbaru', 101.45, 0.5], ['Surabaya', 112.75, -7.25, -0.5], ['Bali', 115.2, -8.65, 0.9], ['Makassar', 119.4, -5.15]];

/* ---------- Potongan bersama ---------- */
const ICONS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></symbol>
  <symbol id="i-chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.4-4A8 8 0 1 1 8.6 19z"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/></symbol>
  <symbol id="i-camera" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></symbol>
  <symbol id="i-truck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></symbol>
  <symbol id="i-wrench" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6.5a4 4 0 0 0 5 5l-8 8a2 2 0 0 1-3-3l8-8a4 4 0 0 0-2-2z"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></symbol>
</svg>`;

function header(r, active) {
  const cur = (k) => (k === active ? ' aria-current="page"' : '');
  const curCls = (k) => (k === active ? ' is-active' : '');
  return `<header class="site-head" id="top">
  <div class="utility">
    <div class="container">
      <a href="${r}dealer-service-center.html" class="hide-s"><svg aria-hidden="true"><use href="#i-pin"/></svg>Dealer &amp; service center</a>
      <a href="${r}galeri.html" class="hide-s">Galeri</a>
      <a href="${r}kontak.html#faq">FAQ</a>
      <a href="https://wa.me/?text=Halo%20Panatek%2C%20saya%20ingin%20bertanya." data-wa="Halo Panatek, saya ingin bertanya."><svg aria-hidden="true"><use href="#i-chat"/></svg>Chat WhatsApp</a>
    </div>
  </div>
  <div class="mainbar">
    <div class="container">
      <a class="wordmark" href="${r}index.html" aria-label="PT. Panatek Mulya Sejahtera, ke beranda"><img src="${r}assets/logo/panatek-horizontal.png" width="559" height="144" alt=""></a>
      <ul class="nav">
        <li><a href="${r}tentang-kami.html"${cur('tentang')}>Tentang Kami</a></li>
        <li>
          <button class="menu-btn${curCls('produk')}" type="button" aria-expanded="false" aria-controls="dd-produk">Produk
            <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>
          </button>
          <div class="dropdown" id="dd-produk">
            <a href="${r}produk.html">Semua produk</a>
            <a href="${r}produk.html?divisi=teknik">Peralatan teknik</a>
            <a href="${r}produk.html?divisi=bangunan">Aksesoris bangunan</a>
            <a href="${r}produk.html#brand">Telusuri per brand</a>
          </div>
        </li>
        <li><a href="${r}dealer-service-center.html"${cur('dealer')}>Dealer &amp; Service Center</a></li>
        <li><a href="${r}artikel.html"${cur('artikel')}>Artikel</a></li>
        <li><a href="${r}kontak.html"${cur('kontak')}>Kontak</a></li>
      </ul>
      <a class="btn btn--sm" href="${r}kontak.html#penawaran">Minta Penawaran</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-panel" aria-label="Buka menu">
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true"><path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" stroke-width="1.8"/></svg>
      </button>
    </div>
  </div>
  <nav class="mobile-panel" id="mobile-panel" aria-label="Menu mobile">
    <a href="${r}index.html"${cur('home')}>Beranda</a>
    <a href="${r}tentang-kami.html"${cur('tentang')}>Tentang Kami</a>
    <a href="${r}produk.html"${cur('produk')}>Produk</a>
    <a href="${r}dealer-service-center.html"${cur('dealer')}>Dealer &amp; Service Center</a>
    <a href="${r}artikel.html"${cur('artikel')}>Artikel</a>
    <a href="${r}galeri.html"${cur('galeri')}>Galeri</a>
    <a href="${r}kontak.html"${cur('kontak')}>Kontak</a>
    <a class="btn" href="${r}kontak.html#penawaran">Minta Penawaran</a>
  </nav>
</header>`;
}

const CREDITS = `<p data-credits hidden>Photographs: <a href="https://commons.wikimedia.org/wiki/File:Construction_workers_in_Mexico.jpg">Tomascastelazo</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Various_tools_hanging_on_a_pegboard_in_a_workshop_setting_with_natural_light_filtering_in.jpg">Shixart1985</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Zimmermann_nagelt_Verschalung-20160531-RM-110839.jpg">Reinhold Möller Ermell</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:A_bunch_of_rebar_up_close.jpg">W.carter</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Shower_of_Sparks.jpg">Colowokanga</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Residential_construction_fall_prevention_(9253627281).jpg">NIOSH</a> (public domain), <a href="https://commons.wikimedia.org/wiki/File:Warehouse-plastic_industry2.jpg">Cjp24</a> (CC BY-SA 3.0), <a href="https://commons.wikimedia.org/wiki/File:Assortment_of_rusty_pipes_1.jpg">W.carter</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Haltern_am_See,_Sythen,_Werkzeughalle_der_Quarzwerke_--_2015_--_01117.jpg">Dietmar Rabich</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:DIY_means_choosing_the_right_tool_for_the_purpose_-_a_watchmaker%27s_nightmare.jpg">Franz van Duns</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:GMAW.welding.af.ncs.jpg">William M. Plate Jr.</a> (public domain), <a href="https://commons.wikimedia.org/wiki/File:Mig_wielder.jpg">Luke Haggart</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Hinge_on_blue_dumpster.jpg">W.carter</a> (CC0), <a href="https://commons.wikimedia.org/wiki/File:Wasserhahn.jpg">Matthew Bowden</a> (attribution), <a href="https://commons.wikimedia.org/wiki/File:Kopenhagen_(DK),_Christiansborg_--_2017_--_1485.jpg">Dietmar Rabich</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Steel_iron_construction_worker_-_8338.jpg">Jorge Royan</a> (CC BY-SA 3.0), <a href="https://commons.wikimedia.org/wiki/File:Making_sparks_for_parts_(8625882).jpg">U.S. Air Force</a> (public domain), <a href="https://commons.wikimedia.org/wiki/File:Welder_at_work_(Unsplash).jpg">Chetan Menaria</a> (CC0), <a href="https://commons.wikimedia.org/wiki/File:Modern_warehouse_with_pallet_rack_storage_system.jpg">Axisadman</a> (CC BY-SA 3.0), <a href="https://commons.wikimedia.org/wiki/File:Drill_bits_2017_G1.jpg">George Chernilevsky</a> (public domain), <a href="https://commons.wikimedia.org/wiki/File:Residential_construction_fall_arrest_(9256408986).jpg">NIOSH</a> (public domain), Wikimedia Commons.</p>`;

function footer(r) {
  return `<footer class="foot dark">
  <div class="container">
    <div class="foot-grid">
      <div class="foot-contact">
        <a class="foot-logo" href="${r}index.html" aria-label="PT. Panatek Mulya Sejahtera, ke beranda"><img src="${r}assets/logo/panatek-vertical-white.png" width="369" height="360" alt="" loading="lazy"></a>
        <h2>Hubungi kami</h2>
        <p>Supplier peralatan teknik dan aksesoris bangunan sejak 1978. Glodok, Jakarta Barat.</p>
        <a class="btn btn--sm" href="https://wa.me/?text=Halo%20Panatek%2C%20saya%20ingin%20bertanya." data-wa="Halo Panatek, saya ingin bertanya."><svg aria-hidden="true"><use href="#i-chat"/></svg>Chat WhatsApp</a>
      </div>
      <div class="foot-cols">
        <nav aria-label="Perusahaan"><h2>Perusahaan</h2><ul><li><a href="${r}tentang-kami.html">Tentang Kami</a></li><li><a href="${r}tentang-kami.html#sejarah">Sejarah</a></li><li><a href="${r}galeri.html">Galeri</a></li><li><a href="${r}kontak.html">Kontak</a></li></ul></nav>
        <nav aria-label="Produk"><h2>Produk</h2><ul><li><a href="${r}produk.html">Semua produk</a></li><li><a href="${r}produk.html?divisi=teknik">Peralatan teknik</a></li><li><a href="${r}produk.html?divisi=bangunan">Aksesoris bangunan</a></li><li><a href="${r}produk.html#brand">Telusuri per brand</a></li></ul></nav>
        <nav aria-label="Dukungan"><h2>Dukungan</h2><ul><li><a href="${r}dealer-service-center.html">Dealer &amp; service center</a></li><li><a href="${r}dealer-service-center.html#garansi">Garansi &amp; purna jual</a></li><li><a href="${r}dealer-service-center.html#jadi-dealer">Jadi dealer Panatek</a></li><li><a href="${r}kontak.html#faq">FAQ</a></li></ul></nav>
        <nav aria-label="Artikel"><h2>Artikel</h2><ul><li><a href="${r}artikel.html">Semua artikel</a></li><li><a href="${r}artikel.html?kategori=panduan">Panduan memilih mesin</a></li><li><a href="${r}artikel.html?kategori=perawatan">Perawatan alat teknik</a></li><li><a href="${r}kontak.html#penawaran">Minta penawaran</a></li></ul></nav>
      </div>
    </div>
    <div class="foot-base">
      <p>© 2026 PT. Panatek Mulya Sejahtera</p>
      ${CREDITS}
    </div>
  </div>
</footer>`;
}

/* CTA penutup satu layar, bentuknya sama dengan beranda */
function finalCta(r, title = ['Siap memulai', 'proyek Anda?'], sub = 'Ceritakan kebutuhan Anda. Tim penjualan Panatek membalas lewat WhatsApp.', produk = '') {
  const u = (n) => `https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Making_sparks_for_parts_%288625882%29.jpg/${n}px-Making_sparks_for_parts_%288625882%29.jpg`;
  return `<section class="final-cta dark" id="cta-penutup" aria-labelledby="cta-title">
    <div class="fcta-pin">
      <figure class="fcta-media" data-slot="penawaran" data-alt="Foto tim, gudang, atau produk Panatek">
        <img src="${u(1920)}" srcset="${u(1280)} 1280w, ${u(1920)} 1920w" sizes="100vw" width="8256" height="5504" alt="Helm las dan sarung tangan las di meja kerja bengkel" loading="lazy">
        <span class="fcta-shade" data-keep aria-hidden="true"></span>
      </figure>
      <div class="container fcta-body">
        <h2 class="fcta-title" id="cta-title"><span class="ln"><span>${title[0]}</span></span> <span class="ln"><span>${title[1]}</span></span></h2>
        <p class="fcta-sub">${sub}</p>
        <div class="fcta-actions">
          <a class="btn" href="${r}kontak.html${produk ? `?produk=${produk}` : ''}#penawaran">Minta Penawaran</a>
          <a class="btn btn--outline" href="${r}dealer-service-center.html">Cari dealer terdekat</a>
        </div>
      </div>
    </div>
  </section>`;
}

function page({ file, depth = 0, title, desc, active, body, scripts = '' }) {
  const r = depth ? '../'.repeat(depth) : '';
  return `<!DOCTYPE html>
<!-- Dibuat oleh tools/build.mjs. Ubah isi halaman di sana, lalu jalankan: node tools/build.mjs -->
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="icon" type="image/png" href="${r}assets/logo/favicon-64.png">
<link rel="apple-touch-icon" href="${r}assets/logo/apple-touch-icon.png">
<link rel="stylesheet" href="${r}styles.css?v=${V}">
<script>
  document.documentElement.classList.add('js');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('motion');
    setTimeout(function () { if (!window.__motionReady) document.documentElement.classList.remove('motion'); }, 4000);
  }
</script>
</head>
<body>
<a class="skip" href="#main">Lewati ke konten</a>
<div class="scroll-progress" aria-hidden="true"><span></span></div>

${ICONS}

${header(r, active)}

<main id="main">
${body(r)}
</main>

${footer(r)}

<script src="${r}site.js?v=${V}"></script>${scripts}
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="${r}motion.js?v=${V}"></script>
</body>
</html>
`;
}

function crumbs(r, items) {
  return `<nav class="crumbs" aria-label="Lokasi halaman"><ol><li><a href="${r}index.html">Beranda</a></li>${items.map(([t, h]) => (h ? `<li><a href="${r}${h}">${t}</a></li>` : `<li><span aria-current="page">${t}</span></li>`)).join('')}</ol></nav>`;
}
function pageHead(r, { trail, h1, lede, actions = '', id = 'page-title' }) {
  return `<section class="page-head" aria-labelledby="${id}">
    <div class="container">
      ${crumbs(r, trail)}
      <div class="page-head-grid">
        <h1 class="page-title" id="${id}">${h1}</h1>
        <div>
          <p class="lede">${lede}</p>
          ${actions ? `<div class="actions">${actions}</div>` : ''}
        </div>
      </div>
    </div>
  </section>`;
}
const band = (key, pos = '50% 50%') => `<figure class="page-band" data-pimg="0.14" data-slot="band" data-alt="${esc(PH[key].alt)}">${img(key, { eager: true, pos })}</figure>`;
const slot = (name, label) => `<figure class="ph-slot" data-slot="${name}" data-alt="${esc(label)}"><div class="ph"><svg aria-hidden="true"><use href="#i-camera"/></svg><span>${label}</span></div></figure>`;
const fill = (t) => `<span class="fill">${t}</span>`;

function logoTile(r, p, cls = 'logo-tile') {
  if (!p.logos.length) return `<figure class="${cls}"><span class="wordlogo">${p.brand}</span></figure>`;
  return `<figure class="${cls}${p.logos.length > 1 ? ' logo-tile--stack' : ''}">${p.logos.map(([f, w, h]) => `<img src="${r}assets/brands/${f}.png" width="${w}" height="${h}" alt="Logo ${f === 'west-lake' ? 'West Lake' : f[0].toUpperCase() + f.slice(1)}" loading="lazy">`).join('')}</figure>`;
}
function prodCard(r, p, tag = 'li') {
  return `<${tag} class="prod" data-div="${p.div}">${logoTile(r, p)}<div class="body"><h3>${p.name}</h3><p>${p.brand}. ${divName[p.div]}.</p><a class="btn btn--outline btn--sm" href="${r}produk/${p.slug}.html" aria-label="Lihat detail ${esc(fullName(p))}">Lihat detail</a></div></${tag}>`;
}
const faq = (items, open = true) => `<div class="faq-list">${items.map(([q, a], i) => `<details${open && i === 0 ? ' open' : ''}><summary>${q}<span class="plus" aria-hidden="true"></span></summary><p>${a}</p></details>`).join('')}</div>`;

/* ---------- Halaman ---------- */
const pages = [];

/* Tentang Kami */
pages.push({ file: 'tentang-kami.html', active: 'tentang', title: 'Tentang Kami | Panatek', desc: 'Profil PT. Panatek Mulya Sejahtera: berawal dari toko di Glodok pada 1978, kini memasok peralatan teknik dan aksesoris bangunan lewat 160+ dealer.',
  body: (r) => `
  ${pageHead(r, { trail: [['Tentang Kami']], h1: 'Dari toko di Glodok ke 160+ dealer', lede: 'PT. Panatek Mulya Sejahtera memasok peralatan teknik dan aksesoris bangunan sejak 1978.' })}
  ${band('welder', '50% 40%')}

  <section class="sec" id="profil" aria-labelledby="profil-title">
    <div class="container split split--top">
      <div data-reveal>
        <h2 class="h2" id="profil-title">Profil perusahaan</h2>
        <div class="prose">
          <p>Panatek berawal dari sebuah toko di Glodok, Jakarta Barat, pada 1978. Pada 2003 usaha ini menjadi PT. Panatek Mulya Sejahtera.</p>
          <p>Kami melayani dua divisi: peralatan teknik untuk bengkel dan industri, serta aksesoris bangunan untuk proyek dan toko bangunan.</p>
        </div>
      </div>
      <ul class="datalist" data-stagger aria-label="Panatek dalam angka">
        <li><b class="num">1978</b><span>Berdiri sejak</span></li>
        <li><b class="num">160+</b><span>Dealer se-Indonesia</span></li>
        <li><b class="num">6</b><span>Kota service center</span></li>
        <li><b class="num">12</b><span>Armada pengiriman</span></li>
      </ul>
    </div>
  </section>

  <section class="sec sec--paper" id="sejarah" aria-labelledby="sejarah-title">
    <div class="container">
      <h2 class="h2" id="sejarah-title" data-reveal>Sejarah</h2>
      <ol class="timeline" data-stagger>
        <li><span class="yr num">1978</span><h3>Toko di Glodok</h3><p>Usaha dimulai dari sebuah toko di Glodok, Jakarta Barat.</p></li>
        <li><span class="yr num">2003</span><h3>PT. Panatek didirikan</h3><p>Usaha berbadan hukum sebagai PT. Panatek Mulya Sejahtera.</p></li>
        <li><span class="yr num">2011-2016</span><h3>Sponsor LKS SMK</h3><p>Mendukung Lomba Kompetensi Siswa SMK selama enam tahun.</p></li>
        <li><span class="yr">Kini</span><h3>Jaringan nasional</h3><p>160+ dealer, service center di 6 kota, dan 12 armada pengiriman.</p></li>
      </ol>
    </div>
  </section>

  <section class="sec" id="visi-misi" aria-labelledby="vm-title">
    <div class="container">
      <h2 class="h2" id="vm-title" data-reveal>Visi dan misi</h2>
      <div class="vm" data-stagger>
        <div><h3>Visi</h3><p class="vm-lead">Menjadi pemasok peralatan teknik dan aksesoris bangunan yang paling dipercaya bengkel, industri, dan toko bangunan di seluruh Indonesia.</p></div>
        <div><h3>Misi</h3><ol>
          <li>Menghadirkan produk dari brand yang teruji, dengan stok yang siap dikirim.</li>
          <li>Memperluas jaringan dealer agar produk Panatek mudah didapat di setiap kota.</li>
          <li>Memberikan garansi dan layanan purna jual lewat service center yang dekat dengan pelanggan.</li>
          <li>Mendukung pendidikan vokasi dan keterampilan tenaga teknik Indonesia.</li>
        </ol></div>
      </div>
    </div>
  </section>

  <section class="sec sec--paper" id="brand" aria-labelledby="brand-title">
    <div class="container">
      <div class="sec-head" data-reveal>
        <h2 class="h2" id="brand-title">Brand principal dan brand sendiri</h2>
        <a class="btn btn--outline btn--sm" href="${r}produk.html#brand">Lihat produk per brand</a>
      </div>
      <ul class="brand-grid" data-stagger>
        ${PRODUCTS.flatMap((p) => (p.logos.length ? p.logos.map((l) => ({ p, l })) : [{ p, l: null }])).map(({ p, l }) => `<li><a class="brand-tile" href="${r}produk/${p.slug}.html">${l ? `<img src="${r}assets/brands/${l[0]}.png" width="${l[1]}" height="${l[2]}" alt="" loading="lazy">` : `<span class="wordlogo">${p.brand}</span>`}<span class="cap">${l ? (l[0] === 'west-lake' ? 'West Lake' : l[0][0].toUpperCase() + l[0].slice(1)) : p.brand}, ${lcFirst(p.name)}</span></a></li>`).join('\n        ')}
      </ul>
      <p class="note brand-note">Pembagian brand principal dan brand milik Panatek menyusul dari tim.</p>
    </div>
  </section>

  <section class="sec" id="kontribusi" aria-labelledby="kontribusi-title">
    <div class="container split">
      ${slot('sponsor-lks', 'Foto kegiatan LKS SMK')}
      <div data-reveal>
        <h2 class="h2" id="kontribusi-title">Kontribusi dan sponsor</h2>
        <div class="prose">
          <p>Pada 2011 sampai 2016 Panatek menjadi sponsor Lomba Kompetensi Siswa (LKS) SMK, ajang keterampilan siswa sekolah kejuruan.</p>
          <p>Kami ingin lulusan bengkel sekolah terbiasa dengan peralatan yang nanti mereka pakai di tempat kerja.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="reach dark" id="jangkauan" aria-labelledby="reach-title">
    <div class="container reach-grid">
      <div data-reveal>
        <h2 class="h2" id="reach-title">Jangkauan layanan</h2>
        <p class="lede">Produk kami tersedia lewat 160+ dealer. Servis ditangani service center di enam kota, dan pesanan di Jabodetabek kami antar sendiri.</p>
        <a class="btn btn--light" href="${r}dealer-service-center.html">Lihat dealer &amp; service center</a>
      </div>
      <ul class="city-list" data-stagger aria-label="Kota service center">
        ${CITIES.map((c) => `<li><svg aria-hidden="true"><use href="#i-pin"/></svg>${c[0]}</li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="sec" id="galeri" aria-labelledby="galeri-title">
    <div class="container">
      <div class="sec-head" data-reveal>
        <h2 class="h2" id="galeri-title">Galeri dan kegiatan</h2>
        <a class="btn btn--outline btn--sm" href="${r}galeri.html">Buka galeri</a>
      </div>
      <ul class="gallery gallery--3" data-stagger>
        <li>${slot('galeri-glodok', 'Foto toko Glodok')}<p class="cap">Toko Glodok</p></li>
        <li>${slot('galeri-armada', 'Foto armada pengiriman')}<p class="cap">Armada pengiriman</p></li>
        <li>${slot('galeri-gudang', 'Foto distribution center')}<p class="cap">Distribution center</p></li>
      </ul>
    </div>
  </section>

  ${finalCta(r)}` });

/* Galeri */
pages.push({ file: 'galeri.html', active: 'galeri', title: 'Galeri | Panatek', desc: 'Galeri Panatek: toko Glodok, armada pengiriman, distribution center, dan kegiatan sponsor LKS SMK.',
  body: (r) => `
  ${pageHead(r, { trail: [['Tentang Kami', 'tentang-kami.html'], ['Galeri']], h1: 'Galeri', lede: 'Toko, armada, gudang, dan kegiatan Panatek.' })}
  ${[['glodok', 'Toko Glodok', 'Tempat Panatek bermula pada 1978.', ['Tampak depan toko', 'Area penjualan', 'Gudang toko']],
     ['armada', 'Armada dan distribution center', 'Dua belas armada mengantar pesanan ke dealer dan lokasi proyek.', ['Armada pengiriman', 'Bongkar muat', 'Rak gudang']],
     ['lks', 'Kegiatan dan sponsor', 'Sponsor Lomba Kompetensi Siswa SMK 2011-2016.', ['LKS SMK', 'Penyerahan peralatan', 'Peserta lomba']]]
    .map(([id, h, p, caps], k) => `<section class="sec${k % 2 ? ' sec--paper' : ''}" id="${id}" aria-labelledby="${id}-title">
    <div class="container">
      <div class="sec-head sec-head--stack" data-reveal><h2 class="h2" id="${id}-title">${h}</h2><p class="lede">${p}</p></div>
      <ul class="gallery gallery--3" data-stagger>
        ${caps.map((c, i) => `<li>${slot(`galeri-${id}-${i + 1}`, `Foto ${c.toLowerCase()}`)}<p class="cap">${c}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>`).join('\n  ')}
  <section class="sec" aria-labelledby="kirim-title">
    <div class="container">
      <div class="cta-bar dark" data-reveal>
        <div><h2 id="kirim-title">Punya foto kegiatan bersama Panatek?</h2><p>Kirim ke tim kami untuk ditampilkan di galeri.</p></div>
        <a class="btn btn--light" href="https://wa.me/?text=Halo%20Panatek%2C%20saya%20ingin%20mengirim%20foto%20untuk%20galeri." data-wa="Halo Panatek, saya ingin mengirim foto untuk galeri.">Kirim lewat WhatsApp</a>
      </div>
    </div>
  </section>` });

/* Produk */
pages.push({ file: 'produk.html', active: 'produk', title: 'Produk | Panatek', desc: 'Produk Panatek: mesin las Rilon dan Nantong 999, mesin bor West Lake, peralatan teknik Maxton, aksesoris bangunan Alpha, Azura, Avalon, dan Kärcher.',
  body: (r) => `
  ${pageHead(r, { trail: [['Produk']], h1: 'Produk', lede: 'Peralatan teknik dan aksesoris bangunan dari brand yang kami pasarkan. Pilih divisi atau cari nama produk.' })}

  <section class="sec sec--tight" id="daftar" aria-labelledby="daftar-title">
    <div class="container">
      <h2 class="visually-hidden" id="daftar-title">Daftar produk</h2>
      <div class="filterbar">
        <div class="chips" role="group" aria-label="Filter divisi" data-filter="#plist" data-key="div" data-param="divisi" data-noun="produk">
          <button type="button" aria-pressed="true" data-value="">Semua</button>
          <button type="button" aria-pressed="false" data-value="teknik">Peralatan teknik</button>
          <button type="button" aria-pressed="false" data-value="bangunan">Aksesoris bangunan</button>
        </div>
        <form class="fsearch" role="search">
          <label for="pq"><svg aria-hidden="true"><use href="#i-search"/></svg>Cari</label>
          <input id="pq" name="q" type="search" placeholder="misalnya mesin las" autocomplete="off" data-filter-search="#plist">
        </form>
      </div>
      <p class="filter-status" aria-live="polite" data-filter-status="#plist"></p>
      <ul class="pgrid" id="plist" data-stagger>
        ${PRODUCTS.map((p) => prodCard(r, p)).join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="sec sec--paper" id="brand" aria-labelledby="brand-title">
    <div class="container">
      <h2 class="h2" id="brand-title" data-reveal>Telusuri per brand</h2>
      <ul class="brand-grid" data-stagger>
        ${PRODUCTS.flatMap((p) => (p.logos.length ? p.logos.map((l) => ({ p, l })) : [{ p, l: null }])).map(({ p, l }) => `<li><a class="brand-tile" href="${r}produk/${p.slug}.html">${l ? `<img src="${r}assets/brands/${l[0]}.png" width="${l[1]}" height="${l[2]}" alt="" loading="lazy">` : `<span class="wordlogo">${p.brand}</span>`}<span class="cap">${l ? (l[0] === 'west-lake' ? 'West Lake' : l[0][0].toUpperCase() + l[0].slice(1)) : p.brand}, ${lcFirst(p.name)}</span></a></li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="sec" id="panduan" aria-labelledby="panduan-title">
    <div class="container">
      <div class="sec-head" data-reveal>
        <h2 class="h2" id="panduan-title">Panduan memilih mesin las</h2>
        <a class="btn btn--outline btn--sm" href="${r}artikel/mesin-las-inverter-atau-trafo.html">Baca panduan lengkap</a>
      </div>
      <div class="guide" data-stagger>
        <div><h3>Pilih inverter bila</h3><ul class="checks"><li>Mesin sering dibawa ke lokasi kerja</li><li>Daya listrik di lokasi terbatas</li><li>Pekerjaan pelat tipis sampai sedang</li></ul><a class="link" href="${r}produk/rilon-mesin-las-inverter.html">Mesin las inverter Rilon</a></div>
        <div><h3>Pilih trafo bila</h3><ul class="checks"><li>Mesin menetap di bengkel</li><li>Daya listrik bengkel besar</li><li>Pekerjaan berat setiap hari</li></ul><a class="link" href="${r}produk/nantong-999-mesin-las-trafo.html">Mesin las trafo Nantong 999</a></div>
      </div>
    </div>
  </section>

  <section class="sec sec--paper" id="faq" aria-labelledby="faq-title">
    <div class="container faq-grid">
      <h2 class="h2" id="faq-title" data-reveal>Pertanyaan seputar pembelian</h2>
      ${faq([
        ['Bagaimana cara memesan?', 'Isi formulir minta penawaran atau hubungi tim kami lewat WhatsApp. Anda juga bisa membeli lewat 160+ dealer Panatek.'],
        ['Apakah melayani pembelian untuk proyek dan toko?', 'Ya. Kami memasok bengkel, kontraktor, dan toko bangunan. Sebutkan jumlah dan kota tujuan saat meminta penawaran.'],
        ['Apakah pesanan bisa diantar?', 'Pesanan di Jabodetabek diantar dengan armada Panatek. Untuk kota lain, tim kami bantu atur lewat dealer terdekat.'],
        ['Bagaimana dengan garansi?', 'Ketentuan garansi berbeda untuk tiap produk. Tanyakan ke tim kami sebelum membeli.'],
      ])}
    </div>
  </section>

  ${finalCta(r, ['Butuh harga', 'untuk proyek Anda?'], 'Kirim daftar produk dan jumlahnya. Tim kami susun penawarannya.')}` });

/* Produk detail (6 halaman) */
for (const p of PRODUCTS) {
  const related = PRODUCTS.filter((q) => q !== p).sort((a, b) => (b.div === p.div) - (a.div === p.div)).slice(0, 3);
  pages.push({ file: `produk/${p.slug}.html`, depth: 1, active: 'produk', title: `${fullName(p)} | Panatek`, desc: `${p.desc} Tersedia lewat dealer Panatek, dengan service center di 6 kota.`,
    body: (r) => `
  <section class="page-head pd-head" aria-labelledby="page-title">
    <div class="container">
      ${crumbs(r, [['Produk', 'produk.html'], [p.brand]])}
      <div class="pd-grid">
        <div>
          <h1 class="page-title" id="page-title">${p.name} <span class="brand-in">${p.brand}</span></h1>
          <p class="lede">${p.desc}</p>
          <div class="actions">
            <a class="btn" href="${r}kontak.html?produk=${p.slug}#penawaran">Minta Penawaran</a>
            <a class="btn btn--outline" href="https://wa.me/?text=" data-wa="Halo Panatek, saya ingin bertanya soal ${esc(fullName(p))}."><svg aria-hidden="true"><use href="#i-chat"/></svg>Tanya lewat WhatsApp</a>
          </div>
        </div>
        <figure class="pd-media" data-slot="produk-${p.slug}" data-alt="Foto ${esc(fullName(p))}">
          ${logoTile(r, p, 'pd-logo').replace(/^<figure class="([^"]+)">/, '<div class="$1" data-keep>').replace(/<\/figure>$/, '</div>')}
          <p class="ph-note" data-keep>Foto produk menyusul</p>
        </figure>
      </div>
    </div>
  </section>

  <section class="sec sec--paper" id="deskripsi" aria-labelledby="desk-title">
    <div class="container split split--top">
      <div data-reveal>
        <h2 class="h2" id="desk-title">Deskripsi produk</h2>
        <div class="prose"><p>${p.desc}</p><p>Tim kami bantu memilih tipe dan kapasitas yang sesuai pekerjaan Anda sebelum membeli.</p></div>
      </div>
      <dl class="facts-dl" data-reveal>
        <div><dt>Brand</dt><dd>${p.brand}</dd></div>
        <div><dt>Kategori</dt><dd>${p.cat}</dd></div>
        <div><dt>Divisi</dt><dd>${divName[p.div]}</dd></div>
        <div><dt>Model</dt><dd>${p.models.length ? p.models.join(', ') : 'Lihat daftar model di bawah'}</dd></div>
      </dl>
    </div>
  </section>

  <section class="sec" id="spesifikasi" aria-labelledby="spek-title">
    <div class="container split split--top">
      <div data-reveal>
        <h2 class="h2" id="spek-title">Spesifikasi teknis</h2>
        <p class="lede">Angka spesifikasi menyusul dari katalog resmi. Minta lembar spesifikasi lengkap lewat WhatsApp.</p>
      </div>
      <table class="spec" data-reveal>
        <caption class="visually-hidden">Spesifikasi teknis ${esc(fullName(p))}</caption>
        <tbody>
          ${p.specs.map((s) => `<tr><th scope="row">${s}</th><td>Menyusul</td></tr>`).join('\n          ')}
        </tbody>
      </table>
    </div>
  </section>

  <section class="sec sec--paper" id="keunggulan" aria-labelledby="keung-title">
    <div class="container">
      <h2 class="h2" id="keung-title" data-reveal>Keunggulan dan aplikasi</h2>
      <div class="guide" data-stagger>
        <div><h3>Cocok untuk</h3><ul class="checks">${p.apps.map((a) => `<li>${a}</li>`).join('')}</ul></div>
        <div><h3>Dukungan dari Panatek</h3><ul class="checks"><li>Servis di service center 6 kota</li><li>Tersedia di 160+ dealer</li><li>Diantar armada Panatek di Jabodetabek</li></ul></div>
      </div>
    </div>
  </section>

  <section class="sec" id="model" aria-labelledby="model-title">
    <div class="container split split--top">
      <h2 class="h2" id="model-title" data-reveal>Daftar model dan varian</h2>
      <table class="spec spec--models" data-reveal>
        <caption class="visually-hidden">Model ${esc(fullName(p))}</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">Keterangan</th></tr></thead>
        <tbody>
          ${(p.models.length ? p.models : ['Daftar model menyusul']).map((m) => `<tr><th scope="row">${m}</th><td>${p.models.length ? 'Tanyakan ketersediaan stok' : 'Minta daftar model lewat WhatsApp'}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
    </div>
  </section>

  <section class="sec sec--paper" id="terkait" aria-labelledby="terkait-title">
    <div class="container">
      <div class="sec-head" data-reveal><h2 class="h2" id="terkait-title">Produk terkait</h2><a class="btn btn--outline btn--sm" href="${r}produk.html">Semua produk</a></div>
      <ul class="pgrid" data-stagger>
        ${related.map((q) => prodCard(r, q)).join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="sec" id="dealer-terdekat" aria-labelledby="dt-title">
    <div class="container">
      <div class="cta-bar dark" data-reveal>
        <div><h2 id="dt-title">Beli lewat dealer terdekat</h2><p>160+ dealer se-Indonesia dan service center di 6 kota.</p></div>
        <a class="btn btn--light" href="${r}dealer-service-center.html">Cari dealer terdekat</a>
      </div>
    </div>
  </section>

  ${finalCta(r, ['Minta harga', `${lcFirst(p.name)} ${p.brand}`], 'Sebutkan jumlah dan kota tujuan. Tim penjualan kami membalas lewat WhatsApp.', p.slug)}` });
}

/* Dealer & Service Center */
pages.push({ file: 'dealer-service-center.html', active: 'dealer', title: 'Dealer & Service Center | Panatek', desc: '160+ dealer Panatek se-Indonesia, service center di Jakarta, Bandung, Pekanbaru, Surabaya, Bali, dan Makassar, serta pengiriman Jabodetabek.',
  body: (r) => `
  ${pageHead(r, { trail: [['Dealer &amp; Service Center']], h1: 'Dealer &amp; service center', lede: 'Beli lewat 160+ dealer, servis di enam kota, atau daftar menjadi dealer Panatek.', actions: `<a class="btn" href="https://wa.me/?text=" data-wa="Halo Panatek, saya mencari dealer terdekat.">Cari dealer terdekat</a><a class="btn btn--outline" href="#jadi-dealer">Jadi dealer</a>` })}

  <section class="sec sec--tight" id="peta" aria-labelledby="peta-title">
    <div class="container">
      <h2 class="visually-hidden" id="peta-title">Peta jaringan</h2>
      <div class="map-card map-card--wide">
        <svg id="map" viewBox="0 0 46 17" role="img" aria-label="Peta Indonesia dengan enam kota service center Panatek: ${CITIES.map((c) => c[0]).join(', ')}" data-pins="${CITIES.map((c) => c.join(',')).join(';')}"></svg>
      </div>
      <ul class="stats stats--4">
        <li><b class="num">160+</b><span>Dealer se-Indonesia</span></li>
        <li><b class="num">6</b><span>Kota service center</span></li>
        <li><b class="num">12</b><span>Armada pengiriman</span></li>
        <li><b class="num">1978</b><span>Melayani sejak</span></li>
      </ul>
      <p class="note map-note">Titik tembaga adalah kota service center. Daftar lengkap 160+ dealer menyusul; sementara itu tanyakan dealer terdekat lewat WhatsApp.</p>
    </div>
  </section>

  <section class="sec sec--paper" id="service-center" aria-labelledby="sc-title">
    <div class="container">
      <div class="sec-head" data-reveal><h2 class="h2" id="sc-title">Service center</h2></div>
      <ul class="sc-grid" data-stagger>
        ${CITIES.map((c) => `<li class="sc"><h3>${c[0]}</h3><p class="muted">Alamat lengkap menyusul</p><a class="btn btn--outline btn--sm" href="https://wa.me/?text=" data-wa="Halo Panatek, saya ingin servis di service center ${c[0]}." aria-label="Hubungi service center ${c[0]}">Hubungi</a></li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="sec" id="pengiriman" aria-labelledby="kirim-title">
    <div class="container split">
      <figure class="media" data-pimg="0.12" data-slot="pengiriman" data-alt="Foto armada atau gudang Panatek">${img('warehouse', { sizes: '(min-width: 60rem) 45vw, 100vw' })}</figure>
      <div data-reveal>
        <h2 class="h2" id="kirim-title">Pengiriman Jabodetabek</h2>
        <div class="prose"><p>Pesanan di Jakarta, Bogor, Depok, Tangerang, dan Bekasi diantar dengan 12 armada Panatek, ke dealer maupun langsung ke lokasi proyek.</p><p>Untuk kota lain, tim kami bantu atur pengiriman lewat dealer terdekat.</p></div>
      </div>
    </div>
  </section>

  <section class="sec sec--paper" id="garansi" aria-labelledby="garansi-title">
    <div class="container">
      <h2 class="h2" id="garansi-title" data-reveal>Garansi dan layanan purna jual</h2>
      <ul class="feature-row" data-stagger>
        <li><svg aria-hidden="true"><use href="#i-wrench"/></svg><h3>Servis dan perbaikan</h3><p>Bawa produk ke service center di enam kota untuk perbaikan dan perawatan.</p></li>
        <li><svg aria-hidden="true"><use href="#i-shield"/></svg><h3>Garansi produk</h3><p>Ketentuan garansi berbeda untuk tiap produk. Simpan nota pembelian Anda.</p></li>
        <li><svg aria-hidden="true"><use href="#i-truck"/></svg><h3>Suku cadang</h3><p>Tanyakan ketersediaan suku cadang ke tim kami sebelum servis.</p></li>
      </ul>
    </div>
  </section>

  <section class="sec" id="jadi-dealer" aria-labelledby="dealer-title">
    <div class="container">
      <div class="cta-bar dark" data-reveal>
        <div><h2 id="dealer-title">Jadi dealer Panatek</h2><p>Punya toko teknik atau toko bangunan? Ceritakan lokasi dan jenis toko Anda.</p></div>
        <a class="btn btn--light" href="https://wa.me/?text=" data-wa="Halo Panatek, saya ingin menjadi dealer. Lokasi toko saya: ">Daftar lewat WhatsApp</a>
      </div>
    </div>
  </section>

  ${finalCta(r)}` });

/* Artikel */
pages.push({ file: 'artikel.html', active: 'artikel', title: 'Artikel | Panatek', desc: 'Tips pengelasan, panduan memilih mesin, perawatan alat teknik, dan aksesoris bangunan dari tim Panatek.',
  body: (r) => `
  ${pageHead(r, { trail: [['Artikel']], h1: 'Artikel', lede: 'Panduan memilih, memakai, dan merawat peralatan, ditulis tim Panatek.' })}
  <section class="sec sec--tight" id="daftar" aria-labelledby="daftar-title">
    <div class="container">
      <h2 class="visually-hidden" id="daftar-title">Daftar artikel</h2>
      <div class="filterbar">
        <div class="chips" role="group" aria-label="Kategori artikel" data-filter="#alist" data-key="cat" data-param="kategori" data-noun="artikel">
          <button type="button" aria-pressed="true" data-value="">Semua</button>
          ${ART_CATS.map(([v, t]) => `<button type="button" aria-pressed="false" data-value="${v}">${t}</button>`).join('\n          ')}
        </div>
      </div>
      <p class="filter-status" aria-live="polite" data-filter-status="#alist"></p>
      <ul class="agrid" id="alist" data-stagger>
        ${ARTICLES.map((a) => `<li class="acard" data-cat="${a.cat}"><figure>${img(a.photo, { sizes: '(min-width: 60rem) 30vw, 100vw' })}</figure><div class="body"><p class="note">${a.catName}</p><h3>${a.live ? `<a href="${r}artikel/${a.slug}.html">${a.title}</a>` : a.title}</h3>${a.live ? '' : '<p class="soon">Segera terbit</p>'}</div></li>`).join('\n        ')}
      </ul>
    </div>
  </section>
  ${finalCta(r, ['Masih ragu', 'memilih alat?'], 'Ceritakan pekerjaan Anda. Tim kami bantu memilih produk yang sesuai.')}` });

/* Artikel detail (template) */
pages.push({ file: 'artikel/mesin-las-inverter-atau-trafo.html', depth: 1, active: 'artikel', title: 'Mesin las inverter atau trafo? | Panatek', desc: 'Perbedaan mesin las inverter dan trafo, kapan memilih masing-masing, dan apa yang perlu dicek sebelum membeli.',
  body: (r) => `
  <article class="article-page" aria-labelledby="page-title">
    <header class="page-head">
      <div class="container">
        ${crumbs(r, [['Artikel', 'artikel.html'], ['Panduan memilih mesin']])}
        <h1 class="page-title article-title" id="page-title">Mesin las inverter atau trafo: mana yang cocok untuk bengkel Anda?</h1>
        <div class="answer">
          <h2>Jawaban singkat</h2>
          <p>Pilih inverter bila mesin sering dibawa ke lokasi kerja dan daya listrik terbatas. Pilih trafo bila mesin menetap di bengkel dengan daya besar dan dipakai untuk pekerjaan berat setiap hari.</p>
        </div>
      </div>
    </header>
    <div class="container article">
      <nav class="toc" aria-labelledby="toc-title">
        <h2 id="toc-title">Daftar isi</h2>
        <ol>
          <li><a href="#cara-kerja">Beda cara kerjanya</a></li>
          <li><a href="#inverter">Kapan memilih inverter</a></li>
          <li><a href="#trafo">Kapan memilih trafo</a></li>
          <li><a href="#cek">Yang perlu dicek sebelum membeli</a></li>
          <li><a href="#rekomendasi">Rekomendasi produk</a></li>
          <li><a href="#faq">Pertanyaan umum</a></li>
        </ol>
      </nav>
      <div class="prose prose--article">
        <h2 id="cara-kerja">Beda cara kerjanya</h2>
        <p>Mesin las trafo menurunkan tegangan listrik lewat transformator besar dari inti besi dan lilitan tembaga. Karena itu bobotnya berat, tetapi konstruksinya sederhana.</p>
        <p>Mesin las inverter mengolah listrik dengan rangkaian elektronik sebelum masuk ke transformator yang jauh lebih kecil. Hasilnya mesin lebih ringan dan umumnya lebih hemat daya.</p>
        <h2 id="inverter">Kapan memilih inverter</h2>
        <ul>
          <li>Mesin sering dibawa ke lokasi proyek atau rumah pelanggan.</li>
          <li>Daya listrik di lokasi terbatas, misalnya listrik rumah tangga.</li>
          <li>Pekerjaan pelat tipis sampai sedang, seperti pagar, teralis, dan kanopi.</li>
        </ul>
        <h2 id="trafo">Kapan memilih trafo</h2>
        <ul>
          <li>Mesin menetap di bengkel dan jarang dipindah.</li>
          <li>Bengkel punya daya listrik besar.</li>
          <li>Pekerjaan las berat dan panjang setiap hari.</li>
        </ul>
        <h2 id="cek">Yang perlu dicek sebelum membeli</h2>
        <ol>
          <li><strong>Daya listrik.</strong> Cocokkan kebutuhan daya mesin dengan daya listrik di tempat kerja.</li>
          <li><strong>Rentang arus.</strong> Pastikan arus las cukup untuk diameter elektroda dan tebal pelat yang biasa Anda kerjakan.</li>
          <li><strong>Duty cycle.</strong> Angka ini menunjukkan berapa lama mesin bisa mengelas terus-menerus sebelum perlu istirahat.</li>
          <li><strong>Servis.</strong> Pastikan ada tempat servis yang mudah dijangkau. Panatek punya service center di enam kota.</li>
        </ol>
        <h2 id="rekomendasi">Rekomendasi produk</h2>
        <ul class="pgrid pgrid--2" data-stagger>
          ${PRODUCTS.slice(0, 2).map((p) => prodCard(r, p)).join('\n          ')}
        </ul>
        <h2 id="faq">Pertanyaan umum</h2>
        ${faq([
          ['Apakah mesin las inverter bisa dipakai di listrik rumah?', 'Banyak mesin inverter dirancang untuk daya rendah. Cek kebutuhan daya di spesifikasi mesin dan bandingkan dengan daya listrik rumah Anda.'],
          ['Mana yang lebih awet?', 'Keduanya awet bila dipakai sesuai kapasitas dan dirawat rutin. Hindari memakai mesin melebihi duty cycle-nya.'],
        ], false)}
        <footer class="byline">
          <p><strong>Ditulis oleh Tim Panatek</strong></p>
          <p class="note">Draf artikel. Tinjau isinya bersama tim teknis sebelum diterbitkan.</p>
        </footer>
      </div>
    </div>
  </article>
  ${finalCta(r, ['Bingung memilih', 'mesin las?'], 'Ceritakan pekerjaan Anda. Tim kami bantu memilih mesin yang sesuai.')}` });

/* Kontak */
pages.push({ file: 'kontak.html', active: 'kontak', title: 'Kontak | Panatek', desc: 'Hubungi PT. Panatek Mulya Sejahtera di Glodok, Jakarta Barat. Minta penawaran harga lewat formulir atau WhatsApp.',
  body: (r) => `
  ${pageHead(r, { trail: [['Kontak']], h1: 'Hubungi Panatek', lede: 'Minta penawaran harga, tanya produk, atau cari dealer terdekat. Tim kami membalas lewat WhatsApp.' })}

  <section class="sec sec--tight" id="kantor" aria-labelledby="kantor-title">
    <div class="container contact-grid">
      <div>
        <h2 class="h3" id="kantor-title">Kantor pusat</h2>
        <dl class="info">
          <div><dt>Alamat</dt><dd>Glodok, Jakarta Barat<br>${fill('Alamat lengkap menyusul')}</dd></div>
          <div><dt>Jam operasional</dt><dd>Senin sampai Sabtu<br><span class="muted">Jam buka menyusul</span></dd></div>
          <div><dt>Telepon dan email</dt><dd>${fill('Nomor telepon dan email menyusul')}</dd></div>
          <div><dt>WhatsApp</dt><dd>Tim penjualan membalas di jam operasional.</dd></div>
          <div><dt>Sosial media</dt><dd><span class="muted">Akun resmi Panatek menyusul</span></dd></div>
        </dl>
        <div class="actions">
          <a class="btn" href="https://wa.me/?text=" data-wa="Halo Panatek, saya ingin bertanya."><svg aria-hidden="true"><use href="#i-chat"/></svg>Chat WhatsApp</a>
          <a class="btn btn--outline" href="https://www.google.com/maps/search/?api=1&amp;query=PT%20Panatek%20Mulya%20Sejahtera%20Glodok%20Jakarta%20Barat" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-pin"/></svg>Lihat di Maps</a>
        </div>
      </div>

      <form class="qform" id="form-penawaran" novalidate aria-labelledby="penawaran">
        <h2 class="h3" id="penawaran">Form minta penawaran</h2>
        <p class="note qform-lead">Formulir ini membuka WhatsApp dengan pesan yang sudah terisi. Tidak ada data yang disimpan di situs.</p>
        <div class="field"><label for="f-nama">Nama</label><input id="f-nama" name="nama" autocomplete="name" required aria-describedby="e-nama" data-msg="Isi nama Anda."><p class="err" id="e-nama"></p></div>
        <div class="field"><label for="f-perusahaan">Perusahaan atau toko <span class="opt">(opsional)</span></label><input id="f-perusahaan" name="perusahaan" autocomplete="organization"></div>
        <div class="field field--full"><label for="f-produk">Produk diminati</label><select id="f-produk" name="produk" required aria-describedby="e-produk" data-msg="Pilih produk, atau pilih Lainnya."><option value="">Pilih produk</option>${PRODUCTS.map((p) => `<option value="${p.slug}">${esc(fullName(p))}</option>`).join('')}<option value="lainnya">Lainnya</option></select><p class="err" id="e-produk"></p></div>
        <div class="field"><label for="f-jumlah">Jumlah</label><input id="f-jumlah" name="jumlah" required aria-describedby="e-jumlah" placeholder="misalnya 5 unit" data-msg="Tulis jumlah yang dibutuhkan."><p class="err" id="e-jumlah"></p></div>
        <div class="field"><label for="f-kota">Kota tujuan</label><input id="f-kota" name="kota" autocomplete="address-level2" required aria-describedby="e-kota" data-msg="Tulis kota tujuan pengiriman."><p class="err" id="e-kota"></p></div>
        <div class="field field--full"><label for="f-catatan">Catatan <span class="opt">(opsional)</span></label><textarea id="f-catatan" name="catatan" rows="3"></textarea></div>
        <div class="field--full qform-foot">
          <button class="btn" type="submit"><svg aria-hidden="true"><use href="#i-chat"/></svg>Kirim lewat WhatsApp</button>
          <p class="form-help" aria-live="polite"></p>
        </div>
      </form>
    </div>
  </section>

  <section class="sec sec--paper" id="faq" aria-labelledby="faq-title">
    <div class="container faq-grid">
      <h2 class="h2" id="faq-title" data-reveal>Pertanyaan umum</h2>
      ${faq([
        ['Di mana saya bisa membeli produk Panatek?', 'Lewat 160+ dealer se-Indonesia, atau langsung ke tim kami lewat WhatsApp.'],
        ['Apakah ada layanan servis?', 'Ada. Panatek memiliki service center di Jakarta, Bandung, Pekanbaru, Surabaya, Bali, dan Makassar.'],
        ['Bagaimana pesanan dikirim?', 'Pesanan di Jabodetabek diantar dengan 12 armada Panatek. Untuk kota lain, kami bantu atur lewat dealer terdekat.'],
        ['Bagaimana cara menjadi dealer?', 'Hubungi tim kami lewat WhatsApp dan ceritakan lokasi serta jenis toko Anda.'],
      ])}
    </div>
  </section>` });

/* ---------- Tulis ---------- */
for (const p of pages) {
  const out = join(ROOT, p.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(p));
  console.log('tulis', p.file);
}

/* ---------- Beranda: ganti bagian bersama ---------- */
const idxPath = join(ROOT, 'index.html');
let idx = readFileSync(idxPath, 'utf8');
const swap = (re, html, name) => { if (!re.test(idx)) throw new Error('tidak ketemu di index.html: ' + name); idx = idx.replace(re, () => html); };
swap(/<header class="site-head"[\s\S]*?<\/header>/, header('', 'home'), 'header');
swap(/<footer class="foot dark">[\s\S]*?<\/footer>/, footer(''), 'footer');
swap(/(<ul class="rail rail-bleed" id="rail-prod"[^>]*>)[\s\S]*?(<\/ul>)/, `<ul class="rail rail-bleed" id="rail-prod" tabindex="0" aria-label="Produk unggulan">\n          ${PRODUCTS.map((p) => prodCard('', p)).join('\n          ')}\n      </ul>`, 'rail produk');
swap(/(<ul class="tiles"[^>]*>)[\s\S]*?(<\/ul>)/, `<ul class="tiles" tabindex="0" aria-label="Artikel terbaru, geser untuk melihat semua">\n      ${ARTICLES.slice(0, 3).map((a) => `<li class="tile">${img(a.photo, { sizes: '(min-width: 75rem) 33vw, 100vw' })}<div class="cap"><p class="tile-cat">${a.catName}</p><h3>${a.live ? `<a href="artikel/${a.slug}.html">${a.title}</a>` : a.title}</h3>${a.live ? '' : '<span class="soon">Segera terbit</span>'}</div></li>`).join('\n      ')}\n    </ul>`, 'tiles artikel');
swap(/<section class="final-cta[\s\S]*?<\/section>/, finalCta(''), 'cta penutup');
idx = idx.replace(/styles\.css\?v=[\w]+/, `styles.css?v=${V}`).replace(/motion\.js\?v=[\w]+/, `motion.js?v=${V}`).replace(/site\.js\?v=[\w]+/, `site.js?v=${V}`);
writeFileSync(idxPath, idx);
console.log('perbarui index.html');
