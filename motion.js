/* Panatek motion: GSAP + ScrollTrigger.
   Satu sumber untuk semua gerak di halaman. Hanya transform, opacity, dan clip-path.
   Bila GSAP gagal dimuat atau pengguna memilih kurangi gerakan, konten tetap tampil apa adanya. */
(function () {
  var root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger) { root.classList.remove('motion'); return; }
  gsap.registerPlugin(ScrollTrigger);

  /* Satu bahasa gerak untuk seluruh halaman */
  var M = {
    ease: 'power3.out',        /* masuk: cepat lalu melambat halus */
    easeSoft: 'power2.out',    /* hover dan micro-interaction */
    dur: 1.0,                  /* durasi reveal */
    durHover: 0.55,            /* durasi hover */
    stagger: 0.09,             /* jeda antar item dalam satu grup */
    start: 'top 86%',          /* reveal dimulai saat elemen 14% masuk dari bawah layar */
    scrub: 0.6                 /* parallax mengikuti scroll dengan sedikit peredaman */
  };

  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: M.ease, duration: M.dur });

  /* ---------- Fungsi reusable ---------- */

  /* Reveal satu elemen: naik dan memudar masuk, sekali saja */
  function reveal(el, dist) {
    gsap.fromTo(el, { opacity: 0, y: dist }, {
      opacity: 1, y: 0, clearProps: 'transform',
      scrollTrigger: { trigger: el, start: M.start, once: true }
    });
  }

  /* Reveal grup dengan stagger. yPercent dipakai agar tidak bentrok dengan y milik hover */
  function staggerIn(items, trigger, distPct) {
    if (!items.length) return;
    gsap.fromTo(items, { opacity: 0, yPercent: distPct }, {
      opacity: 1, yPercent: 0, stagger: M.stagger,
      scrollTrigger: { trigger: trigger || items[0], start: M.start, once: true }
    });
  }

  /* Parallax halus: gambar bergeser di dalam bingkainya */
  function parallax(img, trigger, amount) {
    gsap.fromTo(img, { yPercent: -amount }, {
      yPercent: amount, ease: 'none',
      scrollTrigger: { trigger: trigger, start: 'top bottom', end: 'bottom top', scrub: M.scrub }
    });
  }

  /* Kartu pintar: angkat, skala tipis, zoom gambar. Kembali mulus saat kursor keluar */
  function smartCard(card, opts) {
    var img = opts.img ? card.querySelector(opts.img) : null;
    var enter = function () {
      gsap.to(card, { y: -opts.lift, scale: opts.scale, duration: M.durHover, ease: M.easeSoft, overwrite: 'auto' });
      if (img) gsap.to(img, { scale: opts.zoom, duration: M.durHover * 1.6, ease: M.easeSoft, overwrite: 'auto' });
      card.classList.add('is-hover');
    };
    var leave = function () {
      gsap.to(card, { y: 0, scale: 1, duration: M.durHover, ease: M.easeSoft, overwrite: 'auto' });
      if (img) gsap.to(img, { scale: 1, duration: M.durHover * 1.6, ease: M.easeSoft, overwrite: 'auto' });
      card.classList.remove('is-hover');
    };
    card.addEventListener('mouseenter', enter);
    card.addEventListener('mouseleave', leave);
    card.addEventListener('focusin', enter);
    card.addEventListener('focusout', leave);
  }

  /* ---------- Garis progres scroll (tetap jalan saat gerak dikurangi: ini penunjuk posisi, bukan animasi) ---------- */
  var bar = document.querySelector('.scroll-progress span');
  if (bar) {
    gsap.set(bar, { scaleX: 0, transformOrigin: '0 50%' });
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: function () { var max = ScrollTrigger.maxScroll(window) || 1; gsap.set(bar, { scaleX: Math.min(1, window.scrollY / max) }); },
      onRefresh: function () { var max = ScrollTrigger.maxScroll(window) || 1; gsap.set(bar, { scaleX: Math.min(1, window.scrollY / max) }); }
    });
  }

  var mm = gsap.matchMedia();
  mm.add({
    motion: '(prefers-reduced-motion: no-preference)',
    desktop: '(min-width: 48rem)',
    wide: '(min-width: 64.0625rem)',
    hover: '(hover: hover) and (pointer: fine)'
  }, function (ctx) {
    var c = ctx.conditions;
    if (!c.motion) { root.classList.remove('motion'); return; }
    var dist = c.desktop ? 40 : 24;          /* jarak naik reveal */
    var depth = c.desktop ? 1 : 0.55;        /* kekuatan parallax */

    /* Hero beranda: urutan masuk sinematik sekali saat halaman dibuka */
    if (document.querySelector('.giant')) {
      var hero = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.4 } });
      hero.fromTo('.giant', { clipPath: 'inset(0 0 100% 0)', yPercent: 30 }, { clipPath: 'inset(0 0 0% 0)', yPercent: 0, duration: 1.3 })
          .fromTo('.hero-band img', { scale: 1.14 }, { scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
          .fromTo('.hero-band', { opacity: 0 }, { opacity: 1, duration: 1.0, ease: 'power1.out' }, 0);
    }
    /* Intro di bawah foto beranda: masuk saat discroll */
    if (document.querySelector('.hero-intro')) {
      gsap.timeline({ scrollTrigger: { trigger: '.hero-intro', start: 'top 80%', once: true }, defaults: { ease: M.ease, duration: M.dur } })
          .fromTo('.hero h1', { opacity: 0, y: dist }, { opacity: 1, y: 0 })
          .fromTo('.hero .sub', { opacity: 0, y: dist * 0.6 }, { opacity: 1, y: 0 }, '-=0.75')
          .fromTo('.hero .actions > *', { opacity: 0, y: dist * 0.5 }, { opacity: 1, y: 0, stagger: M.stagger }, '-=0.75')
          .fromTo('.facts li', { opacity: 0, yPercent: 30 }, { opacity: 1, yPercent: 0, stagger: M.stagger }, '-=0.9');
    }

    /* Kepala halaman dalam: jejak, judul, kalimat, tombol masuk berurutan saat halaman dibuka */
    var headParts = gsap.utils.toArray('.page-head .crumbs, .page-head .page-title, .page-head .lede, .page-head .actions, .pd-media');
    if (headParts.length) {
      gsap.fromTo(headParts, { opacity: 0, y: dist * 0.8 }, { opacity: 1, y: 0, stagger: M.stagger, duration: 1.1, ease: 'expo.out', clearProps: 'transform' });
    }
    var pband = document.querySelector('.page-band img');
    if (pband) gsap.fromTo(pband, { scale: 1.12 }, { scale: 1, duration: 2, ease: 'power2.out' });

    /* Reveal umum untuk kepala section dan blok tunggal */
    gsap.utils.toArray('[data-reveal]').forEach(function (el) { reveal(el, dist); });

    /* Grup dengan stagger */
    staggerIn(gsap.utils.toArray('#rail-kat > li'), '#rail-kat', 18);
    staggerIn(gsap.utils.toArray('#rail-prod > li'), '#rail-prod', 14);
    staggerIn(gsap.utils.toArray('.tiles > li'), '.tiles', 14);
    staggerIn(gsap.utils.toArray('.stats li'), '.stats', 30);
    gsap.utils.toArray('.faq-list').forEach(function (l) { staggerIn(l.querySelectorAll('details'), l, 40); });
    /* Grup halaman dalam: setiap [data-stagger] memunculkan anaknya berurutan */
    gsap.utils.toArray('[data-stagger]').forEach(function (g) { staggerIn(gsap.utils.toArray(g.children), g, 14); });

    /* Panduan memilih mesin las: tab kebutuhan muncul, lalu foto rekomendasi pertama terbuka dari bawah */
    var chooserEl = document.querySelector('[data-chooser]');
    if (chooserEl) {
      var firstPanel = chooserEl.querySelector('.chooser-panel:not([hidden])');
      gsap.timeline({ scrollTrigger: { trigger: chooserEl, start: M.start, once: true } })
        .fromTo(chooserEl.querySelectorAll('.chooser-tabs button'), { opacity: 0, y: dist * 0.5 }, { opacity: 1, y: 0, stagger: M.stagger, duration: 0.8, clearProps: 'transform,opacity' })
        .fromTo(firstPanel.querySelector('.chooser-media'), { clipPath: 'inset(100% 0% 0% 0% round 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 8px)', duration: 1.2, ease: 'expo.out' }, 0.15)
        .fromTo(firstPanel.querySelector('.chooser-media img'), { scale: 1.15 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0.15)
        .fromTo(firstPanel.querySelectorAll('.chooser-body > *'), { opacity: 0, y: dist * 0.6 }, { opacity: 1, y: 0, stagger: 0.07, duration: 0.9, clearProps: 'transform,opacity' }, 0.35);
    }

    /* Parallax foto besar */
    root.classList.add('has-parallax');
    gsap.utils.toArray('[data-pimg]').forEach(function (box) {
      var img = box.querySelector('img'); if (!img) return;
      parallax(img, box, 7 * depth);
    });

    /* Section Mengapa: foto melebar dari kartu ke layar penuh, zoom keluar, panel masuk bergantian */
    var whyCard = document.getElementById('why-card');
    if (whyCard) {
      var whyImg = whyCard.querySelector('#why-media img');
      gsap.timeline({ scrollTrigger: { trigger: whyCard, start: 'top bottom', end: 'top top', scrub: M.scrub } })
          .fromTo(whyCard, { '--p': 0 }, { '--p': 1, ease: 'power2.inOut' }, 0)
          .fromTo(whyImg, { scale: 1.18 }, { scale: 1, ease: 'none' }, 0);
      gsap.fromTo(whyImg, { yPercent: -4 * depth }, { yPercent: 4 * depth, ease: 'none',
        scrollTrigger: { trigger: whyCard, start: 'top bottom', end: 'bottom top', scrub: M.scrub } });
      gsap.fromTo('.why-panel', { opacity: 0, x: -48 }, {
        opacity: 1, x: 0, stagger: 0.16, duration: 1.1,
        scrollTrigger: { trigger: whyCard, start: 'top 40%', once: true }
      });
    }

    /* Peta titik: muncul berurutan dari barat ke timur */
    var dots = gsap.utils.toArray('#map circle');
    if (dots.length) {
      gsap.fromTo(dots, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, {
        opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)',
        stagger: { each: 0.0012, from: 'start' },
        scrollTrigger: { trigger: '#map', start: 'top 80%', once: true }
      });
    }


    /* Section satu layar yang dipin (Pengiriman di Dealer, Kontribusi di Tentang Kami).
       Foto membuka dari kartu ke setengah layar penuh, lalu isi kanan menyala berurutan */
    var headH = function () { var m = document.querySelector('.mainbar'); return m ? m.offsetHeight : 0; };
    gsap.utils.toArray('.ship-pin').forEach(function (ship) {
      if (!c.wide) {
        staggerIn(gsap.utils.toArray(ship.querySelectorAll('.ship-body > *')), ship.querySelector('.ship-body'), 20);
        return;
      }
      var route = ship.querySelectorAll('.ship-route li');
      var years = ship.querySelectorAll('.ship-years li');
      var bar = ship.querySelector('.ship-years-bar');
      /* Dipin tepat di bawah header yang menempel, agar bagian atas section tidak tertutup */
      var tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: ship, start: function () { return 'top ' + headH() + 'px'; }, end: '+=120%', pin: true, scrub: M.scrub, anticipatePin: 1, invalidateOnRefresh: true }
      })
        .fromTo(ship.querySelector('.ship-media'), { clipPath: 'inset(12% 10% 12% 12% round 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1 }, 0)
        .fromTo(ship.querySelector('.ship-media img'), { scale: 1.2 }, { scale: 1, duration: 1.2 }, 0)
        .fromTo(ship.querySelectorAll('.ship-body .h2, .ship-body .lede'), { opacity: 0, y: dist }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.3, ease: 'power2.out' }, 0.05);
      if (route.length) tl.fromTo(route, { opacity: 0.2, x: -dist * 0.5 }, { opacity: 1, x: 0, stagger: 0.18, duration: 0.25, ease: 'power2.out' }, 0.35);
      /* Tahun sponsor: garis tembaga merambat 2011 ke 2016, tiap tahun menyala saat garis lewat */
      if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.85 }, 0.35);
      if (years.length) tl.fromTo(years, { opacity: 0.2, y: dist * 0.4 }, { opacity: 1, y: 0, stagger: 0.85 / years.length, duration: 0.2, ease: 'power2.out' }, 0.35);
      tl.fromTo(ship.querySelector('.ship-note'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1.2)
        .to({}, { duration: 0.2 });
    });

    /* CTA penutup: dipin satu layar; foto membuka dari kartu ke layar penuh, lalu teks dan tombol naik */
    var fcta = document.querySelector('.fcta-pin');
    if (fcta) {
      var fImg = fcta.querySelector('.fcta-media img');
      gsap.fromTo('.fcta-media', { clipPath: 'inset(8% 6% round 8px)' }, { clipPath: 'inset(0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: '.final-cta', start: 'top bottom', end: 'top top', scrub: M.scrub } });
      var ftl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: fcta, start: 'top top', end: c.desktop ? '+=100%' : '+=80%', pin: true, scrub: M.scrub, anticipatePin: 1 }
      });
      ftl.fromTo(fImg, { scale: 1.22 }, { scale: 1, ease: 'none', duration: 1 }, 0)
         .fromTo('.fcta-shade', { opacity: 0.35 }, { opacity: 1, ease: 'none', duration: 0.5 }, 0)
         .fromTo('.fcta-title .ln > span', { opacity: 0, yPercent: 110 }, { opacity: 1, yPercent: 0, stagger: 0.12, duration: 0.4 }, 0.15)
         .fromTo('.fcta-sub', { opacity: 0, y: dist }, { opacity: 1, y: 0, duration: 0.35 }, 0.4)
         .fromTo('.fcta-actions > *', { opacity: 0, y: dist * 0.6 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.3 }, 0.5)
         .to({}, { duration: 0.2 });
    }

    /* Footer dibuat setelah pin agar posisinya dihitung sesudah ruang pin */
    staggerIn(gsap.utils.toArray('.foot-cols nav, .foot-contact'), '.foot', 20);

    /* Kartu: hanya foto yang sedikit membesar saat hover, kartu tidak terangkat */
    if (c.hover) {
      gsap.utils.toArray('.cat').forEach(function (el) { smartCard(el, { img: 'figure img', lift: 0, scale: 1, zoom: 1.04 }); });
      gsap.utils.toArray('.prod').forEach(function (el) { smartCard(el, { img: 'figure img', lift: 0, scale: 1, zoom: 1.04 }); });
      gsap.utils.toArray('.tile, .acard').forEach(function (el) { smartCard(el, { img: 'img', lift: 0, scale: 1, zoom: 1.04 }); });
      gsap.utils.toArray('.brand-tile').forEach(function (el) { smartCard(el, { img: null, lift: 0, scale: 1, zoom: 1 }); });
    }

    return function () { root.classList.remove('has-parallax'); };
  });

  /* Hitung ulang posisi setelah font, gambar, dan perubahan tab */
  window.PanatekMotion = { refresh: function () { ScrollTrigger.refresh(); } };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  window.__motionReady = true;
})();
