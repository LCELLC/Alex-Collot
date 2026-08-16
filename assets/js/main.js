/* ============================================================
   Alexandre Collot — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. Bilingual switch (FR default, EN via data-en) ---------- */

  var i18nNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  i18nNodes.forEach(function (el) { el.dataset.fr = el.innerHTML; });

  var attrNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en-attr]'));
  attrNodes.forEach(function (el) {
    // format: data-en-attr="aria-label|Text ; title|Other"
    var pairs = el.dataset.enAttr.split(';');
    var store = {};
    pairs.forEach(function (p) {
      var name = p.split('|')[0].trim();
      store[name] = el.getAttribute(name) || '';
    });
    el.dataset.frAttr = JSON.stringify(store);
  });

  var langButtons = Array.prototype.slice.call(document.querySelectorAll('.lang button'));

  function setLang(lang, persist) {
    document.documentElement.lang = lang;

    i18nNodes.forEach(function (el) {
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.fr;
    });

    attrNodes.forEach(function (el) {
      if (lang === 'en') {
        el.dataset.enAttr.split(';').forEach(function (p) {
          var bits = p.split('|');
          if (bits.length === 2) el.setAttribute(bits[0].trim(), bits[1].trim());
        });
      } else {
        var store = JSON.parse(el.dataset.frAttr);
        Object.keys(store).forEach(function (k) { el.setAttribute(k, store[k]); });
      }
    });

    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });

    if (persist) {
      try { localStorage.setItem('ac-lang', lang); } catch (e) {}
    }
  }

  var stored = null;
  try { stored = localStorage.getItem('ac-lang'); } catch (e) {}
  var initial = stored || ((navigator.language || 'fr').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
  setLang(initial, false);

  langButtons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
  });

  /* ---------- 2. Nav state + mobile drawer ---------- */

  var nav = document.querySelector('.nav');
  var onScroll = function () {
    nav.classList.toggle('is-solid', window.scrollY > 60);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var burger = document.querySelector('.burger');
  var drawer = document.getElementById('drawer');

  function closeDrawer() {
    drawer.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
  }

  burger.addEventListener('click', function () {
    var open = drawer.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('is-locked', open);
  });

  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeDrawer);
  });

  /* ---------- 3. Scroll reveal ---------- */

  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 4, 3) * 0.08) + 's';
      io.observe(el);
    });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. Animated stat counters ---------- */

  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.dataset.count, 10);
        var suffix = el.dataset.suffix || '';
        var start = performance.now();
        var dur = 1200;
        (function step(now) {
          var p = Math.min((now - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + (p === 1 ? suffix : '');
          if (p < 1) requestAnimationFrame(step);
        })(start);
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- 5. Lightbox gallery ---------- */

  var plates = Array.prototype.slice.call(document.querySelectorAll('.plate'));
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  var lbName = lb.querySelector('figcaption b');
  var lbTag = lb.querySelector('figcaption span');
  var index = 0;
  var lastFocus = null;

  function show(i) {
    index = (i + plates.length) % plates.length;
    var p = plates[index];
    var img = p.querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbName.textContent = p.querySelector('.plate__name').textContent;
    lbTag.textContent = p.querySelector('.plate__tag').textContent;
  }

  function openLb(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    lb.querySelector('.lb-close').focus();
  }

  function closeLb() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  }

  plates.forEach(function (p, i) {
    p.addEventListener('click', function () { openLb(i); });
  });

  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', function (e) {
    if (drawer.classList.contains('is-open') && e.key === 'Escape') { closeDrawer(); return; }
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  /* swipe on touch devices */
  var touchX = null;
  lb.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 55) show(dx < 0 ? index + 1 : index - 1);
    touchX = null;
  }, { passive: true });

  /* ---------- 6. Current year ---------- */

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
