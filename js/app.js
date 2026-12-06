(function () {
  'use strict';

  var CATALOG = window.CATALOG || { navidad: [], joyas: [] };
  var WA = window.WHATSAPP_NUMBER || '573114966970';
  var STORE_KEY = 'almacenBonitoCart';
  var IMG = 'img/';

  var ALL = {};
  Object.keys(CATALOG).forEach(function (sec) {
    CATALOG[sec].forEach(function (p) { p.imgs = (p.imgs || []).slice(0, 2); ALL[p.id] = p; });
  });

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function fmt(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function plural(n) { return n + (n === 1 ? ' producto' : ' productos'); }
  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }

  /* ---------- Carrito (se guarda en el navegador) ---------- */
  var cart = {};
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    Object.keys(saved).forEach(function (id) {
      var p = ALL[id];
      if (p && !p.soldOut && saved[id] > 0) cart[id] = Math.min(99, saved[id] | 0);
    });
  } catch (e) {}

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (e) {} }
  function setQty(id, q) {
    if (q <= 0) delete cart[id]; else cart[id] = Math.min(99, q);
    save(); renderCart(); updateCardButtons();
  }

  /* ---------- Tarjetas ---------- */
  var cardButtons = {};

  function buildCard(p) {
    var current = 0;
    var mainImg = el('img', { src: IMG + p.imgs[0], alt: p.name, loading: 'lazy', decoding: 'async', width: 900, height: 900 });
    var zoomBtn = el('button', {
      type: 'button', class: 'card__zoom', 'aria-label': 'Ver foto grande de ' + p.name,
      onclick: function () { openLightbox(p, current); }
    }, [mainImg]);
    var hint = el('span', { class: 'card__zoom-hint', 'aria-hidden': 'true' });
    hint.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5"/></svg>';
    var media = el('div', { class: 'card__media' }, [zoomBtn, el('span', { class: 'card__tag', text: p.tag }), hint]);
    if (p.soldOut) {
      var so = el('div', { class: 'card__soldout', text: 'Agotado' });
      so.style.pointerEvents = 'none';
      media.appendChild(so);
    }

    var thumbs = null;
    if (p.imgs.length > 1) {
      thumbs = el('div', { class: 'card__thumbs' });
      p.imgs.forEach(function (src, i) {
        var t = el('button', {
          type: 'button', class: 'thumb' + (i === 0 ? ' is-on' : ''),
          'aria-label': 'Ver foto ' + (i + 1) + ' de ' + p.name, 'aria-pressed': i === 0 ? 'true' : 'false',
          onclick: function () {
            current = i;
            mainImg.src = IMG + src;
            $$('.thumb', thumbs).forEach(function (b, j) { b.classList.toggle('is-on', j === i); b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
          }
        }, [el('img', { src: IMG + src, alt: '', loading: 'lazy' })]);
        thumbs.appendChild(t);
      });
    }

    var btn = el('button', { type: 'button', class: 'btn' });
    if (p.soldOut) { btn.disabled = true; btn.textContent = 'Agotado'; }
    else btn.addEventListener('click', function () {
      if (cart[p.id]) { openCart(); return; }
      setQty(p.id, 1);
      bumpCart();
      toast('Agregaste ' + p.name);
    });
    cardButtons[p.id] = btn;

    var price = el('div', {}, [
      el('div', { class: 'card__ptop', text: p.price ? 'Desde' : 'Precio' }),
      el('div', { class: 'card__price', text: p.price ? fmt(p.price) : 'Consultar' })
    ]);

    return el('article', { class: 'card' }, [
      media, thumbs,
      el('div', { class: 'card__body' }, [
        el('h3', { class: 'card__name', text: p.name }),
        el('p', { class: 'card__desc', text: p.desc }),
        el('div', { class: 'card__row' }, [price, btn])
      ])
    ]);
  }

  function updateCardButtons() {
    Object.keys(cardButtons).forEach(function (id) {
      var b = cardButtons[id], p = ALL[id];
      if (p.soldOut) return;
      var q = cart[id] || 0;
      b.textContent = q ? 'En tu carrito (' + q + ')' : 'Agregar';
      b.classList.toggle('is-in', !!q);
      b.setAttribute('aria-label', q ? p.name + ': ' + q + ' en tu carrito. Abrir carrito' : 'Agregar ' + p.name + ' al carrito');
    });
  }

  Object.keys(CATALOG).forEach(function (sec) {
    var grid = $('[data-grid="' + sec + '"]');
    if (grid) CATALOG[sec].forEach(function (p) { grid.appendChild(buildCard(p)); });
  });
  $$('[data-count]').forEach(function (n) {
    n.textContent = n.getAttribute('data-count').split(' ').reduce(function (t, k) { return t + (CATALOG[k] ? CATALOG[k].length : 0); }, 0);
  });

  /* ---------- Filtros ---------- */
  $$('[data-filter]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      $$('[data-filter]').forEach(function (c) { var on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      $$('[data-section]').forEach(function (s) { s.hidden = !(f === 'todo' || s.getAttribute('data-section') === f); });
    });
  });
  // Si alguien toca "Navidad" o "Joyería" estando filtrado, muestra todo de nuevo.
  $$('a[href="#navidad"], a[href="#joyas"], a[href="#relojes"], a[href="#ropa"]').forEach(function (a) {
    a.addEventListener('click', function () {
      var target = $(a.getAttribute('href'));
      if (target && target.hidden) $('[data-filter="todo"]').click();
    });
  });

  /* ---------- Panel del carrito ---------- */
  var cartEl = $('[data-cart]');
  var floatbar = $('.floatbar');
  var lastFocus = null;

  function openCart() {
    lastFocus = document.activeElement;
    cartEl.hidden = false;
    document.body.classList.add('no-scroll');
    floatbar.hidden = true;
    var closeBtn = $('.icon-btn', cartEl);
    if (closeBtn) closeBtn.focus();
  }
  function closeCart() {
    cartEl.hidden = true;
    document.body.classList.remove('no-scroll');
    renderCart();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $$('[data-close-cart]').forEach(function (b) { b.addEventListener('click', closeCart); });
  /* ---------- Foto ampliada ---------- */
  var lb = $('[data-lightbox]');
  var lbImg = $('[data-lightbox-img]');
  var lbPrev = $('[data-lightbox-prev]'), lbNext = $('[data-lightbox-next]');
  var lbProduct = null, lbIndex = 0, lbFocus = null;

  function showLightboxImage() {
    var imgs = lbProduct.imgs;
    lbImg.src = IMG + imgs[lbIndex];
    lbImg.alt = lbProduct.name + (imgs.length > 1 ? ', foto ' + (lbIndex + 1) + ' de ' + imgs.length : '');
    $('[data-lightbox-name]').textContent = lbProduct.name;
    $('[data-lightbox-count]').textContent = imgs.length > 1 ? (lbIndex + 1) + ' / ' + imgs.length : '';
    lbPrev.hidden = lbNext.hidden = imgs.length < 2;
  }
  function openLightbox(p, index) {
    lbFocus = document.activeElement;
    lbProduct = p; lbIndex = index || 0;
    showLightboxImage();
    lb.hidden = false;
    document.body.classList.add('no-scroll');
    $('.lightbox__close', lb).focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    if (cartEl.hidden) document.body.classList.remove('no-scroll');
    if (lbFocus && lbFocus.focus) lbFocus.focus();
  }
  function stepLightbox(d) {
    if (!lbProduct || lbProduct.imgs.length < 2) return;
    lbIndex = (lbIndex + d + lbProduct.imgs.length) % lbProduct.imgs.length;
    showLightboxImage();
  }
  $$('[data-close-lightbox]').forEach(function (b) { b.addEventListener('click', closeLightbox); });
  lbPrev.addEventListener('click', function () { stepLightbox(-1); });
  lbNext.addEventListener('click', function () { stepLightbox(1); });
  // Deslizar con el dedo para cambiar de foto
  var touchX = null;
  lbImg.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lbImg.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
    touchX = null;
  });

  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      return;
    }
    if (e.key === 'Escape' && !cartEl.hidden) closeCart();
  });
  $('[data-clear-cart]').addEventListener('click', function () { cart = {}; save(); renderCart(); updateCardButtons(); });

  function renderCart() {
    var ids = Object.keys(cart).filter(function (id) { return ALL[id]; });
    var count = 0, total = 0, consultar = false, lines = [];
    var list = $('[data-cart-list]');
    list.innerHTML = '';

    ids.forEach(function (id) {
      var p = ALL[id], q = cart[id];
      count += q;
      if (p.price) total += p.price * q; else consultar = true;
      lines.push('• ' + q + ' x ' + p.name + (p.price ? ' (' + fmt(p.price) + ' c/u)' : ' (precio por confirmar)'));
      list.appendChild(el('div', { class: 'line' }, [
        el('img', { src: IMG + p.imgs[0], alt: '' }),
        el('div', { class: 'line__info' }, [
          el('div', { class: 'line__name', text: p.name }),
          el('div', { class: 'line__price', text: p.price ? fmt(p.price) + ' c/u · ' + fmt(p.price * q) : 'Precio por confirmar' }),
          el('div', { class: 'line__row' }, [
            el('div', { class: 'qty' }, [
              el('button', { type: 'button', 'aria-label': 'Restar uno de ' + p.name, text: '−', onclick: function () { setQty(id, q - 1); } }),
              el('span', { text: String(q) }),
              el('button', { type: 'button', 'aria-label': 'Sumar uno de ' + p.name, text: '+', onclick: function () { setQty(id, q + 1); } })
            ]),
            el('button', { type: 'button', class: 'link-btn', text: 'Quitar', onclick: function () { setQty(id, 0); } })
          ])
        ])
      ]));
    });

    var label = plural(count);
    $$('[data-cart-count]').forEach(function (n) { n.textContent = count; });
    $$('[data-cart-label]').forEach(function (n) { n.textContent = label; });
    $$('[data-open-cart].cart-btn').forEach(function (b) { b.setAttribute('aria-label', 'Abrir carrito, ' + label); });

    var empty = count === 0;
    $('[data-cart-empty]').hidden = !empty;
    list.hidden = empty;
    $('[data-cart-foot]').hidden = empty;
    $('[data-cart-total]').textContent = fmt(total);
    $('[data-cart-consult]').hidden = !consultar;
    floatbar.hidden = empty || !cartEl.hidden;

    var msg = 'Hola, vi el catálogo de Almacén Bonito de Andrea y me interesan estos productos:\n\n' +
      lines.join('\n') +
      '\n\nTotal de referencia: ' + fmt(total) + (consultar ? ' + productos por confirmar' : '') +
      '\n\n¿Me confirmas la disponibilidad, por favor? Gracias.';
    $('[data-wa-link]').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  }

  $('[data-wa-general]').href = 'https://wa.me/' + WA + '?text=' +
    encodeURIComponent('Hola, vi el catálogo de Almacén Bonito de Andrea y quiero hacer una consulta.');

  /* ---------- Detalles ---------- */
  var toastEl = $('[data-toast]'), toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1800);
  }
  function bumpCart() {
    $$('.cart-btn').forEach(function (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  }

  renderCart();
  updateCardButtons();
})();
