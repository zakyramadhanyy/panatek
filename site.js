/* Panatek: perilaku bersama semua halaman. Tiap bagian hanya jalan bila elemennya ada di halaman. */
(function () {
  var WA_NUMBER = ''; /* Nomor WhatsApp penjualan tanpa +, contoh 6281234567890. Kosong = WhatsApp minta pilih kontak. */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(window.location.search);
  function waLink(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  /* Gambar slot yang gagal dimuat dilepas agar placeholder tampil */
  document.querySelectorAll('[data-slot] img').forEach(function (i) { i.addEventListener('error', function () { i.remove(); }, { once: true }); });

  /* Header: bar utilitas hilang setelah turun sedikit */
  var head = document.querySelector('.site-head');
  if (head) {
    var onScroll = function () { head.classList.toggle('is-stuck', window.scrollY > 240); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Menu mobile */
  var burger = document.querySelector('.burger');
  if (burger && head) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      head.classList.toggle('menu-open', open);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && head.classList.contains('menu-open')) { burger.click(); burger.focus(); } });
    document.querySelectorAll('#mobile-panel a').forEach(function (a) { a.addEventListener('click', function () { if (head.classList.contains('menu-open')) burger.click(); }); });
  }

  /* Dropdown navigasi */
  document.querySelectorAll('.nav .menu-btn').forEach(function (btn) {
    var dd = document.getElementById(btn.getAttribute('aria-controls'));
    if (!dd) return;
    function set(open) { btn.setAttribute('aria-expanded', String(open)); dd.classList.toggle('open', open); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(btn.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  });

  /* Tab divisi di beranda */
  var tabs = [document.getElementById('tab-teknik'), document.getElementById('tab-bangunan')];
  if (tabs[0] && tabs[1]) {
    var photos = [document.getElementById('photo-teknik'), document.getElementById('photo-bangunan')];
    var selectDiv = function (i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        if (photos[k]) photos[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
      if (window.PanatekMotion) window.PanatekMotion.refresh();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { selectDiv(i); });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); selectDiv(i === 0 ? 1 : 0, true); } });
    });
  }

  /* Rail: tombol panah menggeser satu kartu, nonaktif di ujung */
  document.querySelectorAll('[data-rail]').forEach(function (box) {
    var rail = document.getElementById(box.dataset.rail), btns = box.querySelectorAll('.arrow');
    if (!rail || btns.length < 2) return;
    function update() { btns[0].disabled = rail.scrollLeft < 4; btns[1].disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4; }
    btns.forEach(function (b) { b.addEventListener('click', function () {
      var card = rail.firstElementChild; var step = card ? card.getBoundingClientRect().width + 24 : rail.clientWidth * 0.8;
      rail.scrollBy({ left: step * +b.dataset.dir, behavior: reduce ? 'auto' : 'smooth' });
    }); });
    rail.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); update();
  });

  /* Running logo berhenti saat difokus keyboard */
  var mq = document.getElementById('brand-marquee');
  if (mq) {
    mq.addEventListener('focus', function () { mq.classList.add('is-paused'); });
    mq.addEventListener('blur', function () { mq.classList.remove('is-paused'); });
  }

  /* Filter daftar: tombol pilihan + kotak cari. Dipakai di halaman Produk dan Artikel */
  document.querySelectorAll('[data-filter]').forEach(function (group) {
    var list = document.querySelector(group.dataset.filter);
    if (!list) return;
    var key = group.dataset.key, items = [].slice.call(list.children);
    var btns = [].slice.call(group.querySelectorAll('button'));
    var search = document.querySelector('[data-filter-search="' + group.dataset.filter + '"]');
    var status = document.querySelector('[data-filter-status="' + group.dataset.filter + '"]');
    var noun = group.dataset.noun || 'item';
    var value = params.get(group.dataset.param || key) || '';
    if (!btns.some(function (b) { return b.dataset.value === value; })) value = '';
    if (search && params.get('q')) search.value = params.get('q');
    function apply() {
      var q = search ? search.value.trim().toLowerCase() : '', shown = 0;
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.value === value)); });
      items.forEach(function (li) {
        var ok = (!value || li.dataset[key] === value) && (!q || li.textContent.toLowerCase().indexOf(q) > -1);
        li.hidden = !ok; if (ok) shown++;
      });
      if (status) status.textContent = shown ? shown + ' ' + noun + ' ditampilkan.' : 'Belum ada ' + noun + ' yang cocok. Tanyakan langsung ke tim kami lewat WhatsApp.';
      if (window.PanatekMotion) window.PanatekMotion.refresh();
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { value = b.dataset.value; apply(); }); });
    if (search) {
      search.addEventListener('input', apply);
      var form = search.closest('form');
      if (form) form.addEventListener('submit', function (e) { e.preventDefault(); apply(); });
    }
    apply();
  });

  /* Formulir minta penawaran: tidak mengirim ke server, membuka WhatsApp dengan pesan terisi */
  var qf = document.getElementById('form-penawaran');
  if (qf) {
    var sel = qf.querySelector('select[name="produk"]');
    if (sel && params.get('produk')) sel.value = params.get('produk');
    var help = qf.querySelector('.form-help');
    qf.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      qf.querySelectorAll('[required]').forEach(function (f) {
        var ok = f.value.trim() !== '';
        var err = document.getElementById(f.getAttribute('aria-describedby'));
        f.toggleAttribute('aria-invalid', !ok);
        if (err) err.textContent = ok ? '' : f.dataset.msg;
        if (!ok && !first) first = f;
      });
      if (first) { help.textContent = 'Lengkapi kolom yang ditandai dulu.'; first.focus(); return; }
      var v = function (n) { var f = qf.elements[n]; return f ? f.value.trim() : ''; };
      var prodText = sel && sel.selectedIndex > 0 ? sel.options[sel.selectedIndex].text : v('produk');
      var lines = ['Halo Panatek, saya minta penawaran harga.', '', 'Nama: ' + v('nama')];
      if (v('perusahaan')) lines.push('Perusahaan/toko: ' + v('perusahaan'));
      lines.push('Produk: ' + prodText, 'Jumlah: ' + v('jumlah'), 'Kota tujuan: ' + v('kota'));
      if (v('catatan')) lines.push('Catatan: ' + v('catatan'));
      window.open(waLink(lines.join('\n')), '_blank', 'noopener');
      help.textContent = 'WhatsApp dibuka di tab baru. Kirim pesannya, tim penjualan kami akan membalas.';
    });
    qf.querySelectorAll('[required]').forEach(function (f) {
      f.addEventListener('input', function () {
        if (f.hasAttribute('aria-invalid') && f.value.trim()) { f.removeAttribute('aria-invalid'); var err = document.getElementById(f.getAttribute('aria-describedby')); if (err) err.textContent = ''; }
      });
    });
  }

  /* Peta titik Indonesia, dengan penanda kota service center bila ada data-pins */
  var svg = document.getElementById('map');
  if (svg) {
    var isl = [
      [[95.2,5.6],[97.5,5.2],[98.7,3.8],[100.4,2.2],[101.5,1.7],[103.8,0.3],[104.5,-1.0],[106.0,-3.0],[105.9,-5.8],[104.6,-5.9],[102.3,-4.0],[100.9,-2.0],[99.2,0.2],[98.0,1.8],[96.3,3.6]],
      [[105.2,-6.8],[106.1,-5.9],[108.3,-6.2],[110.4,-6.9],[112.6,-6.9],[114.4,-7.7],[114.5,-8.7],[112.0,-8.3],[110.0,-8.1],[108.0,-7.8],[106.4,-7.4]],
      [[114.5,-8.0],[115.7,-8.3],[115.3,-8.9],[114.5,-8.6]],
      [[115.9,-8.2],[119.1,-8.0],[119.0,-8.9],[116.0,-8.9]],
      [[119.8,-8.2],[123.0,-8.2],[123.0,-8.9],[119.8,-8.9]],
      [[123.4,-9.6],[125.2,-8.6],[125.3,-9.3],[123.6,-10.4]],
      [[119.0,-9.4],[120.8,-9.6],[120.8,-10.2],[119.1,-10.0]],
      [[108.9,1.8],[109.6,2.0],[111.0,1.2],[112.5,1.5],[114.0,1.0],[115.4,2.4],[116.0,4.2],[117.6,4.2],[117.8,2.0],[118.9,1.0],[117.5,0.0],[117.2,-1.5],[116.5,-3.5],[115.9,-4.0],[114.5,-3.6],[113.0,-3.2],[111.5,-3.0],[110.2,-2.9],[110.0,-1.5],[109.0,-0.5]],
      [[120.2,0.3],[121.5,0.9],[123.5,0.9],[124.9,1.6],[125.3,1.3],[124.0,0.3],[121.0,0.3],[120.6,-0.3]],
      [[119.4,-0.6],[120.6,-0.3],[121.0,-1.0],[120.9,-2.6],[121.4,-3.0],[120.4,-5.6],[119.4,-5.6],[119.5,-3.5],[118.8,-2.8],[119.0,-1.5]],
      [[121.0,-0.7],[123.4,-0.8],[123.3,-1.3],[121.4,-1.6]],
      [[121.2,-2.6],[122.6,-3.4],[123.2,-4.4],[122.6,-5.4],[122.0,-4.6],[121.3,-4.2]],
      [[127.5,2.2],[128.6,1.6],[128.0,0.6],[128.8,-0.4],[127.9,-0.8],[127.5,0.3]],
      [[127.9,-2.8],[130.9,-3.0],[130.6,-3.6],[128.2,-3.5]],
      [[125.9,-3.1],[127.2,-3.2],[127.0,-3.8],[126.0,-3.7]],
      [[105.1,-1.6],[106.3,-1.8],[106.8,-3.0],[105.8,-2.9]],
      [[130.9,-0.9],[132.5,-0.4],[134.1,-0.9],[135.0,-3.3],[137.6,-1.5],[139.0,-2.0],[141.0,-2.6],[141.0,-9.1],[139.5,-8.2],[138.0,-8.4],[137.6,-7.0],[136.0,-4.8],[133.5,-4.2],[132.3,-2.8],[133.5,-2.4],[132.0,-2.0]]
    ];
    var inside = function (x, y, poly) {
      var c = false;
      for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
        if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
      }
      return c;
    };
    var ns = 'http://www.w3.org/2000/svg', step = 0.36, row = 0, frag = document.createDocumentFragment();
    for (var lat = 6; lat > -11; lat -= step * 0.88, row++) {
      for (var lon = 95 + (row % 2 ? step / 2 : 0); lon < 141; lon += step) {
        for (var p = 0; p < isl.length; p++) {
          if (inside(lon, lat, isl[p])) {
            var c = document.createElementNS(ns, 'circle');
            c.setAttribute('cx', (lon - 95).toFixed(2)); c.setAttribute('cy', (6 - lat).toFixed(2)); c.setAttribute('r', '0.13'); c.setAttribute('class', 'land');
            frag.appendChild(c); break;
          }
        }
      }
    }
    svg.appendChild(frag);
    if (svg.dataset.pins) {
      var g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'pins');
      svg.dataset.pins.split(';').forEach(function (s) {
        var a = s.split(','), x = (+a[1] - 95), y = (6 - +a[2]);
        var ring = document.createElementNS(ns, 'circle'); ring.setAttribute('cx', x.toFixed(2)); ring.setAttribute('cy', y.toFixed(2)); ring.setAttribute('r', '0.62'); ring.setAttribute('class', 'pin-ring');
        var dot = document.createElementNS(ns, 'circle'); dot.setAttribute('cx', x.toFixed(2)); dot.setAttribute('cy', y.toFixed(2)); dot.setAttribute('r', '0.3'); dot.setAttribute('class', 'pin');
        var t = document.createElementNS(ns, 'text'); var end = a[4] === 'end'; t.setAttribute('x', (end ? x - 0.9 : x + 0.9).toFixed(2)); if (end) t.setAttribute('text-anchor', 'end'); t.setAttribute('y', (y + (a[3] ? +a[3] : 0.3)).toFixed(2)); t.setAttribute('class', 'pin-label'); t.textContent = a[0];
        g.appendChild(ring); g.appendChild(dot); g.appendChild(t);
      });
      svg.appendChild(g);
    }
  }

  /* ---------- Daftar isi artikel: tandai bagian yang sedang dibaca ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var tocTargets = tocLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (tocLinks.length && tocTargets.every(Boolean)) {
    var tocTick = false;
    var markToc = function () {
      tocTick = false;
      var line = window.innerHeight * 0.35, active = 0;
      tocTargets.forEach(function (t, i) { if (t.getBoundingClientRect().top < line) active = i; });
      tocLinks.forEach(function (a, i) {
        if (i === active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', function () { if (!tocTick) { tocTick = true; requestAnimationFrame(markToc); } }, { passive: true });
    markToc();
  }

  /* ---------- Panduan memilih mesin las: tab kebutuhan, foto dan rekomendasi berganti ---------- */
  var chooser = document.querySelector('[data-chooser]');
  if (chooser) {
    var cTabs = Array.prototype.slice.call(chooser.querySelectorAll('[role="tab"]'));
    var cPanels = cTabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var cIndex = 0;
    var canAnimate = function () {
      return window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };
    cPanels.forEach(function (p, i) { p.hidden = i !== 0; });
    var showPanel = function (next, focus) {
      if (next === cIndex) return;
      var prev = cIndex, from = cPanels[prev], to = cPanels[next];
      cIndex = next;
      cTabs.forEach(function (t, i) {
        t.setAttribute('aria-selected', i === next ? 'true' : 'false');
        t.tabIndex = i === next ? 0 : -1;
      });
      if (focus) cTabs[next].focus();
      to.hidden = false;
      if (!canAnimate()) { from.hidden = true; return; }
      /* Foto baru disapu masuk dari arah tab yang dipilih, lalu teks rekomendasi naik berurutan */
      var dir = next > prev ? 1 : -1;
      var media = to.querySelector('.chooser-media'), pic = to.querySelector('.chooser-media img');
      var body = to.querySelectorAll('.chooser-body > *');
      gsap.killTweensOf([from, media, pic, body]);
      gsap.set(to, { zIndex: 2, opacity: 1 });
      gsap.set(from, { zIndex: 1 });
      gsap.timeline({ onComplete: function () { from.hidden = true; gsap.set([from, to], { clearProps: 'zIndex,opacity' }); } })
        .fromTo(media, { clipPath: dir > 0 ? 'inset(0% 0% 0% 100% round 8px)' : 'inset(0% 100% 0% 0% round 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 8px)', duration: 0.8, ease: 'expo.out' }, 0)
        .fromTo(pic, { scale: 1.12 }, { scale: 1, duration: 1.1, ease: 'expo.out' }, 0)
        .to(from.querySelectorAll('.chooser-body > *'), { opacity: 0, y: -12, duration: 0.2, stagger: 0.03, ease: 'power2.in' }, 0)
        .fromTo(body, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: 'expo.out', clearProps: 'transform,opacity' }, 0.18)
        .set(from.querySelectorAll('.chooser-body > *'), { clearProps: 'transform,opacity' });
    };
    cTabs.forEach(function (t, i) {
      t.addEventListener('click', function () { showPanel(i, false); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = (cIndex + 1) % cTabs.length;
        if (k === 'ArrowLeft' || k === 'ArrowUp') n = (cIndex - 1 + cTabs.length) % cTabs.length;
        if (k === 'Home') n = 0;
        if (k === 'End') n = cTabs.length - 1;
        if (n !== null) { e.preventDefault(); showPanel(n, true); }
      });
    });
  }
})();
