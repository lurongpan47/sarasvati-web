/* Atlas app: filters, list, place sheet, and a pan/zoom map drawn from geo.json.
   Needs window.ATLAS (data.js). Uses d3 only for zoom and data joins; without d3 the list still works. */
(function () {
  'use strict';
  var A = window.ATLAS;
  if (!A) return;

  var LANGS = ['bo', 'zh', 'en'];
  var LTAG = { bo: 'bo', zh: 'zh-Hans', en: 'en' };
  var LNAME = { bo: 'བོད།', zh: '中文', en: 'EN' };
  var T = {
    title: { bo: 'བོད་བརྒྱུད་ནང་བསྟན་གྱི་དབུ་ཁྲིད་ས་ཁྲ།', zh: '藏传佛教各派领袖地图', en: 'Tibetan Buddhist leaders, mapped' },
    asof: { bo: '༢༠༢༧ ལོའི་ཟླ་ ༡ ཚེས་ ༢ བར།', zh: '截至 2027-01-02', en: 'As of 2 January 2027' },
    map: { bo: 'ས་ཁྲ།', zh: '地图', en: 'Map' },
    list: { bo: 'མིང་ཐོ།', zh: '名录', en: 'List' },
    all: { bo: 'ཚང་མ།', zh: '全部', en: 'All' },
    inside: { bo: 'རྒྱལ་ནང་།', zh: '境内', en: 'In China' },
    outside: { bo: 'རྒྱལ་ཕྱི།', zh: '境外', en: 'Abroad' },
    links: { bo: 'གདན་སའི་ཐིག', zh: '法座连线', en: 'Seat links' },
    resident: { bo: 'འདིར་བཞུགས་པ།', zh: '驻锡于此', en: 'Based here' },
    seatHere: { bo: 'གདན་ས་འདིར་ཡོད་ཅིང་གཞན་དུ་བཞུགས་པ།', zh: '法座在此，本人驻锡他处', en: 'Seat here, based elsewhere' },
    base: { bo: 'བཞུགས་གནས།', zh: '驻锡地', en: 'Base' },
    seat: { bo: 'མ་དགོན་དང་གདན་ས།', zh: '祖寺与法座', en: 'Mother seat' },
    born: { bo: 'འཁྲུངས་ལོ།', zh: '生年', en: 'Born' },
    sources: { bo: 'ཁུངས།', zh: '来源', en: 'Sources' },
    v1: { bo: '༢༠༢༥–༢༦ ལོའི་ཡིག་ཆར་གཞིགས་ནས་ར་སྤྲོད་བྱས།', zh: '已据2025–26年公开资料核对', en: 'Checked against sources dated 2025–26' },
    v0: { bo: 'སྤྱིར་བཏང་གི་དཔྱད་གཞི་ལྟར་ཡིན། བསྐྱར་ཞིབ་མ་བྱས།', zh: '依据通行资料，未逐条复核', en: 'From standard references; not re-checked' },
    search: { bo: 'མིང་དང་དགོན་པ་འཚོལ།', zh: '搜索人名、称号、寺院', en: 'Search names, titles, monasteries' },
    filter: { bo: 'འཚོལ་བཤེར།', zh: '搜索', en: 'Search' },
    close: { bo: 'སྒོ་རྒྱག', zh: '关闭', en: 'Close' },
    back: { bo: 'མིང་ཐོར་ལོག', zh: '返回名录', en: 'Back to list' },
    about: { bo: 'འགྲེལ་བཤད།', zh: '说明', en: 'About this map' },
    seatOnly: { bo: 'མ་དགོན།', zh: '祖寺／法座', en: 'Mother seat' },
    lgIn: { bo: 'རྒྱལ་ནང་གི་བཞུགས་གནས།', zh: '境内驻锡地', en: 'Base in China' },
    lgOut: { bo: 'རྒྱལ་ཕྱིའི་བཞུགས་གནས།', zh: '境外驻锡地', en: 'Base abroad' },
    lgSeat: { bo: 'མ་དགོན་དང་གདན་ས།', zh: '祖寺／法座', en: 'Mother seat' },
    lgLink: { bo: 'བཞུགས་གནས་ནས་གདན་སར།', zh: '驻锡地至法座', en: 'Base to seat' },
    none: { bo: 'འདེམས་པའི་ཁོངས་སུ་མི་འདུག', zh: '此筛选下没有条目。', en: 'Nothing matches these filters.' },
    noMap: { bo: 'ས་ཁྲའི་མཉེན་ཆས་འཇུག་མ་ཐུབ། མིང་ཐོ་ཁོ་ན་སྟོན།', zh: '地图组件未能加载，仅显示名录。请检查网络后重新打开。', en: 'The map library did not load, so only the list is shown. Check the connection and reopen the page.' },
    zin: { bo: 'ཆེར་བསྐྱེད།', zh: '放大', en: 'Zoom in' },
    zout: { bo: 'ཆུང་དུ་གཏོང་།', zh: '缩小', en: 'Zoom out' },
    zhome: { bo: 'ཐོག་མའི་མཐོང་སྣང་།', zh: '回到初始视图', en: 'Reset view' },
    mapLabel: { bo: 'ས་ཁྲ།', zh: '地图', en: 'Map' }
  };

  var W = 1000, KMIN = 0.5, KMAX = 900, CLUSTER_R = 38;
  var HOME = [62, 6, 121, 54]; /* lon0, lat0, lon1, lat1 shown at start */
  var hasD3 = typeof window.d3 !== 'undefined';
  var d3 = window.d3;
  var mqDesk = window.matchMedia('(min-width: 860px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };

  var state = { lang: initLang(), school: null, scope: 'all', links: true, view: 'map', sel: null, open: null, q: '' };

  function initLang() {
    try {
      var saved = window.localStorage.getItem('tbl-atlas-lang');
      if (saved && LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* storage may be unavailable */ }
    return 'bo'; /* default Tibetan (Pan 2027-01-01); saved choice above still wins */
  }

  /* Web Mercator on a 1000-unit square. */
  function proj(lon, lat) {
    var s = Math.sin(lat * Math.PI / 180);
    return [(lon + 180) / 360 * W, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * W];
  }

  var byId = {};
  Object.keys(A.places).forEach(function (id) {
    var p = A.places[id], xy = proj(p.lon, p.lat);
    p.id = id; p.x = xy[0]; p.y = xy[1]; p.sx = 0; p.sy = 0;
  });
  var isSeat = {};
  A.leaders.forEach(function (p) {
    byId[p.id] = p;
    if (p.p) p.cn = A.places[p.p].cn;
    p.cn = !!p.cn;
    p.seats.forEach(function (s) { isSeat[s] = true; });
    /* one lower-case haystack per person for the search box */
    var parts = [], pl = p.p ? A.places[p.p] : null;
    [p.n, p.t, p.m, pl && pl.n, pl && pl.r].forEach(function (o) { if (o) parts.push(o.bo, o.zh, o.en); });
    p.hay = parts.join(' ').toLowerCase();
  });
  A.labels.forEach(function (l) { var xy = proj(l.lon, l.lat); l.x = xy[0]; l.y = xy[1]; });

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function tx(o) { return o ? (o[state.lang] || o.en || '') : ''; }
  function others() { return LANGS.filter(function (l) { return l !== state.lang; }); }
  function tri(o) {
    var h = '<span class="tri"><span class="tri-p" lang="' + LTAG[state.lang] + '">' + esc(o[state.lang]) + '</span>';
    others().forEach(function (l) { h += '<span class="tri-s" lang="' + LTAG[l] + '">' + esc(o[l]) + '</span>'; });
    return h + '</span>';
  }
  function visible() {
    return A.leaders.filter(function (p) {
      return (!state.school || p.s === state.school) && (state.scope === 'all' || (state.scope === 'in') === p.cn) &&
        (!state.q || p.hay.indexOf(state.q) >= 0);
    });
  }

  /* ---------- chrome ---------- */
  function seg(el, items, attr, current) {
    el.innerHTML = items.map(function (it) {
      return '<button type="button" data-' + attr + '="' + it[0] + '" aria-pressed="' + (it[0] === current) + '"' +
        (it[2] ? ' lang="' + it[2] + '"' : '') + '>' + esc(it[1]) + '</button>';
    }).join('');
  }
  function renderChrome() {
    var L = LTAG[state.lang];
    document.documentElement.lang = L;
    var h1 = $('#h1'); h1.textContent = tx(T.title); h1.lang = L;
    $('#asof').textContent = tx(T.asof);
    seg($('#lang'), LANGS.map(function (l) { return [l, LNAME[l], LTAG[l]]; }), 'lang', state.lang);
    seg($('#view'), [['map', tx(T.map)], ['list', tx(T.list)]], 'view', state.view);
    seg($('#scope'), [['all', tx(T.all)], ['in', tx(T.inside)], ['out', tx(T.outside)]], 'scope', state.scope);
    var lb = $('#linksBtn');
    lb.setAttribute('aria-pressed', String(state.links));
    lb.querySelector('span').textContent = tx(T.links);
    $('#schools').innerHTML =
      '<button type="button" class="chip" data-school="" aria-pressed="' + (!state.school) + '">' + esc(tx(T.all)) + '</button>' +
      A.schools.map(function (s) {
        return '<button type="button" class="chip" style="--c:var(--s-' + s.id + ')" data-school="' + s.id + '" aria-pressed="' +
          (state.school === s.id) + '"><i></i>' + esc(tx(s.n)) + '</button>';
      }).join('');
    $('#legend').innerHTML =
      '<span><svg viewBox="0 0 16 12"><rect x="3" y="1" width="10" height="10" rx="2" fill="var(--muted)"/></svg>' + esc(tx(T.lgIn)) + '</span>' +
      '<span><svg viewBox="0 0 16 12"><circle cx="8" cy="6" r="5" fill="var(--muted)"/></svg>' + esc(tx(T.lgOut)) + '</span>' +
      '<span><svg viewBox="0 0 16 12"><path d="M8 1L13 6L8 11L3 6Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.2"/></svg>' + esc(tx(T.lgSeat)) + '</span>' +
      '<span><svg viewBox="0 0 16 12"><path d="M1 6H15" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="1.5 3.5" stroke-linecap="round"/></svg>' + esc(tx(T.lgLink)) + '</span>';
    $('#aboutBtn').setAttribute('aria-label', tx(T.about));
    $('#aboutTitle').textContent = tx(T.about);
    $('#aboutClose').setAttribute('aria-label', tx(T.close));
    $('#aboutBody').innerHTML = [state.lang].concat(others()).map(function (l) {
      return '<section>' + A.about[l].map(function (p) { return '<p lang="' + LTAG[l] + '">' + esc(p) + '</p>'; }).join('') + '</section>';
    }).join('') + '<p class="credit">' + esc(A.about.credit) + '</p>';
    $('#zin').setAttribute('aria-label', tx(T.zin));
    $('#zout').setAttribute('aria-label', tx(T.zout));
    $('#zhome').setAttribute('aria-label', tx(T.zhome));
    $('#svg').setAttribute('aria-label', tx(T.mapLabel));
    $('#nomapNote').textContent = tx(T.noMap);
    var q = $('#q');
    q.placeholder = tx(T.search);
    q.setAttribute('aria-label', tx(T.search));
    q.lang = L;
  }

  /* ---------- panel ---------- */
  function where(p) {
    var badge = '<span class="badge ' + (p.cn ? 'in' : 'out') + '">' + esc(tx(p.cn ? T.inside : T.outside)) + '</span>';
    return badge + '<span>' + esc(p.p ? tx(A.places[p.p].n) : tx(p.loc)) + '</span>';
  }
  function detail(p) {
    var place = p.p ? A.places[p.p] : null, h = '<div class="ld-body">';
    h += '<p class="ld-t2">' + others().map(function (l) { return '<span lang="' + LTAG[l] + '">' + esc(p.t[l]) + '</span>'; }).join('') + '</p>';
    h += '<dl class="kv"><dt>' + esc(tx(T.base)) + '</dt><dd>';
    if (place) {
      h += (p.m ? '<span>' + esc(tx(p.m)) + '</span><br>' : '') +
        '<button type="button" class="lnk" data-act="focus" data-place="' + p.p + '">' + esc(tx(place.n)) + '</button>' +
        '<span class="sub">' + esc(tx(place.r)) + '</span>';
    } else {
      h += esc(tx(p.loc));
    }
    h += '</dd>';
    if (p.seats.length) {
      h += '<dt>' + esc(tx(T.seat)) + '</dt><dd>' + p.seats.map(function (s) {
        return '<button type="button" class="lnk" data-act="focus" data-place="' + s + '">' + esc(tx(A.places[s].n)) + '</button>';
      }).join('') + '</dd>';
    }
    if (p.b) h += '<dt>' + esc(tx(T.born)) + '</dt><dd class="num">' + esc(p.b) + '</dd>';
    h += '</dl>';
    if (p.note) {
      h += '<div class="notes">' + [state.lang].concat(others()).map(function (l) {
        return '<p lang="' + LTAG[l] + '"><span class="tag" lang="' + LTAG[l] + '">' + LNAME[l] + '</span>' + esc(p.note[l]) + '</p>';
      }).join('') + '</div>';
    }
    h += '<p class="ver ' + (p.v ? 'v1' : 'v0') + '">' + (p.v ? '✓ ' : '◦ ') + esc(tx(p.v ? T.v1 : T.v0)) + '</p>';
    if (p.src.length) {
      h += '<p class="src">' + esc(tx(T.sources)) + ' · ' + p.src.map(function (s) {
        return '<a href="' + esc(s.u) + '" target="_blank" rel="noopener" lang="en">' + esc(s.t) + '</a>';
      }).join(' · ') + '</p>';
    }
    return h + '</div>';
  }
  function card(p, showWhere) {
    var open = state.open === p.id;
    return '<article class="ld' + (open ? ' is-open' : '') + '" style="--c:var(--s-' + p.s + ')" id="ld-' + p.id + '">' +
      '<button type="button" class="ld-head" data-act="toggle" data-id="' + p.id + '" aria-expanded="' + open + '">' +
      '<span class="ld-bar"></span><span class="ld-main">' + tri(p.n) +
      '<span class="ld-title" lang="' + LTAG[state.lang] + '">' + esc(tx(p.t)) + '</span>' +
      (showWhere ? '<span class="ld-where">' + where(p) + '</span>' : '') +
      '</span><span class="ld-chev" aria-hidden="true"></span></button>' + (open ? detail(p) : '') + '</article>';
  }
  function sumText(n, a, b) {
    if (state.lang === 'zh') return n + ' 位 · 境内 ' + a + ' · 境外 ' + b;
    if (state.lang === 'bo') return 'མི་གྲངས་ ' + n + ' · རྒྱལ་ནང་ ' + a + ' · རྒྱལ་ཕྱི་ ' + b;
    return n + ' leaders · ' + a + ' in China · ' + b + ' abroad';
  }
  function listView() {
    var vis = visible(), nIn = vis.filter(function (p) { return p.cn; }).length;
    var h = '<p class="sum">' + esc(vis.length ? sumText(vis.length, nIn, vis.length - nIn) : tx(T.none)) + '</p>';
    A.schools.forEach(function (s) {
      var ps = vis.filter(function (p) { return p.s === s.id; });
      if (!ps.length) return;
      h += '<section class="grp" style="--c:var(--s-' + s.id + ')"><div class="grp-h"><h2>' + esc(tx(s.n)) +
        '</h2><span class="cnt">' + ps.length + '</span></div><p class="grp-note">' + esc(tx(s.head)) + '</p>' +
        ps.map(function (p) { return card(p, true); }).join('') + '</section>';
    });
    return h;
  }
  function placePeople(id) {
    return {
      res: A.leaders.filter(function (p) { return p.p === id; }),
      seat: A.leaders.filter(function (p) { return p.p !== id && p.seats.indexOf(id) >= 0; })
    };
  }
  function placeView(id) {
    var pl = A.places[id], pp = placePeople(id);
    var h = '<div class="ph">' + tri(pl.n) +
      '<button type="button" class="x" data-act="close">' + (mqDesk.matches ? esc(tx(T.back)) : '×') + '</button></div>' +
      '<p class="ph-r"><span class="badge ' + (pl.cn ? 'in' : 'out') + '">' + esc(tx(pl.cn ? T.inside : T.outside)) + '</span> ' +
      esc(tx(pl.r)) + (isSeat[id] ? ' · ' + esc(tx(T.seatOnly)) : '') + '</p>';
    if (pp.res.length) {
      h += '<h3 class="sec-h">' + esc(tx(T.resident)) + ' · ' + pp.res.length + '</h3>' + pp.res.map(function (p) { return card(p, false); }).join('');
    }
    if (pp.seat.length) {
      h += '<h3 class="sec-h">' + esc(tx(T.seatHere)) + ' · ' + pp.seat.length + '</h3>' + pp.seat.map(function (p) { return card(p, true); }).join('');
    }
    return h;
  }
  function renderPanel() {
    var desk = mqDesk.matches, listMode = !desk && state.view === 'list';
    document.body.classList.toggle('view-list', listMode);
    $('#panel').classList.toggle('open', desk || listMode || !!state.sel || !hasD3);
    $('#panelBody').innerHTML = state.sel ? placeView(state.sel) : listView();
    $('#searchBox').hidden = !!state.sel;
    var chip = $('#qchip');
    chip.hidden = !state.q || desk || listMode;
    chip.textContent = tx(T.filter) + '：' + state.q + '  ×';
    var x = $('#panelBody .x');
    if (x) x.setAttribute('aria-label', tx(desk ? T.back : T.close));
  }

  /* ---------- map ---------- */
  var svg, gWorld, gLabels, gLinks, gSeats, gMarks, zoom, cur, raf = 0;
  var size = { w: 1, h: 1 }, derived = { resPlaces: [], resAt: {}, seatPlaces: [], links: [] }, lbw = {};

  function measure() {
    var r = $('#map').getBoundingClientRect();
    size.w = Math.max(1, r.width); size.h = Math.max(1, r.height);
  }
  /* Height of the map not covered by the phone sheet. */
  function clearH() {
    if (mqDesk.matches || !state.sel || state.view === 'list') return size.h;
    var ph = $('#panel').getBoundingClientRect().height;
    return Math.max(120, size.h - ph);
  }
  function fitBox(x0, y0, x1, y1, h, kmax) {
    var dx = Math.max(x1 - x0, 1e-6), dy = Math.max(y1 - y0, 1e-6);
    var k = Math.min(kmax || KMAX, 0.86 * Math.min(size.w / dx, h / dy));
    return d3.zoomIdentity.translate(size.w / 2 - k * (x0 + x1) / 2, h / 2 - k * (y0 + y1) / 2).scale(k);
  }
  function homeT() {
    var a = proj(HOME[0], HOME[3]), b = proj(HOME[2], HOME[1]);
    return fitBox(a[0], a[1], b[0], b[1], size.h);
  }
  function go(t) {
    if (reduce) svg.call(zoom.transform, t); else svg.transition().duration(550).call(zoom.transform, t);
  }
  function fitPlaces(ids, kmax) {
    var xs = ids.map(function (i) { return A.places[i].x; }), ys = ids.map(function (i) { return A.places[i].y; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var pad = Math.max((x1 - x0) * 0.25, (y1 - y0) * 0.25, 0.12);
    go(fitBox(x0 - pad, y0 - pad, x1 + pad, y1 + pad, clearH(), kmax || 400));
  }
  function focusPlace(id) {
    var pl = A.places[id], k = Math.max(cur.k, 26), h = clearH();
    go(d3.zoomIdentity.translate(size.w / 2 - k * pl.x, h / 2 - k * pl.y).scale(k));
  }
  function nudge(id) {
    var pl = A.places[id], h = clearH(), x = cur.applyX(pl.x), y = cur.applyY(pl.y);
    if (x < 40 || x > size.w - 40 || y < 60 || y > h - 40) {
      go(d3.zoomIdentity.translate(size.w / 2 - cur.k * pl.x, h / 2 - cur.k * pl.y).scale(cur.k));
    }
  }

  function pathOf(rings, close) {
    var d = '', i, j, r, p;
    for (i = 0; i < rings.length; i++) {
      r = rings[i];
      for (j = 0; j < r.length; j += 2) {
        p = proj(r[j], r[j + 1]);
        d += (j ? 'L' : 'M') + p[0].toFixed(3) + ' ' + p[1].toFixed(3);
      }
      if (close) d += 'Z';
    }
    return d;
  }
  function drawGeo(g) {
    $('#land').setAttribute('d', pathOf(g.land, true));
    $('#land').setAttribute('fill-rule', 'evenodd');
    $('#plateau').setAttribute('d', pathOf(g.plateau, true));
    $('#himal').setAttribute('d', pathOf(g.himal, true));
    $('#lakes').setAttribute('d', pathOf(g.lakes, true));
    $('#rivers').setAttribute('d', pathOf(g.rivers, false));
  }

  function arc(a0, a1, r) {
    var x0 = r * Math.sin(a0), y0 = -r * Math.cos(a0), x1 = r * Math.sin(a1), y1 = -r * Math.cos(a1);
    return 'M0 0L' + x0.toFixed(2) + ' ' + y0.toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + 'Z';
  }
  function clusterName(d) {
    return tx(d.members[0].n) + (d.members.length > 1 ? ' +' + (d.members.length - 1) : '');
  }
  function markerSvg(d) {
    var r = +d.r.toFixed(1), n = d.people.length, counts = {}, h, keys, a = 0, y;
    d.people.forEach(function (p) { counts[p.s] = (counts[p.s] || 0) + 1; });
    keys = A.schools.map(function (s) { return s.id; }).filter(function (id) { return counts[id]; });
    h = '<circle r="' + Math.max(22, r + 6) + '" fill="transparent"/>';
    if (d.allCn) {
      h += '<rect class="halo" x="' + (-r - 4) + '" y="' + (-r - 4) + '" width="' + (2 * r + 8) + '" height="' + (2 * r + 8) + '" rx="7"/>';
      y = -r;
      keys.forEach(function (id) {
        var bh = 2 * r * counts[id] / n;
        h += '<rect x="' + (-r) + '" y="' + y.toFixed(2) + '" width="' + (2 * r) + '" height="' + (bh + 0.3).toFixed(2) + '" fill="var(--s-' + id + ')"/>';
        y += bh;
      });
      h += '<rect class="ring" x="' + (-r) + '" y="' + (-r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" rx="3"/>';
    } else {
      h += '<circle class="halo" r="' + (r + 4) + '"/>';
      if (keys.length === 1) {
        h += '<circle r="' + r + '" fill="var(--s-' + keys[0] + ')"/>';
      } else {
        keys.forEach(function (id) {
          var a1 = a + 2 * Math.PI * counts[id] / n;
          h += '<path d="' + arc(a, a1, r) + '" fill="var(--s-' + id + ')"/>';
          a = a1;
        });
      }
      h += '<circle class="ring" r="' + r + '"/>';
    }
    if (n > 1) {
      h += '<circle class="bdg" cx="' + (r * 0.8).toFixed(1) + '" cy="' + (-r * 0.8).toFixed(1) + '" r="8"/>' +
        '<text class="bdg-t" x="' + (r * 0.8).toFixed(1) + '" y="' + (-r * 0.8 + 3.7).toFixed(1) + '">' + n + '</text>';
    }
    h += '<text class="lb" lang="' + LTAG[state.lang] + '" y="4">' + esc(clusterName(d)) + '</text>';
    return h;
  }

  function rebuild() {
    if (!hasD3) return;
    var vis = visible(), resAt = {}, seatAt = {}, links = [];
    vis.forEach(function (p) {
      if (p.p) (resAt[p.p] = resAt[p.p] || []).push(p);
      p.seats.forEach(function (s) {
        (seatAt[s] = seatAt[s] || []).push(p);
        if (p.p) links.push({ key: p.id + '>' + s, p: p, a: A.places[p.p], b: A.places[s] });
      });
    });
    derived.resAt = resAt;
    derived.resPlaces = Object.keys(resAt).map(function (id) { return A.places[id]; })
      .sort(function (a, b) { return resAt[b.id].length - resAt[a.id].length || (a.id < b.id ? -1 : 1); });
    derived.seatPlaces = Object.keys(seatAt).filter(function (id) { return !resAt[id]; }).map(function (id) { return A.places[id]; });
    if (state.sel && !resAt[state.sel] && derived.seatPlaces.indexOf(A.places[state.sel]) < 0) derived.seatPlaces.push(A.places[state.sel]);
    derived.links = links;
    lbw = {};
    gMarks.selectAll('*').remove();
    gSeats.selectAll('*').remove();
    gLinks.selectAll('*').remove();
    gLabels.selectAll('text').attr('lang', LTAG[state.lang]).text(function (d) { return tx(d.n); });
    updateOverlay();
  }
  function schedule() { if (!raf) raf = window.requestAnimationFrame(updateOverlay); }

  function hits(b, boxes) {
    for (var i = 0; i < boxes.length; i++) {
      var q = boxes[i];
      if (b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]) return true;
    }
    return false;
  }
  function updateOverlay() {
    raf = 0;
    if (!hasD3 || !cur) return;
    var k = cur.k, openP = state.open ? byId[state.open] : null;
    Object.keys(A.places).forEach(function (id) { var pl = A.places[id]; pl.sx = cur.applyX(pl.x); pl.sy = cur.applyY(pl.y); });

    gLabels.selectAll('text')
      .attr('x', function (d) { return cur.applyX(d.x).toFixed(1); })
      .attr('y', function (d) { return cur.applyY(d.y).toFixed(1); })
      .attr('display', function (d) { return k >= d.kmin && k <= d.kmax ? null : 'none'; });

    /* greedy clustering of bases that would overlap on screen */
    var clusters = [];
    derived.resPlaces.forEach(function (pl) {
      var c = null, j, q;
      for (j = 0; j < clusters.length; j++) {
        q = clusters[j];
        if (Math.hypot(q.x - pl.sx, q.y - pl.sy) < CLUSTER_R) { c = q; break; }
      }
      if (c) c.members.push(pl); else clusters.push({ x: pl.sx, y: pl.sy, members: [pl] });
    });
    clusters.forEach(function (c) {
      c.key = c.members.map(function (m) { return m.id; }).join('+');
      c.people = [];
      c.members.forEach(function (m) { c.people = c.people.concat(derived.resAt[m.id]); });
      c.r = 9 + 2.2 * Math.sqrt(c.people.length);
      c.allCn = c.members.every(function (m) { return m.cn; });
      c.sel = c.members.some(function (m) { return m.id === state.sel; });
    });

    var mk = gMarks.selectAll('g.mk').data(clusters, function (d) { return d.key; });
    mk.exit().remove();
    mk.enter().append('g').attr('class', 'mk').attr('tabindex', 0).attr('role', 'button')
      .on('click', function (e, d) { onCluster(d); })
      .on('keydown', function (e, d) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onCluster(d); } })
      .each(function (d) {
        this.innerHTML = markerSvg(d);
        this.setAttribute('aria-label', clusterName(d) + ' · ' + d.people.length);
        lbw[d.key] = this.querySelector('text.lb').getComputedTextLength();
      });
    mk = gMarks.selectAll('g.mk')
      .attr('transform', function (d) { return 'translate(' + d.x.toFixed(1) + ',' + d.y.toFixed(1) + ')'; })
      .classed('sel', function (d) { return d.sel; });

    /* labels: selected first, then larger groups; right side first, then left */
    var boxes = clusters.map(function (c) { return [c.x - c.r - 2, c.y - c.r - 2, c.x + c.r + 2, c.y + c.r + 2]; });
    var placed = {};
    clusters.slice().sort(function (a, b) { return (b.sel - a.sel) || (b.people.length - a.people.length); }).forEach(function (c) {
      var w = lbw[c.key] || 40, off = c.r + (c.people.length > 1 ? 11 : 6);
      var right = [c.x + off, c.y - 9, c.x + off + w, c.y + 8], left = [c.x - c.r - 6 - w, c.y - 9, c.x - c.r - 6, c.y + 8];
      var own = [c.x - c.r - 2, c.y - c.r - 2, c.x + c.r + 2, c.y + c.r + 2];
      var rest = boxes.filter(function (b) { return b[0] !== own[0] || b[1] !== own[1]; });
      var below = [c.x - w / 2, c.y + c.r + 3, c.x + w / 2, c.y + c.r + 20];
      if (!hits(right, rest)) { placed[c.key] = ['start', off, 4]; boxes.push(right); }
      else if (!hits(left, rest)) { placed[c.key] = ['end', -(c.r + 6), 4]; boxes.push(left); }
      else if (!hits(below, rest)) { placed[c.key] = ['middle', 0, c.r + 15]; boxes.push(below); }
    });
    mk.select('text.lb')
      .attr('display', function (d) { return placed[d.key] ? null : 'none'; })
      .attr('text-anchor', function (d) { return placed[d.key] ? placed[d.key][0] : 'start'; })
      .attr('x', function (d) { return placed[d.key] ? placed[d.key][1].toFixed(1) : 0; })
      .attr('y', function (d) { return placed[d.key] ? placed[d.key][2].toFixed(1) : 4; });

    /* mother seats */
    var st = gSeats.selectAll('g.st').data(derived.seatPlaces, function (d) { return d.id; });
    st.exit().remove();
    st.enter().append('g').attr('class', 'st').attr('tabindex', 0).attr('role', 'button')
      .on('click', function (e, d) { selectPlace(d.id, false); })
      .on('keydown', function (e, d) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPlace(d.id, false); } })
      .each(function (d) {
        this.innerHTML = '<circle r="16" fill="transparent"/><path d="M0 -6L6 0L0 6L-6 0Z"/>' +
          '<text class="lb sm" lang="' + LTAG[state.lang] + '" x="10" y="4">' + esc(tx(d.n)) + '</text>';
        this.setAttribute('aria-label', tx(d.n));
        lbw['s:' + d.id] = this.querySelector('text').getComputedTextLength();
      });
    st = gSeats.selectAll('g.st')
      .attr('transform', function (d) { return 'translate(' + d.sx.toFixed(1) + ',' + d.sy.toFixed(1) + ')'; })
      .each(function (d) { d.hl = d.id === state.sel || !!(openP && openP.seats.indexOf(d.id) >= 0); })
      .classed('hl', function (d) { return d.hl; });
    derived.seatPlaces.forEach(function (d) { boxes.push([d.sx - 7, d.sy - 7, d.sx + 7, d.sy + 7]); });
    var sshow = {};
    derived.seatPlaces.slice().sort(function (a, b) { return (b.hl - a.hl); }).forEach(function (d) {
      if (!(d.hl || k >= 12)) return;
      var w = lbw['s:' + d.id] || 40, b = [d.sx + 10, d.sy - 8, d.sx + 10 + w, d.sy + 7];
      var rest = boxes.filter(function (q) { return !(q[0] === d.sx - 7 && q[1] === d.sy - 7); });
      if (d.hl || !hits(b, rest)) { sshow[d.id] = 1; boxes.push(b); }
    });
    st.select('text').attr('display', function (d) { return sshow[d.id] ? null : 'none'; });

    /* base-to-seat links */
    var ldata = derived.links.filter(function (d) {
      d.hl = state.open === d.p.id || state.sel === d.b.id;
      return state.links || d.hl;
    });
    var lk = gLinks.selectAll('path.lk').data(ldata, function (d) { return d.key; });
    lk.exit().remove();
    lk.enter().append('path').attr('class', 'lk').style('--c', function (d) { return 'var(--s-' + d.p.s + ')'; });
    gLinks.selectAll('path.lk')
      .attr('d', function (d) {
        var x1 = d.a.sx, y1 = d.a.sy, x2 = d.b.sx, y2 = d.b.sy, dx = x2 - x1, dy = y2 - y1;
        return 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Q' + ((x1 + x2) / 2 - dy * 0.16).toFixed(1) + ' ' +
          ((y1 + y2) / 2 + dx * 0.16).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      })
      .classed('hl', function (d) { return d.hl; });
  }

  function onCluster(d) {
    if (d.members.length === 1) selectPlace(d.members[0].id, false);
    else fitPlaces(d.members.map(function (m) { return m.id; }));
  }

  function initMap() {
    svg = d3.select('#svg');
    gWorld = svg.select('#world'); gLabels = svg.select('#rlabels'); gLinks = svg.select('#links');
    gSeats = svg.select('#seats'); gMarks = svg.select('#marks');
    measure();
    gLabels.selectAll('text').data(A.labels).enter().append('text').attr('class', function (d) { return 'rl ' + d.cls; });
    zoom = d3.zoom().scaleExtent([KMIN, KMAX])
      .extent(function () { return [[0, 0], [size.w, size.h]]; })
      .translateExtent([[-120, 0], [W + 120, 780]])
      .on('zoom', function (e) { cur = e.transform; gWorld.attr('transform', cur.toString()); schedule(); });
    svg.call(zoom);
    cur = homeT();
    svg.call(zoom.transform, cur);
    fetch('geo.json').then(function (r) { return r.json(); }).then(drawGeo).catch(function () { /* markers still work on a blank sheet */ });
    $('#zin').addEventListener('click', function () { svg.transition().duration(reduce ? 0 : 250).call(zoom.scaleBy, 1.7); });
    $('#zout').addEventListener('click', function () { svg.transition().duration(reduce ? 0 : 250).call(zoom.scaleBy, 1 / 1.7); });
    $('#zhome').addEventListener('click', function () { go(homeT()); });
    if (window.ResizeObserver) new ResizeObserver(function () { measure(); schedule(); }).observe($('#map'));
    else window.addEventListener('resize', function () { measure(); schedule(); });
  }

  /* ---------- actions ---------- */
  function render() { renderChrome(); renderPanel(); rebuild(); }

  function selectPlace(id, focus) {
    var pp = placePeople(id), all = pp.res.concat(pp.seat);
    state.sel = id;
    if (!mqDesk.matches) state.view = 'map';
    if (all.length === 1) state.open = all[0].id;
    else if (state.open && all.indexOf(byId[state.open]) < 0) state.open = null;
    render();
    $('#panelBody').scrollTop = 0;
    if (hasD3) { if (focus) focusPlace(id); else nudge(id); }
  }

  $('#lang').addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]'); if (!b) return;
    state.lang = b.getAttribute('data-lang');
    try { window.localStorage.setItem('tbl-atlas-lang', state.lang); } catch (err) { /* ignore */ }
    render();
  });
  $('#view').addEventListener('click', function (e) {
    var b = e.target.closest('[data-view]'); if (!b) return;
    state.view = b.getAttribute('data-view');
    if (state.view === 'list') state.sel = null;
    render();
    $('#panelBody').scrollTop = 0;
  });
  $('#scope').addEventListener('click', function (e) {
    var b = e.target.closest('[data-scope]'); if (!b) return;
    state.scope = b.getAttribute('data-scope');
    render();
  });
  $('#schools').addEventListener('click', function (e) {
    var b = e.target.closest('[data-school]'); if (!b) return;
    var s = b.getAttribute('data-school') || null;
    state.school = state.school === s ? null : s;
    render();
  });
  $('#linksBtn').addEventListener('click', function () { state.links = !state.links; render(); });
  $('#q').addEventListener('input', function () {
    state.q = this.value.trim().toLowerCase();
    renderPanel(); rebuild();
    $('#panelBody').scrollTop = 0;
  });
  $('#qchip').addEventListener('click', function () {
    state.q = ''; $('#q').value = '';
    renderPanel(); rebuild();
  });
  $('#panel').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var act = b.getAttribute('data-act');
    if (act === 'toggle') {
      var id = b.getAttribute('data-id');
      state.open = state.open === id ? null : id;
      renderPanel(); rebuild();
      var el = document.getElementById('ld-' + id);
      if (el && state.open && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    } else if (act === 'focus') {
      selectPlace(b.getAttribute('data-place'), true);
    } else if (act === 'close') {
      state.sel = null;
      render();
      $('#panelBody').scrollTop = 0;
    }
  });
  function showAbout(on) { $('#about').hidden = !on; if (on) $('#aboutClose').focus(); }
  $('#aboutBtn').addEventListener('click', function () { showAbout(true); });
  $('#aboutClose').addEventListener('click', function () { showAbout(false); });
  $('#about').addEventListener('click', function (e) { if (e.target === this) showAbout(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#about').hidden) showAbout(false);
    else if (state.sel) { state.sel = null; render(); }
  });
  if (mqDesk.addEventListener) mqDesk.addEventListener('change', function () { render(); });

  var wf = document.getElementById('webfonts');
  if (wf) wf.media = 'all';

  if (hasD3) initMap(); else document.body.classList.add('nomap');
  render();
})();
