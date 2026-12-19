/* Xclusive Interiors — interactions */
(function () {
  'use strict';

  var WA_NUMBER = '918055506655';
  var PHONE_DISPLAY = '+91 80555 06655';
  var PHONE_TEL = 'tel:+918055506655';

  /* ---------- Home: always start at the top ---------- */
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  var isHome = document.body && document.body.getAttribute('data-page') === 'home';
  if (isHome) {
    var toTop = function () { window.scrollTo(0, 0); };
    toTop();
    window.addEventListener('load', function () { toTop(); setTimeout(toTop, 60); });
    window.addEventListener('pageshow', toTop);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a.brand');
      if (a) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });
  }

  /* ---------- Menu ---------- */
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('is-locked', open);
      document.querySelector('.site-header').classList.toggle('is-dark', open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) burger.click();
    });
  }

  /* ---------- Header: colour inversion + hide on scroll down ---------- */
  var header = document.querySelector('.site-header');
  var lastY = window.scrollY;

  function darkSections() {
    return Array.prototype.slice.call(document.querySelectorAll('[data-header="dark"]'));
  }
  var lights = darkSections();

  function updateHeader() {
    if (!header) return;
    if (menu && menu.classList.contains('is-open')) return;
    var y = window.scrollY;
    var probe = y + 34;
    var overMedia = false;
    for (var i = 0; i < lights.length; i++) {
      var el = lights[i];
      var top = el.offsetTop;
      var bottom = top + el.offsetHeight;
      if (probe >= top && probe < bottom) { overMedia = true; break; }
    }
    // Over full-bleed photography the header stays light; over pale sections it inverts to ink.
    header.classList.toggle('is-dark', !overMedia);
    header.classList.toggle('is-hidden', y > 220 && y > lastY);
    lastY = y;
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', function () { lights = darkSections(); updateHeader(); });
  updateHeader();

  /* ---------- Reveal on scroll ---------- */
  var revealables = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.06 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Project filter ---------- */
  var tab = document.querySelector('.filter-tab');
  var panel = document.querySelector('.filter-panel');
  if (tab && panel) {
    tab.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      tab.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var closeBtn = panel.querySelector('.filter-close');
    if (closeBtn) closeBtn.addEventListener('click', function () { panel.classList.remove('is-open'); tab.setAttribute('aria-expanded', 'false'); });

    panel.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-filter');
        panel.querySelectorAll('[data-filter]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        document.querySelectorAll('.card[data-cat]').forEach(function (card) {
          var show = val === 'all' || card.getAttribute('data-cat') === val;
          card.classList.toggle('is-hidden', !show);
        });
        panel.classList.remove('is-open');
        tab.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.querySelector('.lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    document.querySelectorAll('.gallery figure').forEach(function (fig) {
      fig.addEventListener('click', function () {
        var img = fig.querySelector('img');
        if (!img) return;
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
        lb.classList.add('is-open');
        document.body.classList.add('is-locked');
      });
    });
    function closeLb() { lb.classList.remove('is-open'); document.body.classList.remove('is-locked'); }
    lb.addEventListener('click', closeLb);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLb();
    });
  }

  /* ---------- Count-up numbers ---------- */
  var nums = document.querySelectorAll('[data-count]');
  if (nums.length && 'IntersectionObserver' in window) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        nio.unobserve(el);
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var t0 = null;
        function tick(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1400, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var v = Math.round(target * eased);
          el.textContent = v.toLocaleString('en-IN') + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { nio.observe(n); });
  }

  /* ---------- Enquiry form: validated, then handed to WhatsApp ---------- */
  var form = document.querySelector('form[data-wa]');
  if (form) {
    var note = form.querySelector('.form__note');
    var btn = form.querySelector('button[type="submit"]');
    var wa = form.getAttribute('data-wa');
    function normPhone(v) {
      var d = (v || '').replace(/\D/g, '');
      if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
      if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
      return d;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var phone = normPhone(d.get('phone'));
      var name = (d.get('name') || '').trim();
      note.className = 'form__note';
      if ((d.get('website') || '').length) { return; }
      if (name.length < 2) { note.textContent = 'Please enter your name.'; form.elements.name.focus(); return; }
      if (!/^([6-9]\d{9}|\d{11,15})$/.test(phone)) { note.textContent = 'Please enter a valid 10-digit mobile number.'; form.elements.phone.focus(); return; }
      var waText = 'Hello Xclusive Interiors, I would like to book a free design consultation.' +
        '\nName: ' + name + '\nPhone: ' + phone +
        '\nProperty: ' + (d.get('type') || '') +
        (d.get('area') ? '\nCarpet area: ' + d.get('area') + ' sq ft' : '') +
        '\nLocation: ' + (d.get('location') || '') +
        (d.get('email') ? '\nEmail: ' + d.get('email') : '');
      var waUrl = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(waText);
      note.className = 'form__note is-ok';
      note.innerHTML = 'Thank you, ' + name.replace(/[<>&]/g, '') + '. Your enquiry is ready in WhatsApp — press send and our team will call you within 24 hours. ' +
        'If it did not open, <a href="' + waUrl + '" target="_blank" rel="noopener">tap here to send it</a>, or call us on ' + PHONE_DISPLAY + '.';
      window.open(waUrl, '_blank', 'noopener');
    });
  }

  /* ---------- Quick contact: WhatsApp + call ---------- */
  var q = document.createElement('div');
  q.className = 'quick';
  q.innerHTML =
    '<a class="q-call" href="' + PHONE_TEL + '" aria-label="Call Xclusive Interiors">Call</a>' +
    '<a href="https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Hello Xclusive Interiors, I would like to discuss an interior design project.') +
    '" target="_blank" rel="noopener" aria-label="WhatsApp Xclusive Interiors">' +
    'WhatsApp</a>';
  document.body.appendChild(q);

  /* ---------- Hero: auto-sliding projects ---------- */
  var hero = document.querySelector('.hero');
  if (hero) {
    var track = hero.querySelector('.hero__track');
    var slides = hero.querySelectorAll('.hero__slide');
    var N = slides.length - 1;               // last slide is a clone of the first
    var dots = hero.querySelectorAll('.hdot');
    var labelName = hero.querySelector('.hero__label-name');
    var labelLink = hero.querySelector('.hero__label');
    var idx = 0, timer = null, DUR = 4000, moving = false;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    hero.style.setProperty('--hero-dur', (DUR / 1000) + 's');
    // load the other slides only after the page is ready, so the first view appears fast
    function fillSlides() {
      hero.querySelectorAll('img[data-src]').forEach(function (im) { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); });
    }
    if (document.readyState === 'complete') { setTimeout(fillSlides, 300); } else { window.addEventListener('load', function () { setTimeout(fillSlides, 300); }); }
    function mark(i) {
      var k = i % N;
      dots.forEach(function (d, j) { d.classList.toggle('is-active', j === k); d.classList.remove('is-done'); });
      var sl = slides[k];
      labelName.textContent = sl.getAttribute('data-name');
      labelLink.setAttribute('href', 'projects/' + sl.getAttribute('data-slug') + '.html');
      var act = hero.querySelector('.hdot.is-active');
      if (act) { act.classList.remove('is-active'); void act.offsetWidth; act.classList.add('is-active'); }
    }
    function go(i, instant) {
      idx = i;
      track.style.transition = (instant || reduce) ? 'none' : 'transform .9s cubic-bezier(.22,.61,.36,1)';
      track.style.transform = 'translateX(' + (-100 * idx) + '%)';
      mark(idx);
      if (reduce && idx >= N) { go(0, true); }
      if (instant || reduce) moving = false;
    }
    track.addEventListener('transitionend', function () {
      if (idx >= N) { go(0, true); }
      moving = false;
    });
    function next(step) {
      if (moving) return;
      var t = idx + step;
      if (t < 0) { go(N, true); void track.offsetWidth; t = N - 1; }
      moving = true; go(t);
    }
    function play() { if (timer) return; timer = setInterval(function () { next(1); }, DUR); hero.classList.remove('is-paused'); }
    function stop() { clearInterval(timer); timer = null; hero.classList.add('is-paused'); }
    hero.querySelectorAll('.harr').forEach(function (b) {
      b.addEventListener('click', function () { stop(); next(parseInt(b.getAttribute('data-dir'), 10)); play(); });
    });
    dots.forEach(function (d) {
      d.addEventListener('click', function () { stop(); moving = true; go(parseInt(d.getAttribute('data-i'), 10)); play(); });
    });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : play(); });
    mark(0); play();            // starts by itself
  }

  /* ---------- Process: interactive steps, advances at reading speed ---------- */
  var proc = document.querySelector('.process');
  if (proc) {
    var nodes = proc.querySelectorAll('.pnode');
    var panels = proc.querySelectorAll('.ppanel');
    var bar = proc.querySelector('.pbar i');
    var cur = 0, ptimer = null, inView = false;
    function readTime(i) {
      var t = (panels[i].textContent || '').replace(/\s+/g, ' ').trim();
      return Math.min(13000, Math.max(6500, 1500 + t.length * 32));
    }
    function schedule(extra) {
      clearTimeout(ptimer);
      if (!inView) return;
      ptimer = setTimeout(function () { show(cur + 1, true); }, readTime(cur) + (extra || 0));
    }
    function show(i, auto) {
      cur = (i + nodes.length) % nodes.length;
      nodes.forEach(function (n, j) {
        n.classList.toggle('is-active', j === cur);
        n.classList.toggle('is-past', j < cur);
        n.setAttribute('aria-selected', j === cur ? 'true' : 'false');
      });
      panels.forEach(function (p, j) { p.classList.toggle('is-active', j === cur); });
      bar.style.width = ((cur + 1) / nodes.length * 100) + '%';
      var rail = proc.querySelector('.process__rail');
      if (nodes[cur].scrollIntoView && rail.scrollWidth > rail.clientWidth) {
        var n = nodes[cur];
        rail.scrollTo({ left: n.offsetLeft - rail.clientWidth / 2 + n.offsetWidth / 2, behavior: 'smooth' });
      }
      schedule(auto ? 0 : 12000);   // after a click, give the reader extra time
    }
    nodes.forEach(function (n) { n.addEventListener('click', function () { show(parseInt(n.getAttribute('data-i'), 10)); }); });
    proc.querySelectorAll('.pbtn').forEach(function (b) {
      b.addEventListener('click', function () { show(cur + parseInt(b.getAttribute('data-dir'), 10)); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) { inView = e.isIntersecting; if (inView) schedule(0); else clearTimeout(ptimer); });
      }, { threshold: 0.3 }).observe(proc);
    } else { inView = true; }
    show(0, true);
  }
})();
