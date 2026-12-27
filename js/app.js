/* Birdy-fam: language, cart, strips tray, menu, order and the egg. The menu lives in data.js and /admin. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var H = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, D = window.BIRDY;
  var ar = function () { return H.lang === 'ar'; }, tr = function (e, a) { return ar() ? a : e; }, tx = function (o) { return (o && (ar() ? o.ar || o.en : o.en)) || ''; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var track = function (n, p) { if (window.va) window.va('event', { name: n, data: p }); };
  var has = function (n) { return n != null && n !== '' && !isNaN(n); };
  var usd = function (n) { n = Math.round(n * 100) / 100; return '\u2066$' + (n % 1 ? n.toFixed(2) : n) + '\u2069'; };
  var pr = function (n) { return has(n) ? usd(n) : tr('Ask us', 'اسألنا'); };
  if (window.LIVE) window.LIVE.money = usd;
  var item = function (id) { return D.menu.find(function (m) { return m.id === id; }); };
  var byCat = function (c) { return D.menu.filter(function (m) { return m.cat === c && !m.hidden; }); };
  var low = function (m) { return m.opts && m.opts.length ? Math.min.apply(0, m.opts.map(function (o) { return +o.price; })) : m.price; };
  var from = function (m) { return (m.opts && m.opts.length ? tr('from ', 'من ') : '') + pr(low(m)); };
  var pic = function (m, a) { return m.img ? '<img src="' + esc(m.img) + '" alt="' + (a ? esc(tx(m.name)) : '') + '" loading="lazy" width="720" height="720">' : ''; };
  var TRAY = ['img/m/strips2.webp', 'img/tray3.webp', 'img/m/strips5.webp'];

  /* cart: "id|o:1|p:0,2" = quantity */
  var cart = get('bf-cart', {});
  function key(id, o) { return [id, has(o.o) ? 'o:' + o.o : '', o.p && o.p.length ? 'p:' + o.p.slice().sort().join(',') : ''].filter(Boolean).join('|'); }
  function parse(k) {
    var a = k.split('|'), m = item(a[0]); if (!m || m.soldout || m.hidden) return null;
    var g = {}; a.slice(1).forEach(function (x) { g[x[0]] = x.slice(2).split(','); });
    var price = m.price, ex = [], img = m.img;
    if (m.opts && m.opts.length) { var i = g.o ? +g.o[0] : 0, o = m.opts[i]; if (!o) return null; price = o.price; ex.push(tx(o)); if (m.id === 'strips' && TRAY[i]) img = TRAY[i]; }
    if (g.p && m.pick) g.p.forEach(function (i) { if (m.pick.of[i]) ex.push(tx(m.pick.of[i])); });
    return { k: k, m: m, x: ex, q: cart[k], img: img, price: has(price) ? +price : null };
  }
  var lines = function () { return Object.keys(cart).map(parse).filter(Boolean); };
  var sum = function () { var t = 0, n = 0; lines().forEach(function (l) { n += l.q; t += (l.price || 0) * l.q; }); return { t: t, n: n }; };
  var count = function (id) { return lines().reduce(function (n, l) { return n + (l.m.id === id ? l.q : 0); }, 0); };
  var set = function (k, q) { if (q > 0) cart[k] = Math.min(q, 50); else delete cart[k]; put('bf-cart', cart); counts(); scene(); };

  var ic = function (d, w) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  var PLUS = ic('M12 4v16M4 12h16'), MINUS = ic('M4 12h16'), CLOSE = ic('M5 5l14 14M19 5L5 19'), WAI = ic('M4 20l1.300-4A8 8 0 1 1 8.300 18.800zM9 8.500c0 3.500 3 6.500 6.500 6.500l.7-1.800-2.200-1-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1-2.200z', 1.9), PINI = ic('M12 21.500s7-6.300 7-11.700a7 7 0 1 0-14 0c0 5.400 7 11.700 7 11.700zM14.500 9.800a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z', 2);
  var stepper = function (at, n, min) { return '<div class="qb" ' + at + '><button type="button" data-d="-1"' + (n <= (min || 0) ? ' disabled' : '') + ' aria-label="' + tr('One less', 'نقّص واحد') + '">' + MINUS + '</button><b>' + n + '</b><button type="button" data-d="1" aria-label="' + tr('One more', 'زيد واحد') + '">' + PLUS + '</button></div>'; };
  var addBtn = function (m) { var n = count(m.id); return m.soldout ? '<span class="sold">' + tr('Sold out', 'خلص') + '</span>' : '<button type="button" class="add' + (n ? ' in' : '') + '" data-add="' + esc(m.id) + '" aria-label="' + esc(tr('Add ', 'زيد ') + tx(m.name)) + '">' + (n ? '<b>' + n + '</b>' : PLUS) + '</button>'; };
  var imb = function (m) { return '<button type="button" class="im" data-add="' + esc(m.id) + '" tabindex="-1" aria-hidden="true">' + pic(m) + '</button>'; };
  var tag = function (m, c, i) { return '<article class="' + c + (m.soldout ? ' so' : '') + '" data-id="' + esc(m.id) + '"' + (i == null ? '' : ' style="--i:' + i % 3 + '"') + '>'; };
  var dsc = function (m) { var d = tx(m.desc); return d ? '<p>' + esc(d) + '</p>' : ''; };
  var card = function (m, i, w) { return tag(m, 'cd rv' + (w === true ? ' wd' : ''), i) + '<div class="ph">' + imb(m) + addBtn(m) + '</div><h3>' + esc(tx(m.name)) + '</h3>' + dsc(m) + '<span class="pr">' + from(m) + '</span></article>'; };
  var burger = function (m) { return tag(m, 'pb') + '<div class="tx"><h3>' + esc(tx(m.name)) + '</h3>' + dsc(m) + '</div>' + imb(m) + '<div class="ft"><span class="pr">' + from(m) + '</span>' + addBtn(m) + '</div></article>'; };
  var jar = function (m) { return tag(m, 'jar') + '<div class="ph">' + imb(m) + addBtn(m) + '</div><div class="tx"><h3>' + esc(tx(m.name)) + '</h3><span class="pr">' + from(m) + '</span></div></article>'; };
  var row = function (m) { return tag(m, 'rw') + '<div><h3>' + esc(tx(m.name)) + '</h3>' + dsc(m) + '</div><span class="pr">' + from(m) + '</span>' + addBtn(m) + '</article>'; };

  /* adding */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]'); if (!a) return; var m = item(a.dataset.add); if (!m || m.soldout) return;
    if (m.pick || (m.opts && m.opts.length)) return open(m, a);
    put1(key(m.id, {}), m, 1, a);
  });
  function put1(k, m, q, a) {
    set(k, (cart[k] || 0) + q); $('#say').textContent = tx(m.name) + tr(' added', ' انزاد'); track('add_to_cart', { item: m.name.en }); fly(m, a);
    $$('article[data-id="' + m.id + '"]').forEach(function (c) { var o = $('.add', c); if (o) o.outerHTML = addBtn(m); c.classList.add('hit'); setTimeout(function () { c.classList.remove('hit'); }, 550); });
    done(a); if ($('#oform')) order();
  }
  function done(a) { var b = a && a.isConnected && (a.classList.contains('btn') || a.classList.contains('lnk')) && $('span', a); if (b && !a.classList.contains('ok')) { var t = b.textContent; a.classList.add('ok'); b.textContent = tr('Added', 'انزاد'); setTimeout(function () { a.classList.remove('ok'); b.textContent = t; }, 1500); } }
  function bump() { var c = $('#cart'); c.classList.remove('bump'); c.offsetWidth; c.classList.add('bump'); }
  function fly(m, a) {
    var c = $('#cart'); if (!c || RM) return; if (!m.img || !a || !a.isConnected) return bump();
    var o = (a.closest('article') && $('.im', a.closest('article')) || a).getBoundingClientRect(), z = c.getBoundingClientRect(), f = document.createElement('img'), s = 104; f.src = m.img; f.className = 'fly'; f.alt = '';
    f.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (o.left + o.width / 2 - s / 2) + 'px;top:' + (o.top + o.height / 2 - s / 2) + 'px'; document.body.appendChild(f);
    var x = z.left + z.width / 2 - (o.left + o.width / 2), y = z.top + z.height / 2 - (o.top + o.height / 2);
    f.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .16 }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(.16) rotate(160deg)', opacity: .8 }], { duration: 640, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = function () { f.remove(); bump(); };
  }

  /* the sheet: options, choices, quantity, and the branch chooser for WhatsApp */
  var sh = $('#sheet'), B = null;
  var show = function () { sh.classList.remove('bye'); sh.showModal(); document.body.style.overflow = 'hidden'; var c = $('.sc', sh); if (c) c.scrollTop = 0; };
  function open(m, a) {
    B = { m: m, o: m.opts && m.opts.length ? Math.min(1, m.opts.length - 1) : null, p: [], q: 1, a: a }; var P = m.pick;
    sh.innerHTML = '<button type="button" class="x" aria-label="' + tr('Close', 'سكّر') + '">' + CLOSE + '</button><div class="sc">' + (m.img ? '<div class="shi">' + pic(m, 1) + '</div>' : '') + '<h2 id="shn">' + esc(tx(m.name)) + '</h2>' + dsc(m) +
      (B.o !== null ? '<div class="pk" role="radiogroup" style="margin-top:18px">' + m.opts.map(function (o, i) { return '<button type="button" role="radio" data-o="' + i + '" class="' + (i === B.o ? 'on' : '') + '" aria-checked="' + (i === B.o) + '"><span>' + esc(tx(o)) + '</span><span class="pr">' + pr(o.price) + '</span></button>'; }).join('') + '</div>' : '') +
      (P ? '<h4>' + esc(tx(P.q)) + '</h4><div class="pk">' + P.of.map(function (o, i) { return '<button type="button" data-p="' + i + '"><span>' + esc(tx(o)) + '</span><b></b></button>'; }).join('') + '</div>' : '') +
      '</div><div class="sb">' + stepper('data-n', 1, 1) + '<button type="button" class="btn" id="sha"><span></span><b class="pr"></b></button></div>';
    show(); total();
  }
  function branch() {
    B = null; sh.innerHTML = '<button type="button" class="x" aria-label="' + tr('Close', 'سكّر') + '">' + CLOSE + '</button><div class="sc" style="padding-bottom:26px"><h2 id="shn">' + tr('Which branch?', 'أي فرع؟') + '</h2><div class="pk" style="margin-top:16px">' + brs().map(function (b) { return '<a href="' + waLink(b, tr('Hi Birdy-fam! ', 'مرحبا Birdy-fam! ')) + '" target="_blank" rel="noopener"><span>' + esc(tx(b.name)) + '</span>' + WAI + '</a>'; }).join('') + '</div></div>'; show();
  }
  function total() {
    var m = B.m, P = m.pick, left = P ? P.n - B.p.length : 0, l = parse(key(m.id, B));
    if (P) $$('[data-p]', sh).forEach(function (b, i) { var n = B.p.filter(function (x) { return x === i; }).length; b.classList.toggle('on', n > 0); $('b', b).textContent = n || ''; });
    $('#sha').disabled = left > 0; $('#sha span').textContent = left > 0 ? tr('Pick ' + left + ' more', left > 1 ? 'نقّي ' + left + ' كمان' : 'نقّي واحد كمان') : tr('Add', 'زيد'); $('#sha b').innerHTML = !left && l && has(l.price) ? usd(l.price * B.q) : '';
  }
  function close() { if (!sh.open || sh.classList.contains('bye')) return; sh.classList.add('bye'); setTimeout(function () { sh.close(); sh.classList.remove('bye'); document.body.style.overflow = ''; }, RM ? 0 : 250); }
  if (sh) {
    sh.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    sh.addEventListener('click', function (e) {
      if (e.target === sh || e.target.closest('.x') || e.target.closest('a')) return close(); if (!B) return;
      var o = e.target.closest('[data-o]'), p = e.target.closest('[data-p]'), d = e.target.closest('[data-d]');
      if (o) { B.o = +o.dataset.o; $$('[data-o]', sh).forEach(function (b) { b.setAttribute('aria-checked', b === o); b.classList.toggle('on', b === o); }); return total(); }
      if (p) { var i = +p.dataset.p, N = B.m.pick.n; if (N === 1) B.p = [i]; else if (B.p.length < N) B.p.push(i); else if (B.p.indexOf(i) > -1) B.p = B.p.filter(function (x) { return x !== i; }); else B.p = B.p.slice(1).concat(i); return total(); }
      if (d) { B.q = Math.max(1, Math.min(20, B.q + +d.dataset.d)); var q = d.closest('.qb'); $('b', q).textContent = B.q; q.firstElementChild.disabled = B.q < 2; return total(); }
      if (e.target.closest('#sha')) { var a = B.a, m = B.m, k = key(m.id, B), n = B.q; close(); setTimeout(function () { put1(k, m, n, a.isConnected ? a : $('article[data-id="' + m.id + '"] .add')); }, RM ? 0 : 270); }
    });
  }

  /* strips: how many, which extra dips, one button */
  var nS = 1, dip = [];
  function strips() {
    var m = item('strips'), J = byCat('sauces').filter(function (s) { return s.id !== 'slaw' && !s.soldout && s.img; });
    $$('[data-strips]').forEach(function (el) {
      var ok = m && !m.hidden && m.opts && m.opts.length; (el.closest('section') || el).hidden = !ok; if (!ok) return;
      nS = Math.min(nS, m.opts.length - 1); dip = dip.filter(function (i) { return J.some(function (j) { return j.id === i; }); });
      el.innerHTML = '<div class="tray"><div class="tph">' + m.opts.map(function (o, i) { return '<img src="' + (TRAY[i] || esc(m.img)) + '" alt="' + esc(tx(o)) + '" loading="lazy" width="900" height="900">'; }).join('') + '</div><div class="tui"><h2>' + tr('How many strips?', 'كم ستربس؟') + '</h2>' + dsc(m) +
        '<div class="num" role="radiogroup">' + m.opts.map(function (o, i) { var n = (tx(o).match(/\d+/) || [])[0]; return '<button type="button" role="radio" data-num="' + i + '"><b>' + esc(n || tx(o)) + '</b>' + pr(o.price) + '</button>'; }).join('') + '</div>' +
        (J.length ? '<div class="dph"><h3>' + tr('Extra dips', 'صوصات زيادة') + '</h3><span>' + tr('from ', 'من ') + usd(Math.min.apply(0, J.map(function (j) { return +j.price; }))) + '</span></div><div class="dips">' + J.map(function (j) { return '<button type="button" class="dip" role="checkbox" data-dip="' + esc(j.id) + '" aria-checked="false"><span><img src="' + esc(j.img) + '" alt="" loading="lazy"></span>' + esc(tx(j.name)) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="tt"><b class="pr" aria-live="polite"></b>' + (m.soldout ? '<span class="sold">' + tr('Sold out', 'خلص') + '</span>' : '<button type="button" class="btn" data-tray><span>' + tr('Add to order', 'زيد عالطلب') + '</span></button>') + '</div></div></div>';
      tray(el);
    });
  }
  function tray(el) {
    var m = item('strips'), t = +m.opts[nS].price; dip.forEach(function (i) { t += +item(i).price; });
    $$('.tph img', el).forEach(function (e, i) { e.classList.toggle('on', i === nS); }); $$('[data-num]', el).forEach(function (b, i) { b.setAttribute('aria-checked', i === nS); }); $$('[data-dip]', el).forEach(function (b) { b.setAttribute('aria-checked', dip.indexOf(b.dataset.dip) > -1); }); $('.tt .pr', el).innerHTML = usd(t);
  }
  document.addEventListener('click', function (e) {
    var n = e.target.closest('[data-num]'), d = e.target.closest('[data-dip]'), a = e.target.closest('[data-tray]'); if (!n && !d && !a) return; var el = e.target.closest('[data-strips]');
    if (n) nS = +n.dataset.num; if (d) { var i = dip.indexOf(d.dataset.dip); if (i > -1) dip.splice(i, 1); else dip.push(d.dataset.dip); }
    if (a) { var x = dip.slice(); dip = []; put1(key('strips', { o: nS }), Object.assign({}, item('strips'), { img: TRAY[nS] || item('strips').img }), 1, a); x.forEach(function (id) { set(id, (cart[id] || 0) + 1); $$('article[data-id="' + id + '"] .add').forEach(function (b) { b.outerHTML = addBtn(item(id)); }); }); }
    tray(el);
  });

  function counts() {
    var s = sum(), c = $('#cn'), bar = $('#bar'); if (!c) return; c.textContent = s.n; c.classList.toggle('on', s.n > 0);
    bar.href = s.n ? 'order.html' : 'menu.html'; bar.classList.toggle('nil', !s.n); bar.innerHTML = s.n ? '<span>' + tr('View order', 'شوف طلبك') + ' (' + s.n + ')</span><b class="pr">' + usd(s.t) + '</b>' : '<span>' + tr('Start your order', 'ابدأ طلبك') + '</span>';
  }

  /* branches and opening hours in Beirut. After midnight it is still yesterday's shift */
  var brs = function () { return D.info.branches || []; };
  var num = function (b) { var w = String(b.phone || '').replace(/\D/g, '').replace(/^00/, ''); return /^961/.test(w) ? w : '961' + w.replace(/^0/, ''); };
  var waLink = function (b, t) { return 'https://wa.me/' + num(b) + '?text=' + encodeURIComponent(t); };
  var hr = function (h) { h = h % 24; if (!h) return tr('midnight', 'نص الليل'); if (h === 12) return tr('noon', '12 الظهر'); return (Math.floor(h) % 12 || 12) + (h % 1 ? ':30' : '') + (ar() ? (h < 5 ? ' بعد نص الليل' : h < 12 ? ' الصبح' : h < 18 ? ' العصر' : ' المسا') : h < 12 ? ' AM' : ' PM'); };
  function clock() { var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Beirut', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(window.BF_NOW ? new Date(window.BF_NOW) : new Date()).forEach(function (x) { p[x.type] = x.value; }); return +p.hour % 24 + +p.minute / 60; }
  var isOpen = function (b) { var t = clock(), o = +b.open, c = +b.close; return !(D.info.closed && D.info.closed.on) && (c > o ? t >= o && t < c : t >= o || t < c); };
  var stat = function (b) { return isOpen(b) ? tr('Open now, until ' + hr(+b.close), ('فاتحين هلّق لـ ' + hr(+b.close)).replace('لـ نص', 'لنص')) : D.info.closed && D.info.closed.on ? tr('Closed today', 'مسكّرين اليوم') : tr('Closed now, opens at ', 'مسكّر هلّق، بيفتح ') + hr(+b.open); };
  function status() {
    var L = brs(); if (!L.length) return; var b = L.filter(isOpen)[0] || L[0], op = isOpen(b);
    $$('[data-st]').forEach(function (s) { var x = s.dataset.st ? L.filter(function (y) { return y.id === s.dataset.st; })[0] : b; if (!x) return; s.classList.toggle('op', isOpen(x)); s.lastElementChild.textContent = stat(x); });
    var c = $('#clo'); if (c) c.textContent = op ? '' : stat(b) + tr('. You can still send your order and they answer when they open.', '. فيك تبعت طلبك وبيردّوا عليك وقت يفتحوا.');
  }
  function shops() {
    var el = $('#brs'); if (!el) return;
    el.innerHTML = brs().map(function (b) { return '<div class="bc"><h3>' + esc(tx(b.name)) + '</h3><p class="st" data-st="' + esc(b.id) + '"><i></i><span></span></p><p>' + tr('Every day, ' + hr(+b.open) + ' to ' + hr(+b.close), 'كل يوم من ' + hr(+b.open) + ' لـ ' + hr(+b.close)).replace('لـ نص', 'لنص') + '</p><div class="ctas"><a class="btn" target="_blank" rel="noopener" data-wal href="' + waLink(b, tr('Hi Birdy-fam ' + tx(b.name) + '! ', 'مرحبا Birdy-fam ' + tx(b.name) + '! ')) + '">' + WAI + '<span dir="ltr">' + esc(b.phone) + '</span></a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(b.map || 'Birdy Fam ' + b.name.en) + '">' + PINI + '<span>' + tr('Map', 'الخريطة') + '</span></a></div></div>'; }).join('');
  }

  /* pages */
  function home() {
    if (!$('#hero')) return;
    $$('.step[data-item]').forEach(function (b) { var m = item(b.dataset.item); if (!m) return; $('.nm', b).textContent = tx(m.name); $('.ds', b).textContent = tx(m.desc); $('.pr', b).innerHTML = from(m); $('[data-add]', b).hidden = !!m.soldout; });
    var g = D.menu.filter(function (m) { return m.best && !m.hidden && m.img; }); if (g.length < 2) g = byCat('sides'); $('#picks').innerHTML = g.slice(0, 6).map(card).join('');
    var b = byCat('burgers').filter(function (m) { return m.img; }).slice(0, 4); $('#pano').innerHTML = b.map(burger).join(''); $('#burgers').hidden = !b.length;
    var k = item('kids'); $('.chico').hidden = !k || k.hidden;
    $$('[data-desc]').forEach(function (e) { e.textContent = tx((item(e.dataset.desc) || {}).desc); }); $$('[data-price]').forEach(function (e) { var m = item(e.dataset.price); e.innerHTML = m ? pr(m.price) : ''; });
  }
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي'); };
  function menu() {
    var L = $('#list'); if (!L) return; var q = norm($('#q').value.trim());
    var hit = function (m, c) { return !q || norm([m.name.en, m.name.ar, m.desc && m.desc.en, m.desc && m.desc.ar, c.en, c.ar].join(' ')).indexOf(q) > -1; };
    var sec = D.cats.map(function (c) { return { c: c, m: byCat(c.id).filter(function (m) { return hit(m, c); }) }; }).filter(function (x) { return x.m.length; });
    $('#none').hidden = !!sec.length; $('#tabs div').innerHTML = sec.map(function (x, i) { return '<a href="#' + esc(x.c.id) + '" class="' + (i ? '' : 'on') + '">' + esc(tx(x.c)) + '</a>'; }).join('');
    L.innerHTML = sec.map(function (x) {
      var c = x.c.id, h = '<div class="wrap"><h2 class="rv">' + esc(tx(x.c)) + '</h2></div>', o = '<section id="' + esc(c) + '" class="s-' + esc(c) + '">';
      if (c === 'strips' && x.m[0].id === 'strips') return o + '<div class="wrap" data-strips></div>' + (x.m.length > 1 ? '<div class="wrap"><div class="grid" style="margin-top:40px">' + x.m.slice(1).map(card).join('') + '</div></div>' : '') + '</section>';
      if (c === 'sauces') return o + h + '<div class="shf">' + x.m.map(jar).join('') + '</div></section>';
      if (x.m.every(function (m) { return !m.img; })) return o + h + '<div class="wrap rows">' + x.m.map(row).join('') + '</div></section>';
      return o + h + '<div class="wrap"><div class="grid' + (x.m.length % 3 ? '' : ' g3') + '">' + x.m.map(function (m, i) { return card(m, i, x.m.length % 2 === 1 && i === 0); }).join('') + '</div></div></section>';
    }).join('');
  }
  var lock = 0;
  function mark(id) { $$('#tabs a').forEach(function (a, i) { var on = id ? a.getAttribute('href') === '#' + id : !i; if (on !== a.classList.contains('on')) { a.classList.toggle('on', on); if (on) { var p = a.parentNode; p.scrollTo({ left: a.offsetLeft - p.offsetLeft - (p.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' }); } } }); }
  function tabs() { if (!$('#tabs') || lock > Date.now()) return; var cur = null, A = $$('#list>section'); A.forEach(function (s) { if (s.getBoundingClientRect().top < 220) cur = s.id; }); if (A.length && scrollY + innerHeight > document.body.scrollHeight - 40) cur = A[A.length - 1].id; mark(cur); }
  function table() {
    var t = $('#tbl'); if (!t) return; var so = function (x) { return x.soldout ? ' <b>' + tr('Sold out', 'خلص') + '</b>' : ''; };
    t.innerHTML = D.cats.map(function (c) {
      var m = byCat(c.id); if (!m.length) return ''; var flat = c.id === 'sauces' || m.every(function (x) { return !x.img; });
      return '<section><h2>' + esc(tx(c)) + '</h2>' + (flat ? '<div class="tl">' + m.map(function (x) { return '<div><h3>' + esc(tx(x.name)) + (tx(x.desc) ? '<p>' + esc(tx(x.desc)) + '</p>' : '') + so(x) + '</h3><span class="pr">' + pr(x.price) + '</span></div>'; }).join('') + '</div>' : '<div class="tg2">' + m.map(function (x, i) { return '<div class="ti' + (x.opts ? ' big' : m.length % 2 && !i ? ' big mo1' : '') + '">' + pic(x) + '<h3>' + esc(tx(x.name)) + '</h3>' + dsc(x) + so(x) + (x.opts ? '<div class="zz">' + x.opts.map(function (o) { return '<span>' + esc(tx(o)) + ' <b class="pr">' + pr(o.price) + '</b></span>'; }).join('') + '</div>' : '<span class="pr">' + pr(x.price) + '</span>') + '</div>'; }).join('') + '</div>') + '</section>';
    }).join('');
  }
  var bSel = get('bf-br', '');
  function order() {
    var F = $('#oform'); if (!F) return; var s = sum(); F.hidden = !s.n; $('#empty').hidden = !!s.n; if (!s.n) return;
    $('#lines').innerHTML = lines().map(function (l) { return '<div class="lnr' + (l.img ? '' : ' np') + '">' + (l.img ? '<div class="pi"><img src="' + esc(l.img) + '" alt="" width="80" height="80"></div>' : '') + '<div><b class="n">' + esc(tx(l.m.name)) + '</b>' + (l.x.length ? '<small>' + esc(l.x.join(tr(', ', '، '))) + '</small>' : '') + '</div><div class="rt"><span class="pr">' + (has(l.price) ? usd(l.price * l.q) : tr('Ask us', 'اسألنا')) + '</span>' + stepper('data-k="' + esc(l.k) + '"', l.q) + '</div></div>'; }).join('');
    var up = ['fries', 'chico', 'soft', 'mozz', 'slaw'].map(item).filter(function (m) { return m && !m.soldout && !m.hidden && !count(m.id); }).slice(0, 3);
    $('#more').innerHTML = up.length ? '<p>' + tr('Add something?', 'بدّك تزيد شي؟') + '</p><div>' + up.map(function (m) { return '<button type="button" data-add="' + esc(m.id) + '">' + esc(tx(m.name)) + ', ' + from(m) + '</button>'; }).join('') + '</div>' : '';
    $('#total').innerHTML = usd(s.t); var del = F.t.value === 'delivery'; $('#af').hidden = $('#dn').hidden = !del;
  }
  function pickers() { var P = $('#bpk'); if (!P) return; P.innerHTML = brs().map(function (b) { return '<label><input type="radio" name="b" value="' + esc(b.id) + '"' + (bSel === b.id ? ' checked' : '') + '><span><b>' + esc(tx(b.name)) + '</b>' + esc(stat(b)) + '</span></label>'; }).join(''); }
  function form() {
    var F = $('#oform'); if (!F) return; var me = get('bf-me', {}); if (me.n) F.n.value = me.n; if (me.a) F.a.value = me.a; if (me.t) F.t.value = me.t;
    $$('[name=t]', F).forEach(function (r) { r.onchange = order; }); $('#bpk').onchange = function (e) { bSel = e.target.value; put('bf-br', bSel); this.classList.remove('bad'); $('#err').textContent = ''; };
    $('#lines').onclick = function (e) { var d = e.target.closest('[data-d]'); if (!d) return; var k = d.closest('.qb').dataset.k, ln = d.closest('.lnr'); set(k, (cart[k] || 0) + +d.dataset.d); if (!cart[k] && !RM) { ln.classList.add('go'); setTimeout(order, 220); } else order(); };
    F.onsubmit = function (e) {
      e.preventDefault(); var del = F.t.value === 'delivery', n = F.n.value.trim(), a = F.a.value.trim(), er = $('#err'), br = brs().filter(function (b) { return b.id === bSel; })[0]; er.textContent = '';
      if (!br) { er.textContent = tr('Pick a branch first.', 'نقّي الفرع أول شي.'); var P = $('#bpk'); P.classList.remove('bad'); P.offsetWidth; P.classList.add('bad'); return P.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); }
      if (!n) { er.textContent = tr('Write your name so they know whose order it is.', 'اكتب اسمك ليعرفوا الطلب لمين.'); return F.n.focus(); }
      if (del && !a) { er.textContent = tr('Write your address so they can deliver.', 'اكتب عنوانك ليوصّلولك.'); return F.a.focus(); }
      put('bf-me', { n: n, a: a, t: F.t.value }); var s = sum(), u = function (v) { return String(v).replace(/[\u2066\u2069]/g, ''); };
      var m = [tr('Hi Birdy-fam ' + tx(br.name) + '! My order:', 'مرحبا Birdy-fam ' + tx(br.name) + '! طلبي:'), ''].concat(lines().map(function (l) { return l.q + ' x ' + tx(l.m.name) + (l.x.length ? ' (' + l.x.join(tr(', ', '، ')) + ')' : '') + ': ' + (has(l.price) ? u(usd(l.price * l.q)) : tr('ask us', 'اسألنا')); }), ['', tr('Total: ', 'المجموع: ') + u(usd(s.t)), del ? tr('Delivery to: ', 'توصيل لـ: ') + a : tr('Pickup', 'استلام'), tr('Name: ', 'الاسم: ') + n], F.o.value.trim() ? [tr('Notes: ', 'ملاحظات: ') + F.o.value.trim()] : []).join('\n');
      track('send_order', { total: s.t, items: s.n, branch: br.id }); var b = $('.send span', F), t = b.textContent; b.textContent = tr('Opening WhatsApp...', 'عم يفتح الواتساب...'); var U = waLink(br, m);
      window.open(U, '_blank') || (location.href = U); setTimeout(function () { b.textContent = t; }, 2500);
    };
  }

  function paint() {
    var k = ar() ? 'ar' : 'en', A = ar() ? 'phAr' : 'phEn', I = D.info;
    $$('[data-en]').forEach(function (e) { e.textContent = e.dataset[k]; }); $$('[data-ph-en]').forEach(function (e) { e.placeholder = e.dataset[A]; }); $('#lang').textContent = ar() ? 'EN' : 'عربي';
    $$('[data-ig]').forEach(function (a) { a.href = 'https://www.instagram.com/' + I.insta + '/'; var s = $('span[dir]', a); if (s) s.textContent = '@' + I.insta; });
    home(); menu(); strips(); shops(); table(); pickers(); order(); counts(); status(); watch();
  }

  /* language and page change: the egg shuts, then opens on the new page */
  var SH = $('#shell');
  function down(then) { if (RM) return then(); SH.className = 'shell'; SH.style.visibility = 'visible'; SH.offsetWidth; SH.className = 'shell dn'; SH.style.visibility = ''; setTimeout(then, 460); }
  function up() { SH.className = 'shell st0'; H.classList.remove('pg'); SH.offsetWidth; setTimeout(function () { SH.className = 'shell up'; }, 110); setTimeout(function () { SH.className = 'shell'; }, 700); }
  $('#lang').onclick = function () { down(function () { var a = !ar(); H.lang = a ? 'ar' : 'en'; H.dir = a ? 'rtl' : 'ltr'; try { localStorage.setItem('bf-lang', H.lang); } catch (e) {} paint(); scene(); if (!RM) up(); }); };
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-wa]')) { track('whatsapp_click'); return branch(); } if (e.target.closest('[data-wal]')) track('whatsapp_click');
    var a = e.target.closest('a[href]'); if (!a || a.target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return; var u = new URL(a.href, location.href); if (u.origin !== location.origin || !/^https?:/.test(u.protocol)) return; toggle(false);
    var P = function (p) { return p.replace(/(index)?(\.html)?$/, ''); }; if (P(u.pathname) === P(location.pathname)) { if (u.hash && a.closest('#tabs')) { lock = Date.now() + 1100; mark(u.hash.slice(1)); } return; }
    if (RM) return; e.preventDefault(); try { sessionStorage.setItem('bf-pg', '1'); } catch (x) {} down(function () { location.href = a.href; });
  });
  addEventListener('pageshow', function (e) { try { sessionStorage.removeItem('bf-pg'); } catch (x) {} if (e.persisted) { SH.className = 'shell'; H.classList.remove('pg'); cart = get('bf-cart', {}); paint(); } });
  var arrived = H.classList.contains('pg'); if (arrived) up();

  var mob = $('#mob'), brg = $('#brg');
  function toggle(on) { if (!mob || H.classList.contains('mo') === on) return; if (on) { mob.hidden = false; mob.offsetWidth; } H.classList.toggle('mo', on); brg.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; if (!on) setTimeout(function () { if (!H.classList.contains('mo')) mob.hidden = true; }, 520); }
  if (brg) brg.onclick = function () { toggle(!H.classList.contains('mo')); }; addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });

  /* the egg: opens on the strips, shuts and opens on the next dish as you scroll, and stays shut for the Mystery Egg */
  var hero = $('#hero'), stage = $('#stage'), egg = $('#egg'), bar = $('#bar'), N = -1, cur = 0, want = 0, raf = 0, intro = RM ? 1 : 0, T0 = 0, dish = $$('.e-d'), top = $('.e-t');
  var cl = function (v) { return Math.max(0, Math.min(1, v)); }, ez = function (t) { return t * t * (3 - 2 * t); };
  function pose(x) {
    var i = Math.min(2, Math.floor(x)), f = cl((x - i - .2) / .6), o, w = 0, n = f < .5 ? i : i + 1;
    if (i === 2) { o = 1 - ez(cl(f / .62)); w = f > .62 && f < 1 ? Math.sin((f - .62) * 60) * (1 - f) * 16 : 0; } else { o = f < .42 ? 1 - ez(f / .42) : f > .58 ? ez((f - .58) / .42) : 0; w = f > .36 && f < .64 ? Math.sin((f - .36) * 45) * 5 : 0; }
    if (intro < 1) { o *= intro < .42 ? 0 : ez((intro - .42) / .58); w = intro < .42 ? Math.sin(intro * 60) * 6 : 0; }
    egg.style.transform = 'rotate(' + w.toFixed(2) + 'deg)';
    top.style.transform = 'translate3d(' + (o * 34).toFixed(2) + '%,' + (-o * 34).toFixed(2) + '%,0) rotate(' + (o * 33).toFixed(2) + 'deg)'; top.style.zIndex = o > .4 ? 0 : 3; $('.e-b').style.zIndex = 4; $('.e-in').style.zIndex = 1;
    dish.forEach(function (d, k) { var on = k === n && o > .02; d.classList.toggle('on', on); if (on) { d.style.zIndex = 2; d.style.transform = 'translate3d(0,' + ((1 - o) * 26).toFixed(2) + '%,0) scale(' + (.3 + .7 * o).toFixed(3) + ')'; } });
    if (n !== N) stage.dataset.n = N = n;
  }
  function run(t) { if (intro < 1) { T0 = T0 || t; intro = cl((t - T0) / 1150); } cur += (want - cur) * .2; if (Math.abs(want - cur) < .001) cur = want; pose(cur); raf = cur === want && intro === 1 ? 0 : requestAnimationFrame(run); }
  function scene() {
    var vh = innerHeight, y = scrollY, n = Object.keys(cart).length; tabs(); $('#hd').classList.toggle('scr', y > 8); var past = hero ? y > hero.offsetHeight - vh * .8 : true;
    if (bar) { bar.classList.toggle('on', $('#oform') ? false : past || (n > 0 && y > 40)); $('.wa').classList.toggle('on', past && !$('#oform')); }
    if (!hero) return; if (RM) { if (N < 0) pose(0); return; }
    want = cl(y / (hero.offsetHeight - vh)) * 3; if (!raf) raf = requestAnimationFrame(run);
  }
  var tk = 0; function on() { if (!tk) { tk = 1; requestAnimationFrame(function () { tk = 0; scene(); }); } }
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);

  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: .1, rootMargin: '0px 0px -4% 0px' });
  function watch() { $$('.rv:not(.on),.im:not(.on)').forEach(function (e) { io.observe(e); }); }
  if ($('#q')) $('#q').oninput = function () { menu(); strips(); $$('#list .rv,#list .im').forEach(function (e) { e.classList.add('on'); }); };
  addEventListener('lv:data', function () { D = window.BIRDY; paint(); scene(); });
  form(); paint(); scene(); setInterval(function () { status(); }, 60000);
  if (location.hash && $('#list')) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); }
})();
