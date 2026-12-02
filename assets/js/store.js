/* =====================================================================
   LastPage store engine
   Reads your books from products.js and draws the book cards, the
   Books page, the product page and the price list.
   You do NOT need to edit this file — to add a book, edit products.js.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  var RAW = Array.isArray(window.LASTPAGE_PRODUCTS) ? window.LASTPAGE_PRODUCTS : [];
  var seen = {};
  var BOOKS = RAW.filter(function (p, i) {
    if (!p || !p.id || !p.title) { console.warn('[LastPage] products.js: book #' + (i + 1) + ' is missing "id" or "title" and was skipped.'); return false; }
    if (seen[p.id]) { console.warn('[LastPage] products.js: duplicate id "' + p.id + '" — each book needs its own id.'); return false; }
    seen[p.id] = true;
    return p.hidden !== true;
  });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function inr(n) { return '₹' + Number(n || 0).toLocaleString('en-IN'); }
  function link(p) { return 'product.html?id=' + encodeURIComponent(p.id); }
  function soon(p) { return p.status === 'coming-soon'; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function niches() {
    var out = [];
    BOOKS.forEach(function (p) { if (p.niche && out.indexOf(p.niche) === -1) out.push(p.niche); });
    return out;
  }

  var I = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5v-15Z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>',
    insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>'
  };
  function ic(n) {
    return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[n] + '</svg>';
  }

  /* ---------- covers ---------- */
  var COVER_ICON = '<svg class="cover-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10c6-2 12-1 18 3v26c-6-4-12-5-18-3V10Z"/><path d="M42 10c-6-2-12-1-18 3v26c6-4 12-5 18-3V10Z" fill="var(--acc,#007AFE)" stroke="var(--acc,#007AFE)"/></svg>';

  // Auto-drawn cover, used when a book has no cover image (or the image fails to load)
  function coverArt(p) {
    var style = '--band:' + esc(p.coverColor || '#0B0D12') + ';--acc:' + esc(p.coverAccent || '#007AFE');
    return '<div class="cover" style="' + style + '">' +
      '<div class="cover-band"><b>Last<i>Page</i></b><span>' + esc(p.niche || 'Reference') + '</span></div>' +
      '<div class="cover-accent"></div>' +
      '<div class="cover-body">' + COVER_ICON +
      '<p class="cover-title">' + esc(p.title) + '</p><span class="cover-line"></span>' +
      '<p class="cover-sub">' + esc(p.subtitle || '') + '</p></div>' +
      '<div class="cover-foot"><span>' + esc(String(p.publisher || 'LastPage').toUpperCase()) + '</span><span>' + esc(p.format || 'PDF') + '</span></div>' +
      '</div>';
  }
  function coverFace(p, eager) {
    var html = coverArt(p);
    if (p.cover) html += '<img class="cover-img" src="' + esc(p.cover) + '" alt=""' + (eager ? '' : ' loading="lazy"') + ' onerror="this.remove()">';
    return html;
  }
  function book3d(p) {
    return '<div class="book-stage lg" data-tilt><div class="book-float">' +
      '<div class="book" role="img" aria-label="Cover of ' + esc(p.title) + '">' +
      '<div class="book-face book-front" aria-hidden="true">' + coverFace(p, true) + '<div class="book-hinge"></div><div class="book-glare"></div></div>' +
      '<div class="book-face book-spine" aria-hidden="true" style="background:' + esc(p.coverColor || '') + '"></div>' +
      '<div class="book-face book-pages" aria-hidden="true"></div><div class="book-face book-top" aria-hidden="true"></div>' +
      '<div class="book-face book-bottom" aria-hidden="true"></div><div class="book-face book-back" aria-hidden="true"></div>' +
      '</div></div><div class="book-shadow" aria-hidden="true"></div></div>';
  }

  /* ---------- cards ---------- */
  function priceTag(p) {
    return soon(p) ? '<span class="badge-soon">Coming soon</span>' : '<span class="card-price">' + inr(p.price) + '</span>';
  }
  function card(p, i) {
    return '<article class="book-card reveal" style="--d:' + ((i % 4) * 0.05).toFixed(2) + 's">' +
      '<a href="' + link(p) + '">' +
      '<div class="mini-cover">' + coverFace(p) + '</div>' +
      '<div class="book-card-body">' +
      (p.niche ? '<span class="niche">' + esc(p.niche) + '</span>' : '') +
      '<h3>' + esc(p.title) + '</h3>' +
      (p.subtitle ? '<p>' + esc(p.subtitle) + '</p>' : '') +
      '<div class="book-card-foot">' + priceTag(p) + '<span class="go">View' + ic('arrow') + '</span></div>' +
      '</div></a></article>';
  }
  function moreTile() {
    return '<div class="more-tile reveal"><span class="icon-badge">' + ic('spark') + '</span>' +
      '<h3>More books on the way</h3><p>New titles in new topics are being written. Follow us to hear first.</p>' +
      '<a class="btn btn-ghost btn-sm" data-href="instagram" href="https://www.instagram.com/" target="_blank" rel="noopener">' + ic('insta') + ' Follow on Instagram</a></div>';
  }
  function spotlight(p) {
    return '<div class="spotlight reveal">' +
      '<a class="mini-cover" href="' + link(p) + '" tabindex="-1" aria-hidden="true">' + coverFace(p) + '</a>' +
      '<div>' +
      (p.niche ? '<span class="niche">' + esc(p.niche) + '</span>' : '') +
      '<h3 class="spot-title"><a href="' + link(p) + '">' + esc(p.title) + '</a></h3>' +
      '<p class="lead">' + esc(p.description || p.subtitle || '') + '</p>' +
      factsHTML(p) +
      '<div class="hero-actions" style="margin-top:26px">' +
      '<a class="btn btn-primary" href="' + link(p) + (soon(p) ? '">View book' : '#buy">Get it — ' + inr(p.price)) + ic('arrow') + '</a>' +
      '<a class="btn btn-ghost" href="books.html">All books</a></div>' +
      '</div></div>';
  }
  function factsHTML(p) {
    var f = Array.isArray(p.facts) && p.facts.length ? p.facts : [[p.format || 'PDF', 'format']];
    return '<div class="facts">' + f.slice(0, 4).map(function (x) {
      return '<div class="fact"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>';
    }).join('') + '</div>';
  }

  /* ---------- Home: featured books ---------- */
  $$('[data-store="featured"]').forEach(function (el) {
    var list = BOOKS.filter(function (p) { return p.featured; });
    if (!list.length) list = BOOKS.slice(0, 3);
    list = list.slice(0, parseInt(el.getAttribute('data-limit') || '3', 10));
    if (!list.length) { var sec = el.closest('section'); if (sec) sec.hidden = true; return; }
    el.innerHTML = list.length === 1 ? spotlight(list[0]) :
      '<div class="book-grid">' + list.map(card).join('') + '</div>';
  });
  $$('[data-store="niche-links"]').forEach(function (el) {
    var n = niches();
    if (n.length < 2) { el.hidden = true; return; }
    el.innerHTML = n.map(function (x) { return '<a class="chip" href="books.html?topic=' + encodeURIComponent(x) + '">' + esc(x) + '</a>'; }).join('');
  });

  /* ---------- Books page: grid + topic filter ---------- */
  var grid = $('[data-store="grid"]');
  if (grid) {
    var filters = $('[data-store="filters"]');
    var count = $('[data-store="count"]');
    var params = new URLSearchParams(location.search);
    var active = params.get('topic') || 'All';
    var list = niches();
    if (list.indexOf(active) === -1) active = 'All';
    function draw() {
      var shown = BOOKS.filter(function (p) { return active === 'All' || p.niche === active; });
      grid.innerHTML = shown.map(card).join('') + moreTile();
      if (count) count.textContent = shown.length + (shown.length === 1 ? ' book' : ' books') + (active === 'All' ? '' : ' in ' + active);
      $$('.reveal', grid).forEach(function (e) { e.classList.add('in'); });
      if (window.LastPage) window.LastPage.fill(grid);
    }
    if (filters) {
      if (list.length < 2) filters.hidden = true;
      filters.innerHTML = ['All'].concat(list).map(function (x) {
        var n = x === 'All' ? BOOKS.length : BOOKS.filter(function (p) { return p.niche === x; }).length;
        return '<button type="button" class="chip" data-topic="' + esc(x) + '" aria-pressed="' + (x === active) + '">' + esc(x) + ' <small>' + n + '</small></button>';
      }).join('');
      filters.addEventListener('click', function (e) {
        var b = e.target.closest('[data-topic]'); if (!b) return;
        active = b.getAttribute('data-topic');
        $$('[data-topic]', filters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var u = new URL(location.href);
        if (active === 'All') u.searchParams.delete('topic'); else u.searchParams.set('topic', active);
        history.replaceState(null, '', u);
        draw();
      });
    }
    draw();
  }

  /* ---------- Pricing page: price list ---------- */
  $$('[data-store="price-table"]').forEach(function (el) {
    if (!BOOKS.length) { el.innerHTML = '<p class="muted">No books listed yet.</p>'; return; }
    el.innerHTML = '<table class="price-table"><thead><tr><th scope="col">Book</th><th scope="col">Topic</th><th scope="col">Format</th><th scope="col">Price (INR)</th></tr></thead><tbody>' +
      BOOKS.map(function (p) {
        return '<tr><td><a href="' + link(p) + '">' + esc(p.title) + '</a></td><td>' + esc(p.niche || '—') + '</td><td>' + esc(p.format || 'PDF') + '</td><td class="num">' + (soon(p) ? 'Coming soon' : inr(p.price) + ' <span class="muted small">one-time</span>') + '</td></tr>';
      }).join('') + '</tbody></table>';
  });

  /* ---------- Product page ---------- */
  var root = $('[data-store="product"]');
  if (root) {
    var id = new URLSearchParams(location.search).get('id');
    var p = BOOKS.filter(function (b) { return b.id === id; })[0];
    if (!p && !id && BOOKS.length) p = BOOKS[0];
    if (!p) {
      root.innerHTML = '<section class="page-hero"><div class="container narrow"><span class="eyebrow">Not found</span><h1>We couldn’t find that book.</h1><p class="lead">The link may be old or mistyped.</p><p style="margin-top:24px"><a class="btn btn-primary" href="books.html">Browse all books' + ic('arrow') + '</a></p></div></section>';
      document.title = 'Book not found | LastPage';
      return;
    }
    renderProduct(root, p);
  }

  function setMeta(sel, val) { var m = $(sel); if (m) m.setAttribute('content', val); }

  function renderProduct(root, p) {
    var title = p.title + (soon(p) ? ' — Coming soon' : ' — ' + inr(p.price) + ' ' + (p.format || 'PDF')) + ' | LastPage';
    var desc = p.description || p.subtitle || '';
    document.title = title;
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title); setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[property="og:description"]', desc); setMeta('meta[name="twitter:description"]', desc);
    if (p.cover) { setMeta('meta[property="og:image"]', p.cover); setMeta('meta[name="twitter:image"]', p.cover); }

    var h = '';
    /* hero + buy box */
    h += '<section class="product"><div class="container product-grid">' +
      '<div class="reveal">' + book3d(p) + '</div><div>' +
      '<nav class="crumbs reveal" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="books.html">Books</a>' +
      (p.niche ? ' / <a href="books.html?topic=' + encodeURIComponent(p.niche) + '">' + esc(p.niche) + '</a>' : '') + '</nav>' +
      '<h1 class="reveal">' + esc(p.title) + '</h1>' +
      '<p class="lead reveal" style="--d:.05s">' + esc(desc) + '</p>' +
      '<p class="byline reveal" style="--d:.08s">' +
      (p.author ? '<span>By <strong>' + esc(p.author) + '</strong></span>' : '') +
      (p.publisher ? '<span>Published by <strong>' + esc(p.publisher) + '</strong></span>' : '') +
      '<span>Sold by <strong>LastPage</strong></span></p>' +
      '<div class="reveal" style="--d:.1s">' + factsHTML(p) + '</div>' +
      '<div class="buy-box reveal" id="buy" style="--d:.12s">';
    if (soon(p)) {
      h += '<div class="price-row"><span class="price">Coming soon</span></div>' +
        '<div class="pay-soon" role="status"><p><strong>This book isn’t out yet.</strong> Follow us on Instagram to know the day it launches.</p>' +
        '<a class="btn btn-dark btn-sm" data-href="instagram" href="https://www.instagram.com/" target="_blank" rel="noopener">' + ic('insta') + ' Follow <span data-cfg="instagram">on Instagram</span></a></div>';
    } else {
      h += '<div class="price-row"><span class="price">' + inr(p.price) + '</span><span class="price-note">INR · one-time payment</span></div>' +
        '<p class="muted small" style="margin:0">No subscription. No hidden charges. The price you see is the price you pay.</p>' +
        '<div class="rzp-slot" id="rzp-slot"></div>';
    }
    h += '<ul class="checks">' +
      '<li>' + ic('mail') + ' ' + esc(p.format || 'PDF') + ' emailed to you within 24 hours of payment</li>' +
      '<li>' + ic('shield') + ' Secure payment by Razorpay — UPI, cards, net banking, wallets</li>' +
      '<li>' + ic('book') + ' Personal licence: read on all your devices, print for yourself</li></ul>' +
      '<p class="fine">By buying you agree to our <a href="terms.html">Terms</a> and <a href="refund.html">Refund Policy</a>.</p>' +
      '</div></div></div></section>';

    /* what's inside */
    if (Array.isArray(p.includes) && p.includes.length) {
      h += '<section class="section" id="includes"><div class="container inside">' +
        '<div class="inside-copy reveal"><span class="eyebrow">What’s inside</span><h2>' + esc(p.includesTitle || 'What you’ll find inside.') + '</h2>' +
        (p.includesIntro ? '<p class="lead">' + esc(p.includesIntro) + '</p>' : '') + '</div>' +
        '<ol class="steps">' + p.includes.map(function (x, i) {
          return '<li class="reveal" style="--d:' + (i * 0.04).toFixed(2) + 's"><div><h3>' + esc(x[0]) + '</h3>' + (x[1] ? '<p>' + esc(x[1]) + '</p>' : '') + '</div></li>';
        }).join('') + '</ol></div></section>';
    }

    /* look inside */
    if (Array.isArray(p.samplePages) && p.samplePages.length) {
      h += '<section class="section bg-soft" id="look-inside"><div class="container">' +
        '<div class="section-head center reveal"><span class="eyebrow">Look inside</span><h2>See the pages before you buy.</h2></div>' +
        '<div class="samples' + (p.samplePages.length > 1 ? ' two' : '') + '">' + p.samplePages.map(function (src, i) {
          return '<figure class="sample reveal"><img src="' + esc(src) + '" alt="Sample page ' + (i + 1) + ' of ' + esc(p.title) + '" loading="lazy" onerror="this.closest(\'figure\').remove()"></figure>';
        }).join('') + '</div>' +
        (p.sampleCaption ? '<p class="caption">' + esc(p.sampleCaption) + '</p>' : '') +
        '</div></section>';
    }

    /* who it's for */
    if (Array.isArray(p.audience) && p.audience.length) {
      h += '<section class="section" id="who"><div class="container">' +
        '<div class="section-head center reveal"><span class="eyebrow">Who it’s for</span><h2>Written for people like you.</h2></div>' +
        '<div class="grid grid-' + Math.min(4, Math.max(2, p.audience.length)) + '">' + p.audience.map(function (x, i) {
          return '<div class="card reveal" style="--d:' + (i * 0.05).toFixed(2) + 's"><span class="icon-badge">' + ic('user') + '</span><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1] || '') + '</p></div>';
        }).join('') + '</div></div></section>';
    }

    /* FAQ: book-specific questions first, then the ones every book shares */
    var common = [
      ['How is the book delivered?', 'By email, to the address you enter at Razorpay checkout, within 24 hours of a successful payment. Check your spam folder if you don’t see it. See <a href="shipping.html">Shipping &amp; Delivery</a>.'],
      ['Can I read it on my phone?', 'Yes. It’s a standard PDF, so it works on phones, tablets, laptops and any e-reader that opens PDF files.'],
      ['Will I get a receipt?', 'Razorpay emails you a payment receipt as soon as the payment succeeds. If you need anything else for your records, <a href="contact.html">contact us</a>.'],
      ['What is your refund policy?', 'Because it’s a digital file, we refund if the PDF isn’t delivered, the file is corrupted and we can’t replace it, or you were charged twice. Requests within 7 days; refunds within 5–7 working days. Details in the <a href="refund.html">Cancellation &amp; Refund Policy</a>.'],
      ['Can I share it?', 'It comes with a personal licence: read it on all your own devices and print it for yourself, but please don’t share, upload or resell it. See the <a href="terms.html">Terms</a>.']
    ];
    var own = (Array.isArray(p.faq) ? p.faq : []).map(function (x) { return [esc(x[0]), esc(x[1])]; });
    h += '<section class="section bg-soft" id="faq"><div class="container">' +
      '<div class="section-head center reveal"><span class="eyebrow">FAQ</span><h2>Before you buy.</h2></div><div class="faq">' +
      own.concat(common).map(function (x) {
        return '<details class="reveal"><summary>' + x[0] + '</summary><div class="answer"><p>' + x[1] + '</p></div></details>';
      }).join('') + '</div></div></section>';

    /* more books */
    var others = BOOKS.filter(function (b) { return b.id !== p.id; });
    others.sort(function (a, b) { return (b.niche === p.niche) - (a.niche === p.niche); });
    if (others.length) {
      h += '<section class="section" id="more"><div class="container">' +
        '<div class="section-head reveal"><span class="eyebrow">Keep reading</span><h2>More from LastPage.</h2></div>' +
        '<div class="book-grid">' + others.slice(0, 4).map(card).join('') + '</div></div></section>';
    }

    /* sticky buy bar (mobile) */
    var bid = String(p.razorpayButtonId || '').trim();
    if (!soon(p)) {
      h += '<div class="buy-bar" id="buy-bar"><div class="t"><b>' + inr(p.price) + '</b>' + esc(p.shortTitle || p.title) + '</div>' +
        (bid ? '<div class="bar-rzp" id="bar-rzp"></div>' : '<a class="btn btn-primary btn-sm" href="#buy">Buy ' + inr(p.price) + '</a>') + '</div>';
    }
    root.innerHTML = h;

    /* Razorpay Payment Button for THIS book — in the price box and the mobile buy bar */
    function mountRazorpay(el) {
      var form = document.createElement('form');
      var s = document.createElement('script');
      s.src = 'https://checkout.razorpay.com/v1/payment-button.js';
      s.async = true;
      s.setAttribute('data-payment_button_id', bid);
      form.appendChild(s);
      el.appendChild(form);
    }
    var slot = $('#rzp-slot');
    if (slot) {
      if (!bid) {
        slot.innerHTML = '<div class="pay-soon" role="status"><p><strong>Payments opening soon.</strong> Follow us on Instagram to know the moment this book goes on sale.</p>' +
          '<a class="btn btn-dark btn-sm" data-href="instagram" href="https://www.instagram.com/" target="_blank" rel="noopener">' + ic('insta') + ' Follow <span data-cfg="instagram">on Instagram</span></a></div>';
      } else {
        mountRazorpay(slot);
        var barSlot = $('#bar-rzp');
        if (barSlot && window.matchMedia('(max-width: 860px)').matches) mountRazorpay(barSlot);
      }
    }

    /* hide the sticky bar while the price box is on screen */
    var bar = $('#buy-bar'), box = $('#buy');
    if (bar && box) {
      document.body.classList.add('has-buybar');
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { bar.classList.toggle('hide', en[0].isIntersecting); }, { threshold: 0.15 }).observe(box);
      }
    }
  }
})();
