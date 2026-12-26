/* Granth Web — pure HTML/CSS/JS port of the Granth user app. No framework, no Flutter runtime. */
(function () {
'use strict';

var ADMIN = 'https://granth-admin.vedpuran8090.workers.dev';
var PROXY = ADMIN + '/web-proxy';
var AI = 'https://granth-ai.vedpuran8090.workers.dev';
var APP_VERSION = '1.0.3';
var FB_CONFIG = {
  apiKey: 'AIzaSyDXaIYuN2n6ExVja8gOW77aluILj4RGhYc',
  authDomain: 'granth-management.firebaseapp.com',
  projectId: 'granth-management',
  storageBucket: 'granth-management.firebasestorage.app',
  appId: '1:386256348529:web:7a3c4a9096a247105402d0'
};

var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function num(v) { var n = parseInt(v, 10); return isNaN(n) ? 0 : n; }
function active(x) { return x == null || String(x.isActive == null ? '1' : x.isActive) !== '0'; }

var toastTimer;
function toast(msg) {
  var t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
}

/* ---------------- icons (inline lucide-style strokes) ---------------- */
var I = {
  landmark: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2 3 7h18z"/>',
  list: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
  library: '<path d="m16 6 4 14M12 6v14M8 8v12M4 4v16"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  flower: '<circle cx="12" cy="12" r="3"/><path d="M12 9c0-3 1-6 0-7-1 1 0 4 0 7zM12 15c0 3-1 6 0 7 1-1 0-4 0-7zM9 12c-3 0-6-1-7 0 1 1 4 0 7 0zM15 12c3 0 6 1 7 0-1-1-4 0-7 0z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49 49 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49 49 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  highlighter: '<path d="m9 11-6 6v3h3l6-6"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  chev: '<path d="m9 18 6-6-6-6"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  drive: '<path d="M8 3h8l6 10.5L18 21H6l-4-7.5z"/><path d="M8 3 2 13.5M16 3l6 10.5M6 21l4-7.5h12"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  settings: '<circle cx="12" cy="12" r="3"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/>',
  mute: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/>',
  folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.2 3.9A2 2 0 0 0 7.5 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  album: '<rect x="3" y="5" width="18" height="14" rx="2"/>'
};
function icon(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[n] || I.file) + '</svg>'; }

/* ---------------- state ---------------- */
var S = {
  topics: [], granths: [], pramans: [],
  topicById: {}, granthById: {}, pramanById: {},
  pramansByTopic: {}, pramansByGranth: {},
  config: null, content: null,
  source: '',
  route: null, depth: 0
};

function indexData() {
  S.topicById = {}; S.granthById = {}; S.pramanById = {}; S.pramansByTopic = {}; S.pramansByGranth = {};
  var hidden = {};
  ((S.config && S.config.hidden_granth_ids) || []).forEach(function (id) { hidden[String(id)] = 1; });
  S.topics = S.topics.filter(active).sort(function (a, b) { return num(a.position) - num(b.position); });
  S.granths = S.granths.filter(function (g) { return active(g) && !hidden[String(g.id)]; }).sort(function (a, b) { return num(a.position) - num(b.position); });
  S.pramans = S.pramans.filter(function (p) { return active(p) && !hidden[String(p.granth_id)]; });
  S.topics.forEach(function (t) { S.topicById[t.id] = t; });
  S.granths.forEach(function (g) { S.granthById[g.id] = g; });
  S.pramans.forEach(function (p) {
    S.pramanById[p.id] = p;
    (S.pramansByTopic[p.topic_id] = S.pramansByTopic[p.topic_id] || []).push(p);
    (S.pramansByGranth[p.granth_id] = S.pramansByGranth[p.granth_id] || []).push(p);
  });
  $$('[data-count]').forEach(function (el) { countUp(el, S[el.getAttribute('data-count')].length); });
}

function countUp(el, to) {
  var from = num(el.textContent);
  if (from === to || document.documentElement.classList.contains('no-anim')) { el.textContent = to; return; }
  var t0 = performance.now(), dur = 700;
  function step(t) {
    var k = Math.min(1, (t - t0) / dur); k = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(from + (to - from) * k);
    if (k < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function mediaUrl(p) {
  if (!p) return '';
  p = String(p).trim();
  if (/^https?:/.test(p)) return p;
  return PROXY + '/' + p.replace(/^\/+/, '');
}

function fetchJson(url, opts) {
  return fetch(url, opts).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
}

function loadCatalog() {
  var cached = lsGet('granth-catalog', null);
  if (cached && cached.pramans) {
    S.topics = cached.topics; S.granths = cached.granths; S.pramans = cached.pramans; S.source = 'cache';
    indexData();
  }
  var live = Promise.all(['getTopics', 'getGranths', 'getPramans'].map(function (q) { return fetchJson(PROXY + '/api/index.php?request=' + q); }));
  var bundled = null;
  function fallback() {
    if (S.pramans.length) return;
    bundled = bundled || Promise.all(['topics', 'granths', 'pramans'].map(function (n) { return fetchJson('data/' + n + '.json'); }));
    return bundled.then(function (r) {
      S.topics = r[0].data || []; S.granths = r[1].data || []; S.pramans = r[2].data || []; S.source = 'bundled';
      indexData(); render();
    });
  }
  return live.then(function (r) {
    S.topics = r[0].data || []; S.granths = r[1].data || []; S.pramans = r[2].data || []; S.source = 'live';
    indexData();
    try { localStorage.setItem('granth-catalog', JSON.stringify({ topics: S.topics, granths: S.granths, pramans: S.pramans, at: Date.now() })); } catch (e) {}
    render();
  }).catch(function () { return fallback(); });
}

function loadConfig() {
  var c = lsGet('granth-config', null); if (c) S.config = c;
  var m = lsGet('granth-content', null); if (m) S.content = m;
  return Promise.all([
    fetchJson(ADMIN + '/config.json').then(function (j) { S.config = j; lsSet('granth-config', j); }).catch(function () { if (!S.config) return fetchJson('data/config.json').then(function (j) { S.config = j; }); }),
    fetchJson(ADMIN + '/content/manifest.json').then(function (j) { S.content = j; lsSet('granth-content', j); }).catch(function () { if (!S.content) return fetchJson('data/content.json').then(function (j) { S.content = j; }).catch(function () {}); })
  ]).catch(function () {});
}

/* ---------------- shelves (religion → group → granth) ---------------- */
function shelves() {
  var st = (S.config && S.config.structure) || { religions: [], other: { forceIds: [] } };
  var overrides = (S.config && S.config.overrides) || {};
  var placed = {};
  var tree = st.religions.map(function (r) {
    return { id: String(r.id), title: r.title, groups: (r.groups || []).map(function (g) {
      return { id: g.id, title: g.title, ids: (g.granthIds || []).map(String), keywords: g.keywords || [],
        subgroups: (g.subgroups || []).map(function (s) { return { id: s.id, title: s.title, ids: (s.granthIds || []).map(String), keywords: s.keywords || [] }; }) };
    }) };
  });
  function leafOf(path) {
    var p = String(path).split('/');
    var r = tree.filter(function (x) { return x.id === p[0]; })[0]; if (!r) return null;
    var g = r.groups.filter(function (x) { return x.id === p[1]; })[0]; if (!g) return null;
    if (p[2] != null) { var s = g.subgroups.filter(function (x) { return x.id === p[2]; })[0]; return s || null; }
    return g;
  }
  S.granths.forEach(function (gr) {
    var id = String(gr.id), o = overrides[id];
    if (o && o.leaf) { var l = leafOf(o.leaf); if (l) { l.ids.push(id); placed[id] = 1; } }
  });
  tree.forEach(function (r) { r.groups.forEach(function (g) { g.ids.forEach(function (i) { placed[i] = 1; }); g.subgroups.forEach(function (s) { s.ids.forEach(function (i) { placed[i] = 1; }); }); }); });
  var force = {}; ((st.other && st.other.forceIds) || []).forEach(function (i) { force[String(i)] = 1; });
  var other = [];
  S.granths.forEach(function (gr) {
    var id = String(gr.id);
    if (placed[id]) return;
    if (!force[id]) {
      var hit = null, hits = 0;
      tree.forEach(function (r) { r.groups.forEach(function (g) {
        [g].concat(g.subgroups).forEach(function (leaf) {
          if (leaf.keywords.some(function (k) { return k && String(gr.title).indexOf(k) >= 0; })) { hits++; hit = leaf; }
        });
      }); });
      if (hits === 1 && hit) { hit.ids.push(id); return; }
    }
    other.push(id);
  });
  return { tree: tree, other: other };
}
function granthsOf(ids) { var seen = {}; return ids.filter(function (i) { if (seen[i]) return false; seen[i] = 1; return !!S.granthById[i]; }).map(function (i) { return S.granthById[i]; }); }
function countIn(g) { var ids = g.ids.slice(); g.subgroups.forEach(function (s) { ids = ids.concat(s.ids); }); return granthsOf(ids).length; }

/* ---------------- routing ---------------- */
function parseRoute() {
  var q = new URLSearchParams(location.search);
  var h = location.hash || '';
  if (q.get('id')) h = '#/pramans?id=' + encodeURIComponent(q.get('id'));
  else if (q.get('topic')) h = '#/pramans?topic=' + encodeURIComponent(q.get('topic'));
  else if (q.get('granth')) h = '#/pramans?granth=' + encodeURIComponent(q.get('granth'));
  if (!h || h === '#' || h === '#/') h = '#/dashboard';
  var parts = h.replace(/^#/, '').split('?');
  var path = parts[0].replace(/^\//, '').split('/');
  var params = new URLSearchParams(parts[1] || '');
  return { name: path[0] || 'dashboard', sub: path[1] || '', params: params, raw: h };
}
function go(hash, replace) {
  if (location.search && /[?&](id|topic|granth)=/.test(location.search)) history.replaceState(null, '', location.pathname + hash);
  if (replace) { history.replaceState(null, '', hash); onRoute(); }
  else location.hash = hash;
}
var lastRaw = '';
function onRoute() {
  var r = parseRoute();
  var back = S.depth > 0 && history.state && history.state.back;
  S.route = r;
  closeMenu();
  render(back);
  lastRaw = r.raw;
}

/* ---------------- chrome ---------------- */
var MENU = [
  ['landmark', 'Dashboard', 'dashboard'],
  ['list', 'Topics', 'topics'],
  ['library', 'Granths', 'granths'],
  ['image', 'प्रमाण', 'pramans'],
  ['calendar', 'आज का प्रमाण', 'today'],
  ['flower', 'भक्ति बोध', 'bhakti'],
  ['book', 'गुरुजी की पुस्तकें', 'books'],
  ['file', 'ग्रंथों की PDF', 'pdfs'],
  ['youtube', 'YouTube प्रमाण', 'youtube'],
  ['highlighter', 'Highlight PDF', 'highlighter'],
  ['album', 'App Album', 'gallery'],
  ['sparkles', 'तत्त्व AI', 'ai'],
  ['message', 'फ़ीडबैक', 'feedback'],
  ['settings', 'सेटिंग', 'settings']
];
var TABS = [['landmark', 'होम', 'dashboard'], ['list', 'विषय', 'topics'], ['sparkles', 'तत्त्व AI', 'ai'], ['library', 'ग्रंथ सूची', 'granths'], ['image', 'प्रमाण सूची', 'pramans']];

function buildChrome() {
  $('#menu').innerHTML = MENU.map(function (m) { return '<button data-go="' + m[2] + '">' + icon(m[0]) + '<span>' + m[1] + '</span></button>'; }).join('');
  $('#side').innerHTML = MENU.map(function (m) { return '<button data-go="' + m[2] + '">' + icon(m[0]) + '<span>' + m[1] + '</span></button>'; }).join('');
  $('#tabs').innerHTML = TABS.map(function (t) {
    var ic = t[2] === 'ai' ? '<span class="ai-dot">' + icon(t[0]) + '</span>' : icon(t[0]);
    return '<button class="tab' + (t[2] === 'ai' ? ' ai' : '') + '" data-go="' + t[2] + '"><span class="ind"></span>' + ic + '<span>' + t[1] + '</span></button>';
  }).join('');
}
function markActive() {
  var n = S.route.name;
  if (n === 'books' || n === 'aarti') n = 'bhakti';
  $$('[data-go]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-go') === n); });
}
function closeMenu() { var m = $('#menu'); if (!m.hidden) { m.hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false'); } }

document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-go]');
  if (b) { go('#/' + b.getAttribute('data-go')); return; }
  var h = e.target.closest('[data-href]');
  if (h) { go(h.getAttribute('data-href')); }
});
$('#menuBtn').addEventListener('click', function () {
  var m = $('#menu'); m.hidden = !m.hidden; m.classList.toggle('open', !m.hidden);
  this.setAttribute('aria-expanded', String(!m.hidden));
});
$('#brandBtn').addEventListener('click', function () { go('#/dashboard'); });
$('#counterBtn').addEventListener('click', openCounter);

/* ---------------- theme ---------------- */
function applyTheme(t) {
  if (t !== 'dark' && t !== 'light') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
}
function themePref() { return lsGet('granth-theme', 'system'); }
applyTheme(themePref());
if (lsGet('granth-anim', true) === false) document.documentElement.classList.add('no-anim');

/* ---------------- helpers for views ---------------- */
function head(title, sub, tone, ic, back) {
  return '<div class="page-head entry" style="--i:0">' + (back ? '<button class="back-btn" data-back aria-label="वापस">' + icon('back') + '</button>' : '') +
    '<div class="ico tone-' + tone + '">' + icon(ic) + '</div><div><h2>' + esc(title) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div></div>';
}
document.addEventListener('click', function (e) {
  if (e.target.closest('[data-back]')) { if (history.length > 1 && S.depth > 0) history.back(); else go('#/dashboard'); }
});
function searchBox(ph, id) { return '<div class="search entry" style="--i:1">' + icon('search') + '<input id="' + id + '" type="search" placeholder="' + esc(ph) + '" autocomplete="off"></div>'; }
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u093c\u200c\u200d]/g, '').normalize('NFC').replace(/\s+/g, ' ').trim(); }
function loading() { return '<div class="skel"></div><div class="skel"></div><div class="skel"></div>'; }

function granthCard(g, i) {
  var img = g.imagePath ? '<img class="thumb" loading="lazy" src="' + esc(mediaUrl(g.imagePath)) + '" alt="">' : '<div class="num">' + icon('book') + '</div>';
  var n = (S.pramansByGranth[g.id] || []).length;
  return '<button class="card row-card press entry" style="--i:' + Math.min(i, 12) + '" data-href="#/pramans?granth=' + esc(g.id) + '">' + img +
    '<span class="grow"><h4>' + esc(g.title) + '</h4><small>' + esc((g.author || '').trim()) + (n ? ' · ' + n + ' प्रमाण' : '') + '</small></span><span class="chev">' + icon('chev') + '</span></button>';
}
function pramanRow(p, i) {
  var img = p.image_path ? '<img class="thumb" loading="lazy" src="' + esc(mediaUrl(p.image_path)) + '" alt="">' : '<div class="num">' + icon('image') + '</div>';
  return '<button class="card row-card press entry" style="--i:' + Math.min(i, 12) + '" data-href="#/pramans?id=' + esc(p.id) + '">' + img +
    '<span class="grow"><h4>' + esc(p.title) + '</h4><small>' + esc(p.granth_title || '') + (p.topic_title ? ' · ' + esc(p.topic_title) : '') + '</small></span><span class="chev">' + icon('chev') + '</span></button>';
}
function topicRow(t, i) {
  var n = (S.pramansByTopic[t.id] || []).length;
  return '<button class="card row-card press entry" style="--i:' + Math.min(i, 12) + '" data-href="#/pramans?topic=' + esc(t.id) + '"><span class="num">' + (i + 1) + '</span>' +
    '<span class="grow"><h4>' + esc(t.title) + '</h4><small>' + n + ' प्रमाण</small></span><span class="chev">' + icon('chev') + '</span></button>';
}

/* ---------------- views ---------------- */
var V = {};

V.dashboard = function () {
  var ann = S.config && S.config.announcement;
  var html = head('Dashboard', 'Overview of your Granth collection', 'saffron', 'landmark');
  if (ann && ann.enabled && ann.text) html += '<div class="card note entry" style="--i:1"><p>' + esc(ann.text) + '</p></div>';
  html += '<button class="card dash-card press entry" style="--i:1" data-go="topics"><span class="ico tone-saffron">' + icon('list') + '</span><span><b data-dash="topics">' + S.topics.length + '</b><span>Topics</span></span></button>';
  html += '<button class="card dash-card press entry" style="--i:2" data-go="granths"><span class="ico tone-maroon">' + icon('library') + '</span><span><b data-dash="granths">' + S.granths.length + '</b><span>Granths</span></span></button>';
  html += '<button class="card dash-card press entry" style="--i:3" data-go="pramans"><span class="ico tone-gold">' + icon('image') + '</span><span><b data-dash="pramans">' + S.pramans.length + '</b><span>प्रमाण</span></span></button>';
  html += '<div class="card note entry" style="--i:4"><h3>सत साहेब जी</h3><p>जो प्रमाण समय पर याद नहीं रहते, यह ग्रंथ प्रबंधन उन्हें विषय और ग्रंथ के साथ एक जगह रखता है। पहली बार इंटरनेट पर खुलते ही विषय, ग्रंथ और प्रमाण इस डिवाइस पर सेव हो जाते हैं, उसके बाद ऐप बिना नेट के खुलता है।</p><p>संपर्क: <a href="mailto:sadgranthpraman@gmail.com">sadgranthpraman@gmail.com</a></p></div>';
  var daily = dailyPraman();
  if (daily) html += '<h3 class="section-title entry" style="--i:5">आज का प्रमाण</h3><div class="list">' + pramanRow(daily, 5) + '</div>';
  html += '<h3 class="section-title entry" style="--i:6">फ़ीडबैक</h3><button class="card row-card press entry" style="--i:6" data-go="feedback"><span class="num">' + icon('message') + '</span><span class="grow"><h4>अपनी राय भेजें</h4><small>फ़ीडबैक और एडमिन का जवाब देखें</small></span><span class="chev">' + icon('chev') + '</span></button>';
  return html;
};

function dailyPraman() {
  var d = S.config && S.config.daily_praman;
  if (d && d.id && S.pramanById[d.id]) return S.pramanById[d.id];
  if (!S.pramans.length) return null;
  var day = Math.floor(Date.now() / 86400000);
  return S.pramans[day % S.pramans.length];
}
V.today = function () {
  var p = dailyPraman();
  return head('आज का प्रमाण', '', 'gold', 'calendar', true) + (p ? '<div class="list">' + pramanRow(p, 1) + '</div>' : loading());
};

V.topics = function () {
  if (!S.topics.length) return head('Topics', '', 'saffron', 'list') + loading();
  return head('Topics', S.topics.length + ' विषय / प्रश्नोत्तरी', 'saffron', 'list') + searchBox('विषय खोजें…', 'q') + '<div class="list" id="list"></div>';
};
function bindTopics() {
  var list = $('#list'), q = $('#q'); if (!list) return;
  function draw() {
    var s = norm(q.value);
    var arr = S.topics.filter(function (t) { return !s || norm(t.title).indexOf(s) >= 0 || norm(t.description).indexOf(s) >= 0; });
    list.innerHTML = arr.length ? arr.map(topicRow).join('') : '<div class="empty">कुछ नहीं मिला</div>';
  }
  q.addEventListener('input', draw); draw();
}

V.granths = function () {
  var p = S.route.params;
  if (!S.granths.length) return head('Granths', '', 'maroon', 'library') + loading();
  if (p.get('all') === '1') return head('सभी ग्रन्थ', S.granths.length + ' ग्रन्थ', 'maroon', 'library', true) + searchBox('ग्रन्थ खोजें…', 'q') + '<div class="list" id="glist"></div>';
  var sh = shelves();
  var r = p.get('r'), g = p.get('g'), s = p.get('s');
  if (!r) {
    var html = head('Granths', 'धर्म के अनुसार ग्रन्थ', 'maroon', 'library');
    html += searchBox('ग्रन्थ खोजें…', 'q') + '<div class="list" id="gsearch" hidden></div><div id="folders">';
    sh.tree.forEach(function (rel, i) {
      var n = rel.groups.reduce(function (a, x) { return a + countIn(x); }, 0);
      html += '<button class="card folder press entry" style="--i:' + Math.min(i + 2, 12) + '" data-href="#/granths?r=' + encodeURIComponent(rel.id) + '"><span class="ico">' + esc(rel.title.charAt(0)) + '</span><span class="grow"><h4>' + esc(rel.title) + '</h4><small>' + rel.groups.length + ' भाग · ' + n + ' ग्रन्थ</small></span><span class="chev">' + icon('chev') + '</span></button>';
    });
    if (sh.other.length) html += '<button class="card folder press entry" style="--i:12" data-href="#/granths?r=other"><span class="ico">अ</span><span class="grow"><h4>अन्य</h4><small>' + granthsOf(sh.other).length + ' ग्रन्थ</small></span><span class="chev">' + icon('chev') + '</span></button>';
    html += '<button class="card folder press entry" style="--i:12" data-href="#/granths?all=1"><span class="ico">' + icon('library') + '</span><span class="grow"><h4>सभी ग्रन्थ एक सूची में</h4><small>' + S.granths.length + ' ग्रन्थ</small></span><span class="chev">' + icon('chev') + '</span></button>';
    return html + '</div>';
  }
  if (r === 'other') return head('अन्य', '', 'gold', 'library', true) + '<div class="list">' + granthsOf(sh.other).map(granthCard).join('') + '</div>';
  var rel = sh.tree.filter(function (x) { return x.id === r; })[0];
  if (!rel) return head('Granths', '', 'maroon', 'library', true) + '<div class="empty">यह भाग नहीं मिला</div>';
  if (!g) {
    return head(rel.title, rel.groups.length + ' भाग', 'maroon', 'library', true) + rel.groups.map(function (gr, i) {
      var link = gr.subgroups.length ? '#/granths?r=' + encodeURIComponent(r) + '&g=' + encodeURIComponent(gr.id) : '#/granths?r=' + encodeURIComponent(r) + '&g=' + encodeURIComponent(gr.id);
      return '<button class="card folder press entry" style="--i:' + Math.min(i + 1, 12) + '" data-href="' + link + '"><span class="ico">' + icon('folder') + '</span><span class="grow"><h4>' + esc(gr.title) + '</h4><small>' + countIn(gr) + ' ग्रन्थ</small></span><span class="chev">' + icon('chev') + '</span></button>';
    }).join('');
  }
  var grp = rel.groups.filter(function (x) { return x.id === g; })[0];
  if (!grp) return head(rel.title, '', 'maroon', 'library', true) + '<div class="empty">यह भाग नहीं मिला</div>';
  if (grp.subgroups.length && !s) {
    var out = head(grp.title, rel.title, 'maroon', 'library', true);
    if (grp.ids.length) out += '<div class="list">' + granthsOf(grp.ids).map(granthCard).join('') + '</div>';
    return out + grp.subgroups.map(function (sg, i) {
      return '<button class="card folder press entry" style="--i:' + Math.min(i + 1, 12) + '" data-href="#/granths?r=' + encodeURIComponent(r) + '&g=' + encodeURIComponent(g) + '&s=' + encodeURIComponent(sg.id) + '"><span class="ico">' + icon('folder') + '</span><span class="grow"><h4>' + esc(sg.title) + '</h4><small>' + granthsOf(sg.ids).length + ' ग्रन्थ</small></span><span class="chev">' + icon('chev') + '</span></button>';
    }).join('');
  }
  var leaf = s ? grp.subgroups.filter(function (x) { return x.id === s; })[0] : grp;
  if (!leaf) leaf = grp;
  var list = granthsOf(leaf.ids);
  return head(leaf.title, grp.title, 'maroon', 'library', true) + (list.length ? '<div class="grid">' + list.map(function (x, i) {
    return '<button class="card tile press entry" style="--i:' + Math.min(i, 12) + '" data-href="#/pramans?granth=' + esc(x.id) + '">' + (x.imagePath ? '<img loading="lazy" src="' + esc(mediaUrl(x.imagePath)) + '" alt="">' : '<div class="ph">' + esc(x.title.charAt(0)) + '</div>') + '<h4>' + esc(x.title) + '</h4><small>' + (S.pramansByGranth[x.id] || []).length + ' प्रमाण</small></button>';
  }).join('') + '</div>' : '<div class="empty">अभी खाली है</div>');
};
function bindGranths() {
  var q = $('#q'); if (!q) return;
  var glist = $('#glist'), gs = $('#gsearch'), folders = $('#folders');
  function draw() {
    var s = norm(q.value);
    var arr = S.granths.filter(function (g) { return !s || norm(g.title).indexOf(s) >= 0 || norm(g.author).indexOf(s) >= 0; });
    var target = glist || gs;
    if (gs) { gs.hidden = !s; folders.hidden = !!s; }
    target.innerHTML = arr.length ? arr.map(granthCard).join('') : '<div class="empty">कुछ नहीं मिला</div>';
  }
  q.addEventListener('input', draw);
  if (glist) draw();
}

V.pramans = function () {
  var p = S.route.params;
  if (p.get('id')) return pramanDetail(p.get('id'));
  if (!S.pramans.length) return head('प्रमाण', '', 'gold', 'image') + loading();
  var topic = p.get('topic'), granth = p.get('granth');
  if (topic) {
    var t = S.topicById[topic];
    var arr = S.pramansByTopic[topic] || [];
    return head(t ? t.title : 'विषय', arr.length + ' प्रमाण', 'saffron', 'list', true) + (t && t.description ? '<div class="card note"><p>' + esc(t.description) + '</p></div>' : '') + '<div class="list">' + (arr.map(pramanRow).join('') || '<div class="empty">अभी खाली है</div>') + '</div>';
  }
  if (granth) {
    var g = S.granthById[granth];
    var arr2 = S.pramansByGranth[granth] || [];
    var h = head(g ? g.title : 'ग्रन्थ', (g && g.author ? g.author.trim() + ' · ' : '') + arr2.length + ' प्रमाण', 'maroon', 'library', true);
    if (g) {
      h += '<div class="actions" style="margin:0 0 12px">';
      if (g.imagePath) h += '<button class="btn small" data-lightbox="' + esc(mediaUrl(g.imagePath)) + '">' + icon('image') + 'कवर</button>';
      if (g.granthURL) h += '<button class="btn small" data-doc="' + esc(g.granthURL) + '" data-title="' + esc(g.title) + '">' + icon('book') + 'मूल ग्रन्थ खोलें</button>';
      h += '<button class="btn small" data-pdf-granth="' + esc(granth) + '">' + icon('download') + 'PDF बनाएं</button>';
      if (g.granthURL || arr2.length) h += '<button class="btn small" data-go="highlighter">' + icon('highlighter') + 'Highlight PDF</button>';
      h += '</div>';
    }
    return h + '<div class="list">' + (arr2.map(pramanRow).join('') || '<div class="empty">अभी खाली है</div>') + '</div>';
  }
  return head('प्रमाण', S.pramans.length + ' प्रमाण', 'gold', 'image') + searchBox('प्रमाण, ग्रन्थ या विषय खोजें…', 'q') + '<div class="list" id="plist"></div>';
};
function bindPramans() {
  var list = $('#plist'), q = $('#q'); if (!list) return;
  var shown = 40;
  function draw(reset) {
    if (reset) shown = 40;
    var s = norm(q.value);
    var arr = S.pramans.filter(function (p) { return !s || norm(p.title).indexOf(s) >= 0 || norm(p.description).indexOf(s) >= 0 || norm(p.granth_title).indexOf(s) >= 0 || norm(p.topic_title).indexOf(s) >= 0; });
    list.innerHTML = (arr.slice(0, shown).map(pramanRow).join('') || '<div class="empty">कुछ नहीं मिला</div>') + (arr.length > shown ? '<button class="btn" id="more" style="justify-self:center">और दिखाएँ (' + (arr.length - shown) + ')</button>' : '');
    var more = $('#more'); if (more) more.addEventListener('click', function () { shown += 40; draw(); });
  }
  q.addEventListener('input', function () { draw(true); }); draw(true);
}

function shareLink(p) { return location.origin + location.pathname.replace(/index\.html$/, '') + '?id=' + encodeURIComponent(p.id); }

function pramanDetail(id) {
  if (!S.pramans.length) return head('प्रमाण', '', 'gold', 'image', true) + loading();
  var p = S.pramanById[id];
  if (!p) return head('प्रमाण', '', 'gold', 'image', true) + '<div class="empty">यह प्रमाण नहीं मिला (id ' + esc(id) + ')</div>';
  track('praman_open', id);
  var h = '<div class="detail">';
  h += '<div class="page-head entry"><button class="back-btn" data-back aria-label="वापस">' + icon('back') + '</button><div><h2 style="font-size:22px">प्रमाण</h2><p>#' + esc(p.id) + '</p></div></div>';
  if (p.image_path) h += '<img class="detail-img entry" style="--i:1" src="' + esc(mediaUrl(p.image_path)) + '" alt="' + esc(p.title) + '" data-lightbox="' + esc(mediaUrl(p.image_path)) + '">';
  h += '<h3 class="entry" style="--i:2">' + esc(p.title) + '</h3><div class="meta entry" style="--i:2">';
  if (p.granth_title) h += '<button class="tag link" data-href="#/pramans?granth=' + esc(p.granth_id) + '">' + esc(p.granth_title) + '</button>';
  if (p.topic_title) h += '<button class="tag link" data-href="#/pramans?topic=' + esc(p.topic_id) + '">' + esc(p.topic_title) + '</button>';
  if (p.pageNumber && p.pageNumber !== '0') h += '<span class="tag">पेज ' + esc(p.pageNumber) + '</span>';
  h += '</div>';
  if (p.description) h += '<div class="text entry" style="--i:3" id="ptext">' + esc(p.description) + '</div>';
  if (p.youtube_url) h += '<div class="actions"><a class="btn small" target="_blank" rel="noopener" href="' + esc(p.youtube_url) + '">' + icon('youtube') + 'YouTube पर देखें</a></div>';
  h += '<div class="actions entry" style="--i:4">' +
    '<button class="btn small" data-copy>' + icon('copy') + 'कॉपी करें</button>' +
    '<button class="btn small" data-share="' + esc(p.id) + '">' + icon('share') + 'शेयर लिंक</button>' +
    '<button class="btn small primary" data-pdf-praman="' + esc(p.id) + '">' + icon('download') + 'PDF बनाएं</button>' +
    '</div></div>';
  return h;
}

/* bhakti, books, aarti */
V.bhakti = function () {
  var books = gurujiBooks();
  return head('भक्ति बोध', 'आरती और गुरुजी की पुस्तकें', 'saffron', 'flower', true) + '<div class="grid" style="grid-template-columns:repeat(2,1fr)">' +
    '<button class="card tile press entry" style="--i:1" data-go="aarti"><div class="ph" style="aspect-ratio:1">' + icon('music') + '</div><h4>आरती</h4><small>मंगलाचरण · दिन में 3 बार</small></button>' +
    '<button class="card tile press entry" style="--i:2" data-go="books"><div class="ph" style="aspect-ratio:1">' + icon('book') + '</div><h4>गुरुजी की पुस्तकें</h4><small>' + books.length + ' पुस्तकें</small></button></div>';
};
var COVERS = { 'gyan_ganga_hindi.pdf': 'gyanganga.jpg', 'jeene-ki-rah.pdf': 'jeenekirah.jpg', 'andh_shradha_khatra_e_jaan.pdf': 'andhshradha.jpg', 'gita_tera_gyan_amrit_full.pdf': 'gitateragyanamritfull.jpg', 'garima-gita-ki.pdf': 'garimagitaki.jpg', 'bhaktibodh_hindi_lts-1.pdf': 'bhaktibodhhindilts1.jpg', 'bhakti_se_bhagwan_tak.pdf': 'bhaktisebhagwantak.jpg', 'muktibodh.pdf': 'muktibodh.jpg', 'adhyatm-gyan-roopi-tob-ka-gola.pdf': 'adhyatmgyanroopitobkagola.jpg', 'kabir-bada-ya-krishna.pdf': 'kabirbadayakrishna.jpg', 'kabir-sagar-ka-sarlarth.pdf': 'kabirsagarkasarlarth.jpg', 'Dharti_Par_Avtar.pdf': 'dhartiparavtar.jpg', 'Dharti-Upar-Swarg.pdf': 'dhartiuparswarg.jpg', 'aag.pdf': 'aag.jpg', 'kkkr.pdf': 'kkkr.jpg' };
var BOOKS = [['ज्ञान गंगा', 'gyan_ganga_hindi.pdf'], ['जीने की राह', 'jeene-ki-rah.pdf'], ['अंध श्रद्धा भक्ति — खतरा-ए-जान', 'andh_shradha_khatra_e_jaan.pdf'], ['हिन्दू साहेबान! नहीं समझे गीता, वेद, पुराण', 'hindu-saheban-nahin-samjhe-gita-ved-puran_lts.pdf'], ['मुसलमान नहीं समझे ज्ञान कुरान', 'musalman-nahin-samjhe-gyan-quran.pdf'], ['गीता तेरा ज्ञान अमृत', 'gita_tera_gyan_amrit_full.pdf'], ['गहरी नज़र गीता में', 'gehri-nazar-gita-mein-full.pdf'], ['गरिमा गीता की', 'garima-gita-ki.pdf'], ['भक्ति बोध', 'bhaktibodh_hindi_lts-1.pdf'], ['भक्ति से भगवान तक', 'bhakti_se_bhagwan_tak.pdf'], ['मुक्ति बोध', 'muktibodh.pdf'], ['आध्यात्मिक ज्ञान गंगा', 'adhyatmik_gyan_ganga.pdf'], ['अध्यात्म ज्ञान रूपी तोप का गोला', 'adhyatm-gyan-roopi-tob-ka-gola.pdf'], ['सृष्टि रचना (विस्तृत)', 'Srishti_Rachna_Vistrit.pdf'], ['कबीर परमेश्वर', 'kabir-parmeshwar.pdf'], ['कबीर बड़ा या कृष्ण', 'kabir-bada-ya-krishna.pdf'], ['कबीर सागर का सरलार्थ', 'kabir-sagar-ka-sarlarth.pdf'], ['यथार्थ कबीर पंथ परिचय', 'yatharth_kabir_panth_parichay.pdf'], ['हिन्दू धर्म महान', 'hindu-dharam-mahan.pdf'], ['धरती पर अवतार', 'Dharti_Par_Avtar.pdf'], ['धरती ऊपर स्वर्ग', 'Dharti-Upar-Swarg.pdf'], ['सचखण्ड का संदेश', 'sachkhand_ka_sandesh.pdf'], ['अद्वितीय आध्यात्मिक ज्ञान', 'aag.pdf'], ['करौंथा काण्ड का रहस्य', 'kkkr.pdf'], ['बाइबल — भाग 1', 'babpart1.pdf'], ['बाइबल — भाग 2', 'babpart2.pdf']];
function gurujiBooks() {
  var sec = S.content && S.content.sections && S.content.sections.bhakti_bodh;
  var items = sec && sec.books && sec.books.length ? sec.books : null;
  if (items) return items.map(function (b) { var f = b.file || (b.id + '.pdf'); return { title: b.title, file: f, url: b.url || ('https://www.jagatgururampalji.org/' + f), cover: b.cover || '' }; });
  return BOOKS.map(function (b) { return { title: b[0], file: b[1], url: 'https://www.jagatgururampalji.org/' + b[1], cover: COVERS[b[1]] ? 'assets/brand/ebook/covers/' + COVERS[b[1]] : '' }; });
}
V.books = function () {
  var books = gurujiBooks();
  return head('गुरुजी की पुस्तकें', books.length + ' पुस्तकें', 'maroon', 'book', true) + '<div class="grid">' + books.map(function (b, i) {
    return '<button class="card tile press entry" style="--i:' + Math.min(i, 12) + '" data-doc="' + esc(b.url) + '" data-title="' + esc(b.title) + '" data-drive="1">' + (b.cover ? '<img loading="lazy" src="' + esc(b.cover) + '" alt="">' : '<div class="ph">' + esc(b.title.charAt(0)) + '</div>') + '<h4>' + esc(b.title) + '</h4></button>';
  }).join('') + '</div>';
};
V.aarti = function () {
  var sec = S.content && S.content.sections && S.content.sections.aarti;
  var items = (sec && sec.items) || [];
  var h = head('आरती', 'मंगलाचरण · दिन में 3 बार', 'saffron', 'music', true);
  var rows = items.filter(function (a) { return (a.file && a.file.url) || a.stream_url; }).map(function (a) {
    return '<div class="card audio-card entry"><span class="num" style="width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:var(--pill);color:var(--maroon)">' + icon('music') + '</span><div class="grow" style="flex:1"><b>' + esc(a.title) + '</b><audio controls preload="none" src="' + esc((a.file && a.file.url) || a.stream_url) + '"></audio></div></div>';
  });
  if (!rows.length) rows.push('<div class="card audio-card entry"><div style="flex:1"><b>मंगलाचरण</b><audio controls preload="none" src="assets/brand/aarti/manglacharan.m4a"></audio></div></div>');
  return h + rows.join('');
};

V.pdfs = function () {
  var sec = S.content && S.content.sections && S.content.sections.granth_pdfs;
  var items = (sec && sec.items) || [];
  var h = head('ग्रंथों की PDF', '', 'maroon', 'file', true);
  if (items.length) h += items.map(function (it, i) {
    var url = (it.file && it.file.url) || it.url || '';
    return '<button class="card row-card press entry" style="--i:' + i + ';margin-bottom:10px" data-doc="' + esc(url) + '" data-title="' + esc(it.title) + '"><span class="num">' + icon('file') + '</span><span class="grow"><h4>' + esc(it.title) + '</h4></span><span class="chev">' + icon('chev') + '</span></button>';
  }).join('');
  var withUrl = S.granths.filter(function (g) { return /^https?:/.test(g.granthURL || ''); });
  h += '<h3 class="section-title">मूल ग्रन्थ</h3><div class="list">' + (withUrl.map(function (g, i) {
    return '<button class="card row-card press entry" style="--i:' + Math.min(i, 12) + '" data-doc="' + esc(g.granthURL) + '" data-title="' + esc(g.title) + '">' + (g.imagePath ? '<img class="thumb" loading="lazy" src="' + esc(mediaUrl(g.imagePath)) + '" alt="">' : '<span class="num">' + icon('file') + '</span>') + '<span class="grow"><h4>' + esc(g.title) + '</h4><small>' + esc((g.author || '').trim()) + '</small></span><span class="chev">' + icon('chev') + '</span></button>';
  }).join('') || loading()) + '</div>';
  return h;
};

V.youtube = function () {
  var arr = S.pramans.filter(function (p) { return p.youtube_url; });
  return head('YouTube प्रमाण', arr.length + ' प्रमाण', 'maroon', 'youtube', true) + (S.pramans.length ? '<div class="list">' + (arr.map(pramanRow).join('') || '<div class="empty">अभी कोई YouTube प्रमाण नहीं है</div>') + '</div>' : loading());
};

V.highlighter = function () {
  return head('Highlight PDF', 'फ़ोटो या PDF पर हाइलाइट करें', 'saffron', 'highlighter', true) +
    '<div class="card note entry" style="--i:1"><p>Photo Highlighter इसी पेज के अंदर खुलता है। फ़ोटो या PDF चुनें, हाइलाइट करें और PDF सेव करें।</p><div class="actions"><button class="btn primary" id="hlOpen">' + icon('highlighter') + 'Highlight PDF खोलें</button></div></div>';
};
function bindHighlighter() { var b = $('#hlOpen'); if (b) b.addEventListener('click', function () { openViewer('Highlight PDF', 'highlighter/index.html', null, true); }); }

/* ---------------- document viewer ---------------- */
function frameUrl(url) {
  var m = /archive\.org\/(?:details|embed|download)\/([^\/?#]+)/.exec(url);
  if (m) return 'https://archive.org/embed/' + m[1];
  if (/\.pdf(\?|#|$)/i.test(url) || /workers\.dev\/content\/file\//.test(url)) return 'https://docs.google.com/gview?embedded=1&url=' + encodeURIComponent(url);
  return url;
}
var viewerEl = null;
function openViewer(title, src, original, local) {
  closeViewer();
  var v = document.createElement('div'); v.className = 'viewer';
  v.innerHTML = '<div class="viewer-bar"><button class="mast-btn" data-vclose aria-label="बंद">' + icon('back') + '</button><h3>' + esc(title) + '</h3>' +
    (original ? '<button class="mast-btn" data-openwith aria-label="इसके साथ खोलें" title="इसके साथ खोलें">' + icon('external') + '</button>' : '') + '</div>' +
    '<iframe src="' + esc(src) + '" allow="fullscreen" referrerpolicy="no-referrer-when-downgrade" title="' + esc(title) + '"></iframe>';
  document.body.appendChild(v); viewerEl = v;
  v.querySelector('[data-vclose]').addEventListener('click', closeViewer);
  var ow = v.querySelector('[data-openwith]');
  if (ow) ow.addEventListener('click', function () { openWithSheet({ title: title, url: original }); });
  history.pushState({ viewer: 1 }, '');
}
function closeViewer() { if (viewerEl) { viewerEl.remove(); viewerEl = null; } }
window.addEventListener('popstate', function () { if (viewerEl) closeViewer(); if (!$('#overlay').hidden && overlayFromHistory) closeSheet(true); S.depth = Math.max(0, S.depth - 1); });

function openLightbox(src) {
  closeViewer();
  var v = document.createElement('div'); v.className = 'viewer';
  v.innerHTML = '<div class="viewer-bar"><button class="mast-btn" data-vclose aria-label="बंद">' + icon('back') + '</button><h3>प्रमाण</h3></div><div class="lightbox"><img src="' + esc(src) + '" alt=""></div>';
  document.body.appendChild(v); viewerEl = v;
  var img = v.querySelector('img'), z = 1;
  img.addEventListener('click', function () { z = z === 1 ? 2.2 : 1; img.style.transform = 'scale(' + z + ')'; });
  v.querySelector('[data-vclose]').addEventListener('click', closeViewer);
  history.pushState({ viewer: 1 }, '');
}

document.addEventListener('click', function (e) {
  var d = e.target.closest('[data-doc]');
  if (d) { var url = d.getAttribute('data-doc'); if (!url) { toast('लिंक उपलब्ध नहीं है'); return; } openViewer(d.getAttribute('data-title') || 'PDF', frameUrl(url), url); return; }
  var l = e.target.closest('[data-lightbox]');
  if (l) openLightbox(l.getAttribute('data-lightbox'));
});

/* ---------------- sheets ---------------- */
var overlayFromHistory = false;
function sheet(html, center) {
  var o = $('#overlay');
  o.className = 'overlay' + (center ? ' center' : '');
  o.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
  o.hidden = false;
  o.onclick = function (e) { if (e.target === o) closeSheet(); };
  return o.firstChild;
}
function closeSheet(fromPop) { var o = $('#overlay'); if (o.hidden) return; o.hidden = true; o.innerHTML = ''; overlayFromHistory = false; }
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeSheet(); if (viewerEl) closeViewer(); } });

/* "Open with" chooser (Android-style) for PDFs and books */
function openWithSheet(f) {
  var isBlob = !!f.blob;
  var html = '<h3>इसके साथ खोलें</h3><p class="sub">' + esc(f.title || '') + '</p>';
  html += '<button class="choice" data-ow="app"><span class="ico">' + icon('book') + '</span><span><b>ऐप में देखें</b><small>इसी पेज पर</small></span></button>';
  html += '<button class="choice" data-ow="browser"><span class="ico">' + icon('external') + '</span><span><b>ब्राउज़र में खोलें</b><small>नए टैब में PDF व्यूअर</small></span></button>';
  html += '<button class="choice" data-ow="drive"><span class="ico">' + icon('drive') + '</span><span><b>Google Drive</b><small>' + (isBlob ? 'Drive में सेव करके खोलें' : 'Google Docs viewer से Drive में') + '</small></span></button>';
  if (isBlob && navigator.canShare) html += '<button class="choice" data-ow="share"><span class="ico">' + icon('share') + '</span><span><b>फ़ोन के ऐप में खोलें</b><small>Drive, PDF रीडर आदि चुनें</small></span></button>';
  html += '<div class="actions"><button class="btn" data-ow="cancel">रद्द करें</button></div>';
  var s = sheet(html);
  s.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ow]'); if (!b) return;
    var k = b.getAttribute('data-ow');
    closeSheet();
    var blobUrl = isBlob ? URL.createObjectURL(f.blob) : null;
    if (k === 'app') { if (!viewerEl) openViewer(f.title, isBlob ? blobUrl : frameUrl(f.url), isBlob ? null : f.url); }
    else if (k === 'browser') window.open(isBlob ? blobUrl : f.url, '_blank', 'noopener');
    else if (k === 'drive') {
      if (isBlob) {
        var file = new File([f.blob], (f.title || 'granth') + '.pdf', { type: 'application/pdf' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: f.title }).catch(function () {});
        else { downloadBlob(f.blob, file.name); window.open('https://drive.google.com/drive/my-drive', '_blank', 'noopener'); toast('PDF डाउनलोड हुई, Drive में अपलोड करके खोलें'); }
      } else window.open('https://drive.google.com/viewerng/viewer?url=' + encodeURIComponent(f.url), '_blank', 'noopener');
    } else if (k === 'share') {
      var fl = new File([f.blob], (f.title || 'file'), { type: f.blob.type });
      navigator.share({ files: [fl], title: f.title }).catch(function () {});
    }
  });
}
function downloadBlob(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }

/* ---------------- App Album (IndexedDB) ---------------- */
function idb() {
  return new Promise(function (res, rej) {
    var r = indexedDB.open('granth-album', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('files', { keyPath: 'id' }); };
    r.onsuccess = function () { res(r.result); };
    r.onerror = function () { rej(r.error); };
  });
}
function idbAll() { return idb().then(function (db) { return new Promise(function (res) { var q = db.transaction('files').objectStore('files').getAll(); q.onsuccess = function () { res(q.result || []); }; q.onerror = function () { res([]); }; }); }); }
function idbPut(v) { return idb().then(function (db) { return new Promise(function (res, rej) { var tx = db.transaction('files', 'readwrite'); tx.objectStore('files').put(v); tx.oncomplete = res; tx.onerror = function () { rej(tx.error); }; }); }); }
function idbDel(id) { return idb().then(function (db) { return new Promise(function (res) { var tx = db.transaction('files', 'readwrite'); tx.objectStore('files').delete(id); tx.oncomplete = res; }); }); }

V.gallery = function () {
  return head('App Album', 'सेव की हुई PDF और तस्वीरें', 'gold', 'image', true) +
    '<div class="actions" style="margin:0 0 12px"><label class="btn primary">' + icon('plus') + 'फ़ाइल जोड़ें<input type="file" id="albumAdd" accept="application/pdf,image/*" multiple hidden></label>' +
    '<button class="btn" data-go="highlighter">' + icon('highlighter') + 'Highlight PDF</button></div><div class="album-grid" id="album"></div>';
};
function bindGallery() {
  var box = $('#album'); if (!box) return;
  function draw() {
    idbAll().then(function (items) {
      items.sort(function (a, b) { return b.at - a.at; });
      box.innerHTML = items.length ? items.map(function (it, i) {
        var prev = it.thumb ? '<img src="' + it.thumb + '" alt="">' : (it.type.indexOf('image/') === 0 ? '<img src="' + URL.createObjectURL(it.blob) + '" alt="">' : '<span style="font-family:var(--display);font-size:22px">PDF</span>');
        return '<div class="card album-item entry" style="--i:' + Math.min(i, 12) + '"><button class="ph" style="width:100%;border:0" data-album-open="' + esc(it.id) + '">' + prev + '</button><h4>' + esc(it.name) + '</h4><div class="actions"><button class="btn small" data-album-open="' + esc(it.id) + '">खोलें</button><button class="btn small" data-album-share="' + esc(it.id) + '" aria-label="शेयर">' + icon('share') + '</button><button class="btn small" data-album-del="' + esc(it.id) + '" aria-label="हटाएँ">' + icon('trash') + '</button></div></div>';
      }).join('') : '<div class="empty" style="grid-column:1/-1">अभी कोई फ़ाइल नहीं है। "फ़ाइल जोड़ें" से PDF या फ़ोटो रखें, या बनाई हुई PDF यहाँ सेव करें।</div>';
      box._items = items;
    });
  }
  draw();
  $('#albumAdd').addEventListener('change', function () {
    var files = Array.prototype.slice.call(this.files);
    Promise.all(files.map(function (f) { return idbPut({ id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), name: f.name, type: f.type || 'application/octet-stream', blob: f, at: Date.now() }); })).then(function () { toast('App Album में सेव हो गया'); draw(); });
  });
  box.addEventListener('click', function (e) {
    var o = e.target.closest('[data-album-open]'), d = e.target.closest('[data-album-del]'), shb = e.target.closest('[data-album-share]');
    if (shb) { var sit = items.filter(function (x) { return x.id === shb.getAttribute('data-album-share'); })[0]; if (sit) shareAlbumItem(sit); return; }
    var items = box._items || [];
    if (d) { idbDel(d.getAttribute('data-album-del')).then(draw); return; }
    if (!o) return;
    var it = items.filter(function (x) { return x.id === o.getAttribute('data-album-open'); })[0]; if (!it) return;
    if (it.type.indexOf('image/') === 0) { openLightbox(URL.createObjectURL(it.blob)); return; }
    openWithSheet({ title: it.name.replace(/\.pdf$/i, ''), blob: it.blob });
  });
}

/* ---------------- counter ---------------- */
var clickAudio = null;
function openCounter() {
  var dark = true;
  var sec = S.content && S.content.sections && S.content.sections.counter_images;
  var mode = sec && sec.settings && sec.settings.theme_mode;
  if (mode === 'light') dark = false;
  var img = 'assets/brand/counter/hero.png';
  if (sec && sec.items && sec.items[0] && sec.items[0].image && sec.items[0].image.url) img = sec.items[0].image.url;
  var count = num(lsGet('granth-counter', 0));
  var sound = lsGet('granth-counter-sound', true);
  var c = document.createElement('div'); c.className = 'counter' + (dark ? ' dark' : '');
  c.innerHTML = '<div class="counter-bar"><button data-cback aria-label="वापस">' + icon('back') + '</button><h2>Counter</h2></div>' +
    '<div class="counter-tools"><button data-creset aria-label="रीसेट">' + icon('reset') + '</button><div class="counter-num" id="cnum">' + count + '</div><button data-csound aria-label="आवाज़">' + icon(sound ? 'volume' : 'mute') + '</button></div>' +
    '<div class="counter-board" id="cboard"><img src="' + esc(img) + '" alt="काउंटर" onerror="this.src=\'assets/brand/counter/hero.png\'"></div>';
  document.body.appendChild(c);
  if (!clickAudio) { clickAudio = new Audio('assets/brand/counter/click.wav'); clickAudio.preload = 'auto'; }
  var numEl = c.querySelector('#cnum');
  c.querySelector('#cboard').addEventListener('pointerdown', function (e) {
    count++; lsSet('granth-counter', count); numEl.textContent = count;
    numEl.classList.remove('bump'); void numEl.offsetWidth; numEl.classList.add('bump');
    var r = document.createElement('span'); r.className = 'ripple';
    var b = this.getBoundingClientRect(); r.style.left = (e.clientX - b.left) + 'px'; r.style.top = (e.clientY - b.top) + 'px'; this.appendChild(r); setTimeout(function () { r.remove(); }, 520);
    if (sound) { try { var a = clickAudio.cloneNode(); a.play().catch(function () {}); } catch (x) {} }
    if (navigator.vibrate) navigator.vibrate(10);
  });
  c.querySelector('[data-creset]').addEventListener('click', function () { count = 0; lsSet('granth-counter', 0); numEl.textContent = 0; });
  c.querySelector('[data-csound]').addEventListener('click', function () { sound = !sound; lsSet('granth-counter-sound', sound); this.innerHTML = icon(sound ? 'volume' : 'mute'); });
  c.querySelector('[data-cback]').addEventListener('click', function () { c.remove(); });
}

/* ---------------- Tatv AI ---------------- */
var chat = lsGet('granth-chat', []);
V.ai = function () {
  var sugg = ((S.content && S.content.sections && S.content.sections.ai_suggestions && S.content.sections.ai_suggestions.items) || []).slice(0, 6);
  var h = head('तत्त्व AI', 'ग्रंथों के प्रमाण के साथ जवाब', 'saffron', 'sparkles');
  h += '<div class="ai-tools entry" id="aiTools" style="--i:1"><button type="button" class="chip" data-quiz-start>' + icon('help') + ' ज्ञान चर्चा</button></div>';
  if (!chat.length && sugg.length) h += '<div class="sugg entry" style="--i:1">' + sugg.map(function (s) { return '<button class="chip" data-sugg="' + esc(s.title) + '">' + esc(s.title) + '</button>'; }).join('') + '</div>';
  h += '<div class="chat" id="chat">' + chat.map(msgHtml).join('') + (chat.length ? '' : '<div class="msg bot">सत साहेब जी 🙏 कोई भी प्रश्न पूछें, मैं ग्रंथों के प्रमाण के साथ जवाब दूँगा।</div>') + '</div>';
  h += '<form class="composer" id="composer"><textarea id="ask" rows="1" placeholder="अपना प्रश्न लिखें…"></textarea><button type="submit" aria-label="भेजें">' + icon('send') + '</button></form>';
  if (chat.length) h += '<div class="actions"><button class="btn small" id="chatClear">बातचीत साफ़ करें</button></div>';
  return h;
};
function msgHtml(m) {
  if (m.role === 'user') return '<div class="msg user">' + esc(m.text) + '</div>';
  var h = '<div class="msg bot">' + esc(m.text);
  var refs = (m.refs || []).filter(function (r) { return r.type === 'praman' || r.type === 'topic' || r.type === 'granth'; });
  if (refs.length) h += '<div class="refs">' + refs.map(function (r) {
    var route = r.type === 'praman' ? '#/pramans?id=' : r.type === 'topic' ? '#/pramans?topic=' : '#/pramans?granth=';
    var sub = r.type === 'praman' ? [r.granth, r.topic].filter(Boolean).join(' · ') : (r.type === 'topic' ? 'विषय' : 'ग्रन्थ');
    return '<button class="ref-card press" data-href="' + route + esc(r.id) + '"><span class="grow"><b>' + esc(r.title || ('#' + r.id)) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span><span class="open-btn">खोलें' + icon('chev') + '</span></button>';
  }).join('') + '</div>';
  var src = (m.sources || []).filter(function (s) { return s.url; }).slice(0, 4);
  if (src.length) h += '<div class="refs">' + src.map(function (s) { return '<a class="ref-card" target="_blank" rel="noopener" href="' + esc(s.url) + '"><span class="grow"><b>' + esc(s.title || s.book || s.url) + '</b><small>वेब स्रोत</small></span><span class="open-btn">खोलें' + icon('external') + '</span></a>'; }).join('') + '</div>';
  return h + '</div>';
}
function bindAi() {
  var form = $('#composer'); if (!form) return;
  var box = $('#chat'), ta = $('#ask');
  function scrollDown() { window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }
  function ask(q) {
    q = (q || '').trim(); if (!q) return;
    chat.push({ role: 'user', text: q }); lsSet('granth-chat', chat.slice(-40));
    box.insertAdjacentHTML('beforeend', msgHtml({ role: 'user', text: q }));
    var pend = document.createElement('div'); pend.className = 'msg bot'; pend.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; box.appendChild(pend);
    scrollDown();
    var history = chat.slice(0, -1).slice(-8).map(function (m) { return { role: m.role === 'user' ? 'user' : 'assistant', text: m.text.slice(0, 1500) }; });
    var body = { question: q.slice(0, 1000), history: history, app_version: APP_VERSION, iid: iid() };
    var tok = Auth.idToken;
    var send = function () {
      if (tok) body.id_token = tok;
      return fetch(AI + '/ask', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Granth-Client': 'granth-app-1' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; }); });
    };
    (Auth.user ? Auth.token().then(function (t) { tok = t; }) : Promise.resolve()).then(send).then(function (res) {
      pend.remove();
      var m;
      if (res.status === 200 && res.j && typeof res.j.answer === 'string' && res.j.answer.trim()) {
        var refs = res.j.refs || [];
        if (!refs.length && Array.isArray(res.j.cited)) refs = res.j.cited.map(function (id) { var p = S.pramanById[id]; return { type: 'praman', id: id, title: p ? p.title : ('प्रमाण #' + id), granth: p ? p.granth_title : '', topic: p ? p.topic_title : '' }; });
        m = { role: 'bot', text: res.j.answer.trim(), refs: refs, sources: res.j.sources || [] };
      } else if (res.status === 429) m = { role: 'bot', text: 'अभी बहुत सारे प्रश्न आ रहे हैं, थोड़ी देर बाद फिर पूछें।' };
      else m = { role: 'bot', text: 'अभी जवाब नहीं मिल सका, कृपया फिर कोशिश करें।' };
      chat.push(m); lsSet('granth-chat', chat.slice(-40));
      box.insertAdjacentHTML('beforeend', msgHtml(m)); scrollDown();
      track('ai_ask');
    }).catch(function () { pend.remove(); var m = { role: 'bot', text: 'इंटरनेट नहीं मिल रहा, कनेक्शन जाँचकर फिर पूछें।' }; box.insertAdjacentHTML('beforeend', msgHtml(m)); });
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); var q = ta.value; ta.value = ''; ask(q); });
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
  $$('[data-sugg]').forEach(function (b) { b.addEventListener('click', function () { ask(b.getAttribute('data-sugg')); }); });
  var clr = $('#chatClear'); if (clr) clr.addEventListener('click', function () { chat = []; lsSet('granth-chat', chat); render(); });
}

/* ---------------- feedback ---------------- */
V.feedback = function () {
  var d = lsGet('granth-feedback-draft', {});
  return head('फ़ीडबैक', 'अपनी राय या समस्या भेजें', 'maroon', 'message', true) +
    '<form class="card note entry" style="--i:1" id="fbForm"><label class="field"><span>नाम</span><input name="name" maxlength="80" value="' + esc(d.name || (Auth.user && Auth.user.displayName) || '') + '"></label>' +
    '<label class="field"><span>आपका संदेश *</span><textarea name="message" maxlength="2000" required>' + esc(d.message || '') + '</textarea></label>' +
    '<div class="field"><span>रेटिंग</span><div class="seg" id="rating">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-rate="' + n + '"' + ((d.rating || 5) === n ? ' class="on"' : '') + '>' + n + '</button>'; }).join('') + '</div></div>' +
    '<label class="field"><span>फ़ोटो (ज़रूरी नहीं)</span><input type="file" name="image" accept="image/*"></label>' +
    '<div class="actions"><button class="btn primary" type="submit" id="fbSend">' + icon('send') + 'भेजें</button></div><p class="sub" id="fbMsg" style="margin-top:8px;color:var(--muted)"></p></form>' +
    '<h3 class="section-title">मेरे फ़ीडबैक और जवाब</h3><div id="fbMine" class="entry" style="--i:2"></div>';
};
function bindFeedback() {
  var f = $('#fbForm'); if (!f) return;
  var rating = (lsGet('granth-feedback-draft', {}).rating) || 5;
  $('#rating').addEventListener('click', function (e) { var b = e.target.closest('[data-rate]'); if (!b) return; rating = num(b.getAttribute('data-rate')); $$('[data-rate]').forEach(function (x) { x.classList.toggle('on', x === b); }); });
  f.addEventListener('input', function () { lsSet('granth-feedback-draft', { name: f.name.value, message: f.message.value, rating: rating }); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = f.message.value.trim(); if (!msg) { toast('संदेश लिखें'); return; }
    var fd = new FormData();
    if (f.name.value.trim()) fd.append('name', f.name.value.trim());
    fd.append('message', msg); fd.append('rating', String(rating)); fd.append('app_version', APP_VERSION + ' web-html');
    if (Auth.user) fd.append('uid', Auth.user.uid);
    if (f.image.files[0]) fd.append('image', f.image.files[0], f.image.files[0].name);
    var btn = $('#fbSend'); btn.disabled = true; $('#fbMsg').textContent = 'भेजा जा रहा है…';
    (Auth.user ? Auth.token() : Promise.resolve(null)).then(function (tok) {
      return fetch(ADMIN + '/feedback', { method: 'POST', body: fd, headers: appKeyHeaders(tok ? { Authorization: 'Bearer ' + tok } : {}) });
    }).then(function (r) {
      btn.disabled = false;
      if (r.ok) { $('#fbMsg').textContent = 'धन्यवाद! आपका फ़ीडबैक भेज दिया गया।'; f.message.value = ''; lsSet('granth-feedback-draft', {}); loadMyFeedback(); }
      else $('#fbMsg').textContent = r.status === 429 ? 'बहुत बार भेजा गया, थोड़ी देर बाद कोशिश करें।' : 'भेज नहीं सके (' + r.status + ')। ड्राफ़्ट सुरक्षित है।';
    }).catch(function () { btn.disabled = false; $('#fbMsg').textContent = 'सर्वर उपलब्ध नहीं, ड्राफ़्ट सुरक्षित है।'; });
  });
  loadMyFeedback();
}
function loadMyFeedback() {
  var box = $('#fbMine'); if (!box) return;
  if (!Auth.user) { box.innerHTML = '<div class="card note"><p>एडमिन का जवाब देखने के लिए Google से लॉगिन करें।</p><div class="actions"><button class="btn small" data-go="account">लॉगिन</button></div></div>'; return; }
  box.innerHTML = '<div class="skel"></div>';
  Auth.token().then(function (tok) { return fetch(ADMIN + '/feedback/my?include_seen=1&limit=20', { headers: appKeyHeaders({ Authorization: 'Bearer ' + tok }) }); })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (j) {
      var items = j.items || j.feedback || j.data || [];
      box.innerHTML = items.length ? items.map(function (it) {
        var reply = it.admin_reply || it.reply || (it.replies && it.replies[0] && (it.replies[0].message || it.replies[0].text));
        return '<div class="card note"><small style="color:var(--muted)">' + esc(it.created_at || '') + '</small><p>' + esc(it.message || '') + '</p>' + (reply ? '<div class="reply"><b>एडमिन का जवाब:</b> ' + esc(typeof reply === 'string' ? reply : JSON.stringify(reply)) + '</div>' : '<small style="color:var(--muted)">अभी जवाब नहीं आया</small>') + '</div>';
      }).join('') : '<div class="empty">अभी कोई फ़ीडबैक नहीं भेजा गया</div>';
    }).catch(function () { box.innerHTML = '<div class="empty">जवाब अभी नहीं देख सके</div>'; });
}

/* ---------------- auth + profile ---------------- */
// X-App-Key: Flutter sends it only when APP_KEY is compiled in (default empty = header omitted).
var APP_KEY = 'gak_ff853bccc0e8d708c67fb441bf92d4dc56d4a60166e4701d0c96be821b206e26';
function appKeyHeaders(h) { h = h || {}; if (APP_KEY) h['X-App-Key'] = APP_KEY; return h; }
function profileHeaders(tok, json) { var h = { Authorization: 'Bearer ' + tok }; if (json) h['Content-Type'] = 'application/json'; return appKeyHeaders(h); }
var Auth = { user: null, ready: false, idToken: null, fb: null, loading: null };
function loadFirebase() {
  if (Auth.loading) return Auth.loading;
  function script(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  Auth.loading = script('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js')
    .then(function () { return script('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js'); })
    .then(function () {
      firebase.initializeApp(FB_CONFIG);
      Auth.fb = firebase.auth();
      return new Promise(function (res) {
        Auth.fb.onAuthStateChanged(function (u) { Auth.user = u; Auth.ready = true; updateAvatar(); res(u); if (u) afterSignIn(); else renderGate(); if (S.route && (S.route.name === 'account' || S.route.name === 'feedback')) render(); });
      });
    }).catch(function () { Auth.ready = true; renderGate(); });
  return Auth.loading;
}
Auth.token = function () { return Auth.user ? Auth.user.getIdToken().then(function (t) { Auth.idToken = t; return t; }) : Promise.resolve(null); };
function updateAvatar() {
  var t = $('#avatarText'), img = $('#avatarImg');
  if (Auth.user && Auth.user.photoURL) { img.src = Auth.user.photoURL; img.hidden = false; t.hidden = true; img.referrerPolicy = 'no-referrer'; }
  else { img.hidden = true; t.hidden = false; t.textContent = Auth.user ? (Auth.user.displayName || Auth.user.email || 'G').charAt(0).toUpperCase() : 'G'; }
}
function signIn() {
  return loadFirebase().then(function () {
    if (!Auth.fb) throw new Error('firebase');
    var p = new firebase.auth.GoogleAuthProvider();
    return Auth.fb.signInWithPopup(p).catch(function (e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return Auth.fb.signInWithRedirect(p);
      throw e;
    });
  }).catch(function (e) {
    var code = e && e.code || '';
    toast(code === 'auth/unauthorized-domain' ? 'इस डोमेन पर Google लॉगिन अभी चालू नहीं है' : code === 'auth/popup-closed-by-user' ? 'लॉगिन रद्द हुआ' : 'लॉगिन नहीं हो सका');
  });
}
function loginRequired() { return !!(S.config && S.config.ui && S.config.ui.login_required === true); }
function renderGate() {
  var old = $('#loginGate');
  var need = Auth.ready && !Auth.user && (loginRequired() || !lsGet('granth-login-skipped', false));
  if (!need) { if (old) old.remove(); return; }
  if (old) { var sk = $('#gateSkip', old); if (sk) sk.hidden = loginRequired(); return; }
  var g = document.createElement('div'); g.className = 'login-gate'; g.id = 'loginGate';
  g.innerHTML = '<div class="login-card"><img class="logo" src="icons/Icon-192.png" alt=""><h2>ग्रंथ प्रबंधन</h2><p>सत साहेब जी 🙏 आगे बढ़ने के लिए Google से लॉगिन करें</p>' +
    '<button class="g-btn" id="gateLogin"><svg viewBox="0 0 48 48" style="stroke:none;width:20px;height:20px"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.6A14.5 14.5 0 0 1 9.7 24c0-1.6.3-3.1.8-4.6l-7.9-6.2A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.3 0 11.6-2.1 15.5-5.7l-7.6-5.9c-2.1 1.4-4.8 2.3-7.9 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z"/></svg>Google से लॉगिन करें</button>' +
    '<div class="actions" style="justify-content:center"><button class="btn small" id="gateSkip"' + (loginRequired() ? ' hidden' : '') + '>बाद में</button></div></div>';
  document.body.appendChild(g);
  $('#gateLogin').addEventListener('click', signIn);
  $('#gateSkip').addEventListener('click', function () { lsSet('granth-login-skipped', true); g.remove(); });
}

var Profile = { data: null, checked: false };
function afterSignIn() {
  renderGate();
  checkUserMessages();
  if (Profile.checked) return;
  Profile.checked = true;
  Auth.token().then(function (tok) { return fetch(ADMIN + '/user/profile', { headers: profileHeaders(tok, false) }); })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j) return;
      Profile.data = j.profile || null;
      if (!j.completed) openProfile(false);
    }).catch(function () {});
}
function openProfile(edit) {
  var p = Profile.data || {};
  var u = Auth.user || {};
  var parts = String(u.displayName || '').trim().split(/\s+/);
  var st = { name: p.name || parts[0] || '', surname: p.surname || parts.slice(1).join(' ') || '', mobile: p.mobile || '', age: num(p.age) || 25, country: p.country || 'India', state: p.state || '', district: p.district || '', city: p.city || '' };
  var html = '<h3>' + (edit ? 'प्रोफ़ाइल संपादित करें' : 'अपनी जानकारी भरें') + '</h3><p class="sub">' + (edit ? 'अपनी जानकारी कभी भी अपडेट करें।' : 'आपका स्वागत है! एक बार अपनी जानकारी भर दें।') + '</p>' +
    '<form id="pfForm"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="field"><span>नाम *</span><input name="name" value="' + esc(st.name) + '" placeholder="गौतम"></label><label class="field"><span>उपनाम *</span><input name="surname" value="' + esc(st.surname) + '" placeholder="चौबे"></label></div>' +
    '<label class="field"><span>मोबाइल नंबर *</span><input name="mobile" inputmode="tel" maxlength="15" value="' + esc(st.mobile) + '"></label>' +
    '<div class="field"><span>उम्र</span><div class="age-row"><b id="ageVal">' + st.age + '</b><span>वर्ष</span></div><input type="range" id="age" min="5" max="' + (st.age > 100 ? 120 : 100) + '" value="' + st.age + '"></div>' +
    '<div class="field"><span>देश *</span><button type="button" class="picker-btn" id="pkCountry"></button></div>' +
    '<div class="field" id="stateWrap"><span>राज्य *</span><button type="button" class="picker-btn" id="pkState"></button></div>' +
    '<div class="field" id="cityWrap"><span>शहर / ज़िला *</span><button type="button" class="picker-btn" id="pkCity"></button></div>' +
    '<div id="otherWrap"></div>' +
    '<p id="pfMsg" style="color:var(--maroon);font-size:14px"></p>' +
    '<div class="actions"><button class="btn primary" type="submit">सहेजें</button>' + (edit ? '<button class="btn" type="button" data-pfclose>रद्द करें</button>' : '') + '</div></form>';
  var s = sheet(html, true);
  var f = $('#pfForm', s);
  function label() {
    var c = $('#pkCountry', s), stt = $('#pkState', s), ct = $('#pkCity', s);
    c.textContent = st.country || 'देश चुनें'; c.classList.toggle('placeholder', !st.country);
    var india = st.country === 'India';
    $('#stateWrap', s).hidden = !india; $('#cityWrap', s).hidden = !india;
    stt.textContent = st.state || 'राज्य चुनें'; stt.classList.toggle('placeholder', !st.state);
    ct.textContent = st.city ? (st.district && st.district !== st.city ? st.city + ' · ' + st.district : st.city) : (st.state ? 'शहर / ज़िला चुनें' : 'पहले राज्य चुनें'); ct.classList.toggle('placeholder', !st.city);
  }
  label();
  $('#age', s).addEventListener('input', function () { st.age = num(this.value); $('#ageVal', s).textContent = st.age; });
  function pick(title, options, current, cb) {
    var html = '<h3>' + esc(title) + '</h3><div class="search">' + icon('search') + '<input id="pkQ" type="search" placeholder="खोजें…"></div><div class="pick-list" id="pkList"></div><div class="actions"><button class="btn" data-pkback>वापस</button></div>';
    var prev = s.innerHTML;
    s.innerHTML = html;
    function draw() {
      var q = norm($('#pkQ', s).value);
      $('#pkList', s).innerHTML = options.filter(function (o) { return !q || norm(o[0]).indexOf(q) >= 0 || norm(o[1]).indexOf(q) >= 0; }).map(function (o) { return '<button type="button" data-pk="' + esc(o[0]) + '"' + (o[0] === current ? ' class="on"' : '') + '>' + esc(o[0]) + ' <small style="color:var(--muted)">' + esc(o[1]) + '</small></button>'; }).join('') + '<button type="button" data-pk="__other__">अन्य (Other)</button>';
    }
    $('#pkQ', s).addEventListener('input', draw); draw();
    s.onclick = function (e) {
      var b = e.target.closest('[data-pk]');
      if (b) { var v = b.getAttribute('data-pk'); s.innerHTML = prev; rebind(); cb(v); return; }
      if (e.target.closest('[data-pkback]')) { s.innerHTML = prev; rebind(); }
    };
  }
  function rebind() {
    // After the picker closes the form is re-created; restore typed values and listeners.
    f = $('#pfForm', s);
    f.name.value = st.name; f.surname.value = st.surname; f.mobile.value = st.mobile;
    label(); wire();
  }
  function saveTyped() { st.name = f.name.value; st.surname = f.surname.value; st.mobile = f.mobile.value; }
  function wire() {
    $('#age', s).addEventListener('input', function () { st.age = num(this.value); $('#ageVal', s).textContent = st.age; });
    $('#pkCountry', s).addEventListener('click', function () { saveTyped(); pick('देश चुनें', window.GRANTH_COUNTRIES || [], st.country, function (v) { st.country = v === '__other__' ? 'Other' : v; if (st.country !== 'India') { st.state = ''; st.city = ''; } label(); }); });
    $('#pkState', s).addEventListener('click', function () { saveTyped(); pick('राज्य / केंद्र शासित प्रदेश चुनें', (window.GRANTH_STATES || []).map(function (x) { return [x.en, x.hi]; }), st.state, function (v) { st.state = v === '__other__' ? '' : v; st.city = ''; st.district = ''; if (v === '__other__') { var n = prompt('राज्य का नाम लिखें'); if (n) st.state = n.trim(); } label(); }); });
    $('#pkCity', s).addEventListener('click', function () {
      saveTyped();
      var stt = (window.GRANTH_STATES || []).filter(function (x) { return x.en === st.state; })[0];
      if (!st.state) { toast('पहले राज्य चुनें'); return; }
      pick('शहर / ज़िला चुनें', stt ? stt.places : [], st.city, function (v) { if (v === '__other__') { var n = prompt('शहर / ज़िला लिखें'); st.city = n ? n.trim() : ''; } else st.city = v; st.district = st.city; label(); });
    });
    var cl = $('[data-pfclose]', s); if (cl) cl.addEventListener('click', closeSheet);
    f.addEventListener('submit', submit);
  }
  function submit(e) {
    e.preventDefault(); saveTyped();
    var msg = $('#pfMsg', s);
    if (!st.name.trim() || !st.surname.trim()) { msg.textContent = 'नाम और उपनाम भरें'; return; }
    if (!/^\+?\d{10,15}$/.test(st.mobile.replace(/[\s-]/g, ''))) { msg.textContent = 'सही मोबाइल नंबर भरें'; return; }
    if (!st.country) { msg.textContent = 'देश चुनें'; return; }
    if (st.country === 'India' && (!st.state || !st.city)) { msg.textContent = 'राज्य और शहर / ज़िला चुनें'; return; }
    msg.textContent = 'सहेजा जा रहा है…';
    var body = { name: st.name.trim(), surname: st.surname.trim(), mobile: st.mobile.trim(), age: st.age, country: st.country, state: st.state, district: st.district || st.city, city: st.city };
    Auth.token().then(function (tok) {
      body.id_token = tok;
      return fetch(ADMIN + '/user/profile', { method: 'POST', headers: profileHeaders(tok, true), body: JSON.stringify(body) });
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok) { Profile.data = res.j.profile || body; closeSheet(); toast('प्रोफ़ाइल सहेजी गई'); if (S.route.name === 'account') render(); }
        else msg.textContent = 'सहेज नहीं सके, फिर कोशिश करें';
      }).catch(function () { msg.textContent = 'सर्वर उपलब्ध नहीं'; });
  }
  wire();
}

V.account = function () {
  var h = head('अकाउंट', '', 'maroon', 'user', true);
  if (!Auth.user) {
    return h + '<div class="card note entry" style="--i:1"><p>Google से लॉगिन करें ताकि आपकी प्रोफ़ाइल और फ़ीडबैक के जवाब सेव रहें।</p><div class="actions"><button class="btn primary" id="accLogin">Google से लॉगिन करें</button></div></div>';
  }
  var u = Auth.user, p = Profile.data;
  h += '<div class="card profile-head entry" style="--i:1"><span class="avatar-btn">' + (u.photoURL ? '<img src="' + esc(u.photoURL) + '" alt="" referrerpolicy="no-referrer">' : esc((u.displayName || 'G').charAt(0))) + '</span><div><b id="account-name">' + esc(p ? (p.name + ' ' + p.surname).trim() : (u.displayName || 'भक्त')) + '</b><small style="color:var(--muted)">' + esc(u.email || '') + '</small></div></div>';
  if (p) h += '<div class="card note entry" style="--i:2"><p>' + esc([p.city, p.district !== p.city ? p.district : '', p.state, p.country].filter(Boolean).join(', ')) + (p.age ? ' · ' + esc(p.age) + ' वर्ष' : '') + '</p></div>';
  h += '<button class="card tile-row press entry" style="--i:3" id="accEdit"><span class="ico tone-saffron">' + icon('edit') + '</span><span class="grow"><b>प्रोफ़ाइल संपादित करें</b></span><span class="chev">' + icon('chev') + '</span></button>';
  h += '<button class="card tile-row press entry" style="--i:4" data-go="feedback"><span class="ico tone-maroon">' + icon('message') + '</span><span class="grow"><b>फ़ीडबैक</b><small>एडमिन का जवाब देखें</small></span><span class="chev">' + icon('chev') + '</span></button>';
  h += '<button class="card tile-row press entry" style="--i:5" id="accOut"><span class="ico tone-gold">' + icon('logout') + '</span><span class="grow"><b>लॉगआउट</b></span></button>';
  h += '<p style="color:var(--muted);font-size:13.5px">खाता हटाने के लिए <a href="privacy/">गोपनीयता नीति</a> देखें।</p>';
  return h;
};
function bindAccount() {
  var l = $('#accLogin'); if (l) l.addEventListener('click', signIn);
  var e = $('#accEdit'); if (e) e.addEventListener('click', function () { openProfile(true); });
  var o = $('#accOut'); if (o) o.addEventListener('click', function () { Profile.checked = false; Profile.data = null; Auth.fb.signOut().then(function () { toast('लॉगआउट हो गया'); }); });
}

/* ---------------- settings ---------------- */
V.settings = function () {
  var sub = S.route.sub;
  if (sub === 'display') {
    var t = themePref();
    return head('डिस्प्ले', 'थीम और एनिमेशन', 'saffron', 'settings', true) + '<div class="card note"><b>थीम</b><div class="actions"><div class="seg" id="themeSeg">' + [['light', 'लाइट'], ['dark', 'डार्क'], ['system', 'सिस्टम']].map(function (x) { return '<button data-theme-set="' + x[0] + '"' + (t === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="card note"><b>एनिमेशन</b><div class="actions"><div class="seg">' + '<button data-anim="1"' + (lsGet('granth-anim', true) !== false ? ' class="on"' : '') + '>चालू</button><button data-anim="0"' + (lsGet('granth-anim', true) === false ? ' class="on"' : '') + '>कम</button></div></div></div>';
  }
  if (sub === 'about') {
    return head('जानकारी', 'नीतियाँ, संपर्क, शेयर, वर्शन', 'gold', 'info', true) +
      '<a class="card tile-row press" href="privacy/"><span class="ico tone-maroon">' + icon('shield') + '</span><span class="grow"><b>गोपनीयता नीति</b></span></a>' +
      '<a class="card tile-row press" href="terms/"><span class="ico tone-saffron">' + icon('file') + '</span><span class="grow"><b>नियम और शर्तें</b></span></a>' +
      '<a class="card tile-row press" href="about/"><span class="ico tone-gold">' + icon('info') + '</span><span class="grow"><b>ऐप के बारे में</b></span></a>' +
      '<button class="card tile-row press" id="shareApp"><span class="ico tone-saffron">' + icon('share') + '</span><span class="grow"><b>ऐप शेयर करें</b></span></button>' +
      '<p style="color:var(--muted)">वर्शन ' + APP_VERSION + ' · वेब (HTML)</p>';
  }
  var folders = [
    ['display', 'डिस्प्ले', 'थीम, एनिमेशन', 'sun', 'saffron', '#/settings/display'],
    ['account', 'अकाउंट', Auth.user ? (Auth.user.email || '') : 'Google लॉगिन, आपकी प्रोफ़ाइल', 'user', 'maroon', '#/account'],
    ['ai', 'तत्त्व AI', 'AI से प्रश्न पूछें', 'sparkles', 'saffron', '#/ai'],
    ['feedback', 'फ़ीडबैक', 'राय भेजें, एडमिन का जवाब देखें', 'message', 'maroon', '#/feedback'],
    ['album', 'App Album', 'सेव की हुई PDF और तस्वीरें', 'image', 'gold', '#/gallery'],
    ['about', 'जानकारी', 'नीतियाँ, संपर्क, शेयर, वर्शन', 'info', 'gold', '#/settings/about']
  ];
  return head('सेटिंग', '', 'saffron', 'settings', true) + folders.map(function (f, i) {
    return '<button class="card tile-row press entry" style="--i:' + i + '" data-href="' + f[5] + '"><span class="ico tone-' + f[4] + '">' + icon(f[3]) + '</span><span class="grow"><b>' + f[1] + '</b><small>' + esc(f[2]) + '</small></span><span class="chev">' + icon('chev') + '</span></button>';
  }).join('');
};
function bindSettings() {
  $$('[data-theme-set]').forEach(function (b) { b.addEventListener('click', function () { var t = b.getAttribute('data-theme-set'); lsSet('granth-theme', t); applyTheme(t); render(); }); });
  $$('[data-anim]').forEach(function (b) { b.addEventListener('click', function () { var on = b.getAttribute('data-anim') === '1'; lsSet('granth-anim', on); document.documentElement.classList.toggle('no-anim', !on); render(); }); });
  var s = $('#shareApp'); if (s) s.addEventListener('click', function () {
    var url = (S.config && S.config.ui && S.config.ui.share_url) || 'https://play.google.com/apps/testing/com.granth.app.user';
    if (navigator.share) navigator.share({ title: 'ग्रंथ प्रबंधन', url: url }).catch(function () {}); else { navigator.clipboard.writeText(url).then(function () { toast('लिंक कॉपी हो गया'); }); }
  });
}

V.legal = function () { location.replace('privacy/'); return ''; };

/* ---------------- PDF export (canvas → JPEG pages → PDF, Hindi shaped by the browser) ---------------- */
function wrapText(ctx, text, maxW) {
  var lines = [];
  String(text || '').split(/\n/).forEach(function (para) {
    var words = para.split(/\s+/), line = '';
    words.forEach(function (w) {
      var t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    lines.push(line);
  });
  return lines;
}
function loadImg(src) {
  return new Promise(function (res) {
    if (!src) return res(null);
    var im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = function () { res(im); }; im.onerror = function () { res(null); };
    im.src = src;
  });
}
function buildPdf(pages) {
  // pages: array of {data: Uint8Array jpeg, w, h}
  var enc = new TextEncoder();
  var objs = [];
  function add(s) { objs.push(typeof s === 'string' ? enc.encode(s) : s); return objs.length; }
  add('<< /Type /Catalog /Pages 2 0 R >>');
  add('');
  var kids = [];
  pages.forEach(function (p) {
    var imgId = objs.length + 1;
    var head = enc.encode('<< /Type /XObject /Subtype /Image /Width ' + p.w + ' /Height ' + p.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.data.length + ' >>\nstream\n');
    var tail = enc.encode('\nendstream');
    var all = new Uint8Array(head.length + p.data.length + tail.length); all.set(head); all.set(p.data, head.length); all.set(tail, head.length + p.data.length);
    add(all);
    var content = 'q 595 0 0 842 0 0 cm /Im0 Do Q';
    var cId = add('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream');
    var pId = add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ' + imgId + ' 0 R >> >> /Contents ' + cId + ' 0 R >>');
    kids.push(pId);
  });
  objs[1] = enc.encode('<< /Type /Pages /Kids [' + kids.map(function (k) { return k + ' 0 R'; }).join(' ') + '] /Count ' + kids.length + ' >>');
  var parts = [enc.encode('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')], offs = [], len = parts[0].length;
  objs.forEach(function (o, i) {
    offs.push(len);
    var a = enc.encode((i + 1) + ' 0 obj\n'), b = enc.encode('\nendobj\n');
    parts.push(a, o, b); len += a.length + o.length + b.length;
  });
  var xref = 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + offs.map(function (o) { return String(o).padStart(10, '0') + ' 00000 n \n'; }).join('');
  parts.push(enc.encode(xref + 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + len + '\n%%EOF'));
  return new Blob(parts, { type: 'application/pdf' });
}
function dataUrlBytes(u) { var b = atob(u.split(',')[1]); var a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }

function renderPramanPages(list, title) {
  var W = 1240, H = 1754, M = pdfStyle() === 'compact' ? 54 : 90;
  var pdfLook = pdfStyle();
  return Promise.all([document.fonts.load('600 40px NotoDeva'), document.fonts.load('44px YatraOne'), document.fonts.load('36px TiroDeva')].map(function (p) { return p.catch(function () {}); }))
    .then(function () { return Promise.all(list.map(function (p) { return loadImg(p.image_path ? mediaUrl(p.image_path) : ''); })); })
    .then(function (imgs) {
      var pages = [], cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var ctx = cv.getContext('2d');
      function newPage() { ctx.fillStyle = '#FFFDF8'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#8B1E24'; ctx.fillRect(0, 0, W, 18); ctx.fillStyle = '#E8821A'; ctx.fillRect(0, 18, W, 6); if (pdfLook === 'card') { ctx.strokeStyle = '#E2CFA9'; ctx.lineWidth = 3; ctx.strokeRect(36, 44, W - 72, H - 96); } return pdfLook === 'compact' ? 60 : 90; }
      function finish() {
        ctx.fillStyle = '#8B6A4A'; ctx.font = '24px NotoDeva'; ctx.textAlign = 'center'; ctx.fillText('ग्रंथ प्रबंधन · ' + pages.length * 0 + (pages.length + 1), W / 2, H - 40); ctx.textAlign = 'left';
        pages.push({ data: dataUrlBytes(cv.toDataURL('image/jpeg', 0.86)), w: W, h: H });
      }
      var y = newPage();
      var startAt = [];
      if (title) { ctx.fillStyle = '#8B1E24'; ctx.font = '52px YatraOne'; wrapText(ctx, title, W - 2 * M).forEach(function (l) { ctx.fillText(l, M, y + 50); y += 68; }); y += 20; }
      list.forEach(function (p, idx) {
        if (y > H - 300) { finish(); y = newPage(); }
        startAt[idx] = pages.length + 1;
        ctx.fillStyle = '#8B1E24'; ctx.font = '600 38px NotoDeva';
        wrapText(ctx, p.title, W - 2 * M).forEach(function (l) { if (y > H - 120) { finish(); y = newPage(); } ctx.fillText(l, M, y + 38); y += 52; });
        ctx.fillStyle = '#8B6A4A'; ctx.font = '26px NotoDeva';
        var meta = [p.granth_title, p.topic_title, p.pageNumber && p.pageNumber !== '0' ? 'पेज ' + p.pageNumber : ''].filter(Boolean).join('  ·  ');
        if (meta) {
          // Full metadata, wrapped over as many lines as it needs (never cut).
          wrapText(ctx, meta, W - 2 * M).forEach(function (l) {
            if (y > H - 120) { finish(); y = newPage(); }
            ctx.fillStyle = '#8B6A4A'; ctx.font = '26px NotoDeva';
            ctx.fillText(l, M, y + 26); y += 36;
          });
          y += 8;
        }
        var im = imgs[idx];
        if (im) {
          try {
            var maxW = W - 2 * M, sc = Math.min(maxW / im.width, 900 / im.height), iw = im.width * sc, ih = im.height * sc;
            if (y + ih > H - 100) { finish(); y = newPage(); }
            ctx.drawImage(im, M + (maxW - iw) / 2, y, iw, ih); y += ih + 30;
            // Reading pixels back checks the image was not CORS-tainted; if tainted the PDF would fail later.
            ctx.getImageData(0, 0, 1, 1);
          } catch (e) { /* tainted image: skip picture */ }
        }
        ctx.fillStyle = '#3D1F00'; ctx.font = '32px TiroDeva';
        wrapText(ctx, p.description, W - 2 * M).forEach(function (l) { if (y > H - 110) { finish(); y = newPage(); ctx.fillStyle = '#3D1F00'; ctx.font = '32px TiroDeva'; } ctx.fillText(l, M, y + 32); y += 50; });
        y += 20; ctx.strokeStyle = '#E2CFA9'; ctx.beginPath(); ctx.moveTo(M, y); ctx.lineTo(W - M, y); ctx.stroke(); y += 40;
      });
      finish();
      if (!title || !list.length) return buildPdf(pages);
      var content = pages;
      var tocPages = renderTocPages(ctx, cv, list, title, startAt, 0);
      // Page numbers in the सूची shift by the सूची length; redo once that length is known.
      if (tocPages.length) tocPages = renderTocPages(ctx, cv, list, title, startAt, tocPages.length);
      return buildPdf(tocPages.concat(content));
    });
}

/* विषय सूची for a granth PDF: full main text on top, granth · विषय · page below. */
function tocMain(p) {
  var d = String(p.description || '').trim();
  return d || String(p.title || '').trim();
}
function tocDetail(p, page) {
  var parts = [];
  function add(v) { v = String(v || '').trim(); if (v && parts.indexOf(v) < 0) parts.push(v); }
  if (String(p.description || '').trim()) add(p.title);
  add(p.granth_title);
  if (p.topic_title) add('विषय: ' + p.topic_title);
  if (page > 0) add('पेज ' + page + ')');
  return parts.join('  ·  ');
}
function renderTocPages(ctx, cv, list, title, startAt, shift) {
  var W = cv.width, H = cv.height, M = 90;
  var idxW = 70, textW = W - 2 * M - idxW;
  var rows = list.map(function (p, i) {
    ctx.font = '600 32px NotoDeva';
    var main = wrapText(ctx, tocMain(p), textW);
    ctx.font = '26px NotoDeva';
    var detail = tocDetail(p, (startAt[i] || 1) + shift);
    var det = detail ? wrapText(ctx, detail, textW) : [];
    var h = 12 + main.length * 46 + (det.length ? 8 + det.length * 38 : 0) + 18;
    return { i: i, main: main, det: det, h: h };
  });
  var pagesRows = [], chunk = [], y = 0, top = 250;
  rows.forEach(function (r) {
    if (chunk.length && y + r.h > H - 90) { pagesRows.push(chunk); chunk = []; y = 120; }
    if (!chunk.length && !pagesRows.length) y = top;
    if (!chunk.length && pagesRows.length) y = 120;
    chunk.push(r); y += r.h;
  });
  if (chunk.length) pagesRows.push(chunk);
  return pagesRows.map(function (chunk, pi) {
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
    var yy;
    if (pi === 0) {
      ctx.fillStyle = '#8B1E24'; ctx.font = '64px YatraOne'; ctx.textAlign = 'center';
      ctx.fillText('विषय सूची', W / 2, 110);
      ctx.fillStyle = '#8B6A4A'; ctx.font = '600 26px NotoDeva';
      ctx.fillText([title, list.length + ' प्रमाण', 'पेज नंबर के साथ'].filter(Boolean).join('  ·  '), W / 2, 160);
      ctx.strokeStyle = '#C9A24A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W / 2 - 180, 190); ctx.lineTo(W / 2 + 180, 190); ctx.stroke();
      ctx.textAlign = 'left';
      yy = 250;
    } else yy = 120;
    chunk.forEach(function (r) {
      var topY = yy + 12;
      ctx.fillStyle = '#8B6A4A'; ctx.font = '600 28px NotoDeva'; ctx.textAlign = 'left';
      ctx.fillText((r.i + 1) + '.', M, topY + 30);
      ctx.fillStyle = '#8B1E24'; ctx.font = '600 32px NotoDeva';
      r.main.forEach(function (l, k) { ctx.fillText(l, M + idxW, topY + 32 + k * 46); });
      var by = topY + r.main.length * 46;
      if (r.det.length) {
        ctx.fillStyle = '#8B6A4A'; ctx.font = '26px NotoDeva';
        r.det.forEach(function (l, k) { ctx.fillText(l, M + idxW, by + 8 + 28 + k * 38); });
      }
      yy += r.h;
      ctx.strokeStyle = '#E2CFA9'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(M, yy - 6); ctx.lineTo(W - M, yy - 6); ctx.stroke();
    });
    return { data: dataUrlBytes(cv.toDataURL('image/jpeg', 0.86)), w: W, h: H };
  });
}

function pdfDone(blob, name) {
  track('pdf_generate');
  var s = sheet('<h3>PDF तैयार है</h3><p class="sub">' + esc(name) + '</p>' +
    '<button class="choice" data-pd="open"><span class="ico">' + icon('file') + '</span><span><b>PDF खोलें</b><small>इसी पेज पर देखें</small></span></button>' +
    '<button class="choice" data-pd="with"><span class="ico">' + icon('external') + '</span><span><b>इसके साथ खोलें</b><small>ब्राउज़र, Google Drive या फ़ोन का ऐप</small></span></button>' +
    '<button class="choice" data-pd="save"><span class="ico">' + icon('download') + '</span><span><b>डाउनलोड</b></span></button>' +
    '<button class="choice" data-pd="album"><span class="ico">' + icon('image') + '</span><span><b>App Album में सेव करें</b></span></button>' +
    '<button class="choice" data-pd="hl"><span class="ico">' + icon('highlighter') + '</span><span><b>Highlight PDF</b><small>PDF पर हाइलाइट करने का औज़ार</small></span></button>' +
    '<div class="actions"><button class="btn" data-pd="close">बंद</button></div>');
  s.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pd]'); if (!b) return;
    var k = b.getAttribute('data-pd');
    if (k === 'open') { closeSheet(); openViewer(name, URL.createObjectURL(blob), null); }
    else if (k === 'with') { closeSheet(); openWithSheet({ title: name.replace(/\.pdf$/, ''), blob: blob }); }
    else if (k === 'save') { downloadBlob(blob, name); track('pdf_download'); }
    else if (k === 'album') { idbPut({ id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), name: name, type: 'application/pdf', blob: blob, at: Date.now() }).then(function () { toast('App Album में सेव हो गया'); }); }
    else if (k === 'hl') { closeSheet(); sendToHighlighter(blob, name); }
    else closeSheet();
  });
}
document.addEventListener('click', function (e) {
  var a = e.target.closest('[data-pdf-praman]'), g = e.target.closest('[data-pdf-granth]');
  if (a) {
    var p = S.pramanById[a.getAttribute('data-pdf-praman')]; if (!p) return;
    toast('PDF बन रही है…');
    renderPramanPages([p], '').then(function (b) { pdfDone(b, 'praman-' + p.id + '.pdf'); }).catch(function () { toast('PDF नहीं बन सकी'); });
  }
  if (g) {
    var id = g.getAttribute('data-pdf-granth'), gr = S.granthById[id], list = S.pramansByGranth[id] || [];
    if (!list.length) { toast('इस ग्रन्थ में प्रमाण नहीं हैं'); return; }
    toast('PDF बन रही है…');
    renderPramanPages(list, gr ? gr.title : '').then(function (b) { pdfDone(b, (gr ? gr.title : 'granth').slice(0, 60) + '.pdf'); }).catch(function () { toast('PDF नहीं बन सकी'); });
  }
  var c = e.target.closest('[data-copy]');
  if (c) {
    var p2 = S.pramanById[S.route.params.get('id')]; if (!p2) return;
    var txt = p2.title + '\n\n' + (p2.description || '') + '\n\n' + [p2.granth_title, p2.pageNumber && p2.pageNumber !== '0' ? 'पेज ' + p2.pageNumber : ''].filter(Boolean).join(', ') + '\n' + shareLink(p2);
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast('कॉपी हो गया'); }).catch(function () { toast('कॉपी नहीं हो सका'); });
  }
  var sh = e.target.closest('[data-share]');
  if (sh) {
    var p3 = S.pramanById[sh.getAttribute('data-share')]; if (!p3) return;
    var url = shareLink(p3);
    if (navigator.share) navigator.share({ title: p3.title, text: p3.title, url: url }).catch(function () {});
    else (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { toast('शेयर लिंक कॉपी हो गया'); }).catch(function () { prompt('शेयर लिंक', url); });
  }
});

/* ---------------- analytics (anonymous, best effort) ---------------- */
function iid() {
  var v = lsGet('granth-iid', null);
  if (!v || !/^[a-f0-9]{32}$/.test(v)) { var a = new Uint8Array(16); crypto.getRandomValues(a); v = Array.prototype.map.call(a, function (x) { return x.toString(16).padStart(2, '0'); }).join(''); lsSet('granth-iid', v); }
  return v;
}
var pending = lsGet('granth-ev', {});
function track(name, id) { var k = name + '|' + (id || ''); pending[k] = (pending[k] || 0) + 1; lsSet('granth-ev', pending); }
function flushEvents() {
  if (S.config && S.config.flags && S.config.flags.analytics_enabled === false) return;
  var ev = Object.keys(pending).map(function (k) { var p = k.split('|'); return { name: p[0], id: p[1] || undefined, n: pending[k] }; });
  var body = { v: 1, batch_id: iid().slice(0, 16), iid: iid(), app: APP_VERSION + '+3', app_version: APP_VERSION, build: 3, os: 'web', platform: 'web', sdk: 0, sessions: 1, fg_s: (function () { fgTick(); var v = Math.min(21600, Math.round(fgMs / 1000)); fgMs = 0; lsSet('granth-fg-ms', 0); return v; })(), day: new Date().toISOString().slice(0, 10), events: [{ name: 'app_open', n: 1 }].concat(ev) };
  pending = {}; lsSet('granth-ev', pending);
  try { fetch(ADMIN + '/events', { method: 'POST', headers: appKeyHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(body), keepalive: true }).catch(function () {}); } catch (e) {}
}

/* ---------------- render ---------------- */
function render(back) {
  var r = S.route || (S.route = parseRoute());
  var fn = V[r.name] || V.dashboard;
  var view = $('#view');
  view.innerHTML = fn();
  view.classList.remove('enter', 'enter-back'); void view.offsetWidth;
  view.classList.add(back ? 'enter-back' : 'enter');
  markActive();
  if (r.name === 'topics') bindTopics();
  if (r.name === 'granths') bindGranths();
  if (r.name === 'pramans' && !r.params.get('id') && !r.params.get('topic') && !r.params.get('granth')) bindPramans();
  if (r.name === 'gallery') bindGallery();
  if (r.name === 'ai') bindAi();
  if (r.name === 'feedback') bindFeedback();
  if (r.name === 'account') bindAccount();
  if (r.name === 'settings') { bindSettings(); bindSettingsX(); }
  if (r.name === 'topics' || r.name === 'granths' || r.name === 'pramans') { var qi = $('#q'); if (qi) attachSearchAssist(qi); }
  if (r.name === 'ai') bindAiX();
  presenceNav();
  if (r.name === 'highlighter') bindHighlighter();
  window.scrollTo(0, 0);
}

function dismissLoader() {
  var el = $('#granth-loader'); if (!el || el.classList.contains('gl-out')) return;
  el.classList.add('gl-out');
  setTimeout(function () { if (el && el.parentNode) el.parentNode.removeChild(el); }, 260);
}


/* ---------------- admin messages (#4) + app update prompt (#5) ---------------- */
var noticeQueue = [], noticeBusy = false, noticeSeq = 0;
function showNotice(opts) {
  noticeQueue.push(opts);
  pumpNotice();
}
function pumpNotice() {
  if (noticeBusy || !noticeQueue.length) return;
  var opts = noticeQueue.shift();
  noticeBusy = true;
  (function () {
    var layer = document.createElement('div');
    layer.className = 'notice-layer';
    layer.id = 'notice' + (++noticeSeq);
    layer.innerHTML = '<div class="notice-card" role="dialog" aria-modal="true" aria-labelledby="' + layer.id + 't">' +
      '<button class="notice-x" type="button" data-notice="close" aria-label="बंद करें">&times;</button>' +
      opts.html.replace('<h3>', '<h3 id="' + layer.id + 't">') + '</div>';
    document.body.appendChild(layer);
    var closed = false;
    function close(action) {
      if (closed) return;
      closed = true;
      layer.classList.add('out');
      setTimeout(function () { layer.remove(); }, 200);
      document.removeEventListener('keydown', onKey);
      try { if (opts.onClose) opts.onClose(action); } catch (e) {}
      noticeBusy = false;
      setTimeout(pumpNotice, 220);
    }
    function onKey(e) { if (e.key === 'Escape') close('close'); }
    document.addEventListener('keydown', onKey);
    layer.addEventListener('click', function (e) {
      if (e.target === layer || e.target.closest('[data-notice="close"]')) { close('close'); return; }
      if (e.target.closest('[data-notice="go"]')) close('go');
    });
    var first = $('.notice-x', layer); if (first) first.focus({ preventScroll: true });
  })();
}

var messagesCheckedFor = null;
function checkUserMessages() {
  if (!Auth.user || messagesCheckedFor === Auth.user.uid) return;
  messagesCheckedFor = Auth.user.uid;
  Auth.token().then(function (tok) {
    if (!tok) return null;
    return fetch(ADMIN + '/user/messages?include_seen=0', { headers: appKeyHeaders({ Authorization: 'Bearer ' + tok }), cache: 'no-store' });
  }).then(function (r) { return r && r.ok ? r.json() : null; }).then(function (j) {
    var items = j && Array.isArray(j.items) ? j.items.filter(function (m) { return m && m.id != null; }) : [];
    if (!items.length) return;
    var ids = items.map(function (m) { return parseInt(m.id, 10); }).filter(function (n) { return n > 0; }).slice(0, 50);
    var html = '<div class="notice-ico">' + icon('message') + '</div>' +
      '<h3>' + esc(items.length === 1 && items[0].title ? items[0].title : 'एडमिन का संदेश') + '</h3>' +
      '<div class="notice-list">' + items.map(function (m) {
        return '<div class="notice-msg">' + (items.length > 1 && m.title ? '<b>' + esc(m.title) + '</b>' : '') + '<p>' + esc(m.message || '') + '</p></div>';
      }).join('') + '</div>' +
      '<div class="actions"><button class="btn primary" type="button" data-notice="close">ठीक है</button></div>';
    showNotice({
      html: html,
      onClose: function () {
        if (!ids.length || !Auth.user) return;
        Auth.token().then(function (tok) {
          return fetch(ADMIN + '/user/messages/ack', { method: 'POST', headers: appKeyHeaders({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }), body: JSON.stringify({ ids: ids, id_token: tok }) });
        }).catch(function () {});
      }
    });
  }).catch(function () {});
}

function checkAppUpdate() {
  fetch(ADMIN + '/app-update', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (u) {
    if (!u || u.enabled !== true || u.active !== true || !u.downloadUrl) return;
    var url = String(u.downloadUrl);
    if (!/^https:\/\//i.test(url)) return;
    var id = String(u.id || u.updatedAt || u.latestVersion || url);
    if (u.reshow !== true && lsGet('granth-update-dismissed', null) === id) return;
    var html = '<div class="notice-ico update">' + icon('download') + '</div>' +
      '<h3>' + esc(u.title || 'नया अपडेट उपलब्ध है') + '</h3>' +
      (u.latestVersion ? '<p class="notice-ver">वर्ज़न ' + esc(u.latestVersion) + '</p>' : '') +
      (u.message ? '<p class="notice-text">' + esc(u.message) + '</p>' : '') +
      '<div class="actions"><button class="btn" type="button" data-notice="close">बाद में</button>' +
      '<a class="btn saffron" data-notice="go" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + (u.linkType === 'play_store' ? 'Play Store पर अपडेट करें' : 'अपडेट करें') + '</a></div>';
    showNotice({ html: html, onClose: function () { lsSet('granth-update-dismissed', id); } });
  }).catch(function () {});
}


/* ================= AD-47: Flutter parity additions ================= */
var PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.granth.app.user';
I.bell = '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>';
I.up = '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>';
I.down = '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>';
I.clock = '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>';
I.refresh = '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/>';
I.grid = '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>';
I.help = '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>';

/* ---------- display prefs ---------- */
function fontScale() { var v = parseFloat(lsGet('granth-font-scale', 1)); if (!(v >= 0.85 && v <= 1.35)) v = 1; return v; }
function layoutPref() { return lsGet('granth-layout', 'grid') === 'list' ? 'list' : 'grid'; }
function pdfStyle() { var v = lsGet('granth-pdf-style', 'classic'); return v === 'compact' || v === 'card' ? v : 'classic'; }
function applyDisplayPrefs() {
  var root = document.documentElement;
  root.style.setProperty('--font-scale', String(fontScale()));
  root.classList.toggle('layout-list', layoutPref() === 'list');
  root.classList.toggle('layout-grid', layoutPref() === 'grid');
}
applyDisplayPrefs();

/* ---------- pinch / pan / double-tap / wheel zoom viewer (1x .. 8x) ---------- */
function openLightbox(src) {
  closeViewer();
  var v = document.createElement('div'); v.className = 'viewer';
  v.innerHTML = '<div class="viewer-bar"><button class="mast-btn" data-vclose aria-label="बंद">' + icon('back') + '</button><h3>प्रमाण</h3></div>' +
    '<div class="lightbox zoomable"><img src="' + esc(src) + '" alt="" draggable="false"><span class="zoom-level" hidden></span><button type="button" class="zoom-pill" hidden>ज़ूम रीसेट · 1×</button></div>';
  document.body.appendChild(v); viewerEl = v;
  attachZoom(v.querySelector('.lightbox'), v.querySelector('img'), v.querySelector('.zoom-pill'), v.querySelector('.zoom-level'));
  v.querySelector('[data-vclose]').addEventListener('click', function () { if (history.state && history.state.viewer) history.back(); else closeViewer(); });
  history.pushState({ viewer: 1 }, '');
}

function attachZoom(stage, img, pill, level) {
  var MIN = 1, MAX = 8, DBL = 2.5;
  var s = 1, tx = 0, ty = 0;           // image top-left = stage centre-fit + (tx, ty), scaled by s
  var bw = 0, bh = 0, sw = 0, sh = 0;   // fitted image size, stage size
  var pts = {}, pinch = null, pan = null, moved = false, lastTap = 0, lastTapX = 0, lastTapY = 0, raf = 0;
  var animOff = 0;

  function measure() {
    sw = stage.clientWidth; sh = stage.clientHeight;
    var nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
    var k = Math.min(sw / nw, sh / nh);
    bw = nw * k; bh = nh * k;
    img.style.width = bw + 'px'; img.style.height = bh + 'px';
    clamp(); draw();
  }
  function clamp() {
    if (s < MIN) s = MIN; if (s > MAX) s = MAX;
    var w = bw * s, h = bh * s;
    var baseX = (sw - w) / 2, baseY = (sh - h) / 2;
    if (w <= sw) tx = 0; else tx = Math.min(-baseX, Math.max(sw - w - baseX, tx));
    if (h <= sh) ty = 0; else ty = Math.min(-baseY, Math.max(sh - h - baseY, ty));
    // store base for draw
    clamp.bx = baseX; clamp.by = baseY;
  }
  function draw() {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0;
      img.style.transform = 'translate3d(' + (clamp.bx + tx).toFixed(2) + 'px,' + (clamp.by + ty).toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')';
      var zoomed = s > 1.05;
      pill.hidden = !zoomed; level.hidden = !zoomed;
      if (zoomed) level.textContent = s.toFixed(1).replace(/\.0$/, '') + '×';
    });
  }
  function animate() {
    img.classList.add('anim'); clearTimeout(animOff);
    animOff = setTimeout(function () { img.classList.remove('anim'); }, 240);
  }
  function local(cx, cy) { var r = stage.getBoundingClientRect(); return { x: cx - r.left, y: cy - r.top }; }
  function zoomAt(ns, fx, fy, anim) {
    ns = Math.max(MIN, Math.min(MAX, ns));
    // point under (fx, fy) stays fixed
    var ix = (fx - clamp.bx - tx) / s, iy = (fy - clamp.by - ty) / s;
    var nbx = (sw - bw * ns) / 2, nby = (sh - bh * ns) / 2;
    tx = fx - nbx - ix * ns; ty = fy - nby - iy * ns;
    s = ns;
    if (s <= 1.001) { s = 1; tx = 0; ty = 0; }
    clamp();
    if (anim) animate();
    draw();
  }
  function reset(anim) { s = 1; tx = 0; ty = 0; clamp(); if (anim) animate(); draw(); }
  function ids() { return Object.keys(pts); }

  stage.addEventListener('pointerdown', function (e) {
    if (e.target === pill) return;
    stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
    var p = local(e.clientX, e.clientY);
    pts[e.pointerId] = p;
    var k = ids();
    moved = false;
    if (k.length === 2) {
      var a = pts[k[0]], b = pts[k[1]];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: s };
      pan = null;
    } else if (k.length === 1) {
      pan = { x: p.x, y: p.y, tx: tx, ty: ty, t: Date.now() };
    }
    stage.classList.add('dragging');
  });
  stage.addEventListener('pointermove', function (e) {
    if (!pts[e.pointerId]) return;
    var p = local(e.clientX, e.clientY);
    pts[e.pointerId] = p;
    var k = ids();
    if (pinch && k.length >= 2) {
      var a = pts[k[0]], b = pts[k[1]];
      var d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      zoomAt(pinch.s * d / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2, false);
      moved = true;
      return;
    }
    if (pan && k.length === 1) {
      var dx = p.x - pan.x, dy = p.y - pan.y;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (s > 1.001) { tx = pan.tx + dx; ty = pan.ty + dy; clamp(); draw(); }
    }
  });
  function up(e) {
    if (!pts[e.pointerId]) return;
    var p = local(e.clientX, e.clientY);
    delete pts[e.pointerId];
    var k = ids();
    if (pinch && k.length < 2) {
      pinch = null;
      if (s < 1.05) reset(true);
      if (k.length === 1) { var q = pts[k[0]]; pan = { x: q.x, y: q.y, tx: tx, ty: ty, t: Date.now() }; }
    }
    if (k.length === 0) {
      stage.classList.remove('dragging');
      var wasPan = pan; pan = null;
      if (e.type === 'pointercancel' || !wasPan) return;
      if (!moved && Date.now() - wasPan.t < 400) {
        var now = Date.now();
        if (now - lastTap < 320 && Math.hypot(p.x - lastTapX, p.y - lastTapY) < 36) {
          lastTap = 0;
          if (s > 1.05) reset(true); else zoomAt(DBL, p.x, p.y, true);
        } else { lastTap = now; lastTapX = p.x; lastTapY = p.y; }
      }
    }
  }
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
  stage.addEventListener('dblclick', function (e) { e.preventDefault(); });
  stage.addEventListener('wheel', function (e) {
    e.preventDefault();
    var p = local(e.clientX, e.clientY);
    var f = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0018));
    zoomAt(s * f, p.x, p.y, false);
  }, { passive: false });
  pill.addEventListener('click', function (e) { e.stopPropagation(); reset(true); });
  if (img.complete && img.naturalWidth) measure();
  img.addEventListener('load', measure);
  window.addEventListener('resize', measure);
  clamp.bx = 0; clamp.by = 0;
  stage._zoom = { get: function () { return s; }, zoomAt: zoomAt, reset: reset };
}

/* ---------- Play Store install banner ---------- */
function installBanner() {
  if (lsGet('granth-web-install-dismissed', null) === '1' || lsGet('granth-web-install-dismissed', null) === 1) return;
  if ($('#installBanner')) return;
  var b = document.createElement('div'); b.className = 'install-banner'; b.id = 'installBanner';
  b.innerHTML = '<img src="icons/Icon-192.png" alt=""><span class="ib-text"><b>ग्रंथ प्रबंधन ऐप Play Store से इंस्टॉल करें</b><small>Install Granth Prabandhan from Play Store</small></span>' +
    '<a class="ib-install" id="ibInstall" href="' + PLAY_STORE + '" target="_blank" rel="noopener noreferrer">Install</a>' +
    '<button type="button" class="ib-close" id="ibClose" aria-label="बंद करें" title="बंद करें">' + icon('x') + '</button>';
  var app = $('#app'); app.insertBefore(b, app.firstChild);
  $('#ibClose').addEventListener('click', function () { lsSet('granth-web-install-dismissed', '1'); b.remove(); });
}

/* ---------- search history + live suggestions ---------- */
var SH_KEY = 'granth-search-history';
function searchHistory() {
  var v = lsGet(SH_KEY, []); if (!Array.isArray(v)) return [];
  var seen = {};
  return v.filter(function (q) { return typeof q === 'string' && q.trim(); }).map(function (q) { return q.trim(); }).filter(function (q) { var k = q.toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 5);
}
function rememberSearch(q) {
  q = String(q || '').trim(); if (q.length < 2) return;
  var next = [q].concat(searchHistory().filter(function (v) { return v.toLowerCase() !== q.toLowerCase(); })).slice(0, 5);
  lsSet(SH_KEY, next);
}
function suggestItems(q) {
  var s = norm(q); if (!s) return [];
  var out = [];
  S.topics.forEach(function (t) { if (norm(t.title).indexOf(s) >= 0) out.push({ kind: 'topic', id: t.id, title: t.title, sub: 'विषय · ' + (S.pramansByTopic[t.id] || []).length + ' प्रमाण', href: '#/pramans?topic=' + encodeURIComponent(t.id), starts: norm(t.title).indexOf(s) === 0 }); });
  S.granths.forEach(function (g) { if (norm(g.title).indexOf(s) >= 0 || norm(g.author).indexOf(s) >= 0) out.push({ kind: 'granth', id: g.id, title: g.title, sub: 'ग्रन्थ' + (g.author ? ' · ' + g.author.trim() : ''), href: '#/pramans?granth=' + encodeURIComponent(g.id), starts: norm(g.title).indexOf(s) === 0 }); });
  S.pramans.forEach(function (p) { if (norm(p.title).indexOf(s) >= 0 || norm(p.description).indexOf(s) >= 0) out.push({ kind: 'praman', id: p.id, title: p.title, sub: [p.granth_title, p.topic_title].filter(Boolean).join(' · '), href: '#/pramans?id=' + encodeURIComponent(p.id), starts: norm(p.title).indexOf(s) === 0 }); });
  out.sort(function (a, b) { return (b.starts ? 1 : 0) - (a.starts ? 1 : 0); });
  return out.slice(0, 8);
}
function attachSearchAssist(input, redraw) {
  if (!input || input._assist) return;
  input._assist = true;
  var box = document.createElement('div'); box.className = 'search-assist';
  var wrap = input.closest('.search') || input.parentNode;
  wrap.parentNode.insertBefore(box, wrap.nextSibling);
  function draw() {
    var q = input.value.trim();
    if (!q) {
      var h = searchHistory();
      box.innerHTML = h.length ? '<div class="sa-head"><span>हाल की खोज</span><button type="button" data-sh-clear>मिटाएँ</button></div><div class="chips">' + h.map(function (x) { return '<button type="button" class="chip" data-sh="' + esc(x) + '">' + icon('clock') + ' ' + esc(x) + '</button>'; }).join('') + '</div>' : '';
      return;
    }
    var items = suggestItems(q);
    box.innerHTML = items.length ? '<div class="suggest">' + items.map(function (it) {
      return '<button type="button" data-sg="' + esc(it.href) + '"><span class="num">' + icon(it.kind === 'topic' ? 'list' : it.kind === 'granth' ? 'book' : 'image') + '</span><span class="grow"><b>' + esc(it.title) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</span></button>';
    }).join('') + '</div>' : '';
  }
  input.addEventListener('input', draw);
  input.addEventListener('focus', draw);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { rememberSearch(input.value); input.blur(); } });
  input.addEventListener('change', function () { rememberSearch(input.value); });
  box.addEventListener('mousedown', function (e) { e.preventDefault(); });
  box.addEventListener('click', function (e) {
    var c = e.target.closest('[data-sh-clear]');
    if (c) { try { localStorage.removeItem(SH_KEY); } catch (x) {} draw(); return; }
    var h = e.target.closest('[data-sh]');
    if (h) { input.value = h.getAttribute('data-sh'); rememberSearch(input.value); input.dispatchEvent(new Event('input')); if (redraw) redraw(); draw(); return; }
    var g = e.target.closest('[data-sg]');
    if (g) { rememberSearch(input.value); go(g.getAttribute('data-sg')); }
  });
  draw();
}

/* ---------- Highlight PDF auto-pass (IndexedDB) ---------- */
function pendingHlDb() {
  return new Promise(function (res, rej) {
    var r = indexedDB.open('granth_pending_highlight_pdf', 1);
    r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains('pdf')) r.result.createObjectStore('pdf'); };
    r.onsuccess = function () { res(r.result); };
    r.onerror = function () { rej(r.error); };
  });
}
function sendToHighlighter(blob, name) {
  return pendingHlDb().then(function (db) {
    return new Promise(function (res, rej) {
      var tx = db.transaction('pdf', 'readwrite');
      tx.objectStore('pdf').put({ blob: blob, name: name || 'granth.pdf', type: 'application/pdf', at: Date.now() }, 'pending');
      tx.oncomplete = res; tx.onerror = function () { rej(tx.error); };
    });
  }).then(function () { openViewer('Highlight PDF', 'highlighter/index.html?autoload=1', null, true); }, function () { openViewer('Highlight PDF', 'highlighter/index.html', null, true); });
}

/* ---------- album share ---------- */
function shareAlbumItem(it) {
  var file = new File([it.blob], it.name || 'file', { type: it.type || it.blob.type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: it.name }).catch(function () {});
  else downloadBlob(it.blob, it.name || 'file');
}

/* ---------- settings: sync / offline ---------- */
function fmtWhen(ts) {
  if (!ts) return 'अभी सिंक नहीं हुआ';
  try { return new Date(ts).toLocaleString('hi-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return new Date(ts).toLocaleString(); }
}
function fmtBytes(n) { if (!n) return '0 KB'; if (n < 1048576) return (n / 1024).toFixed(0) + ' KB'; return (n / 1048576).toFixed(1) + ' MB'; }
function cacheStats() {
  var out = { files: 0, images: 0, bytes: 0 };
  if (!window.caches) return Promise.resolve(out);
  return caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('granth-html-') === 0; }).map(function (k) {
      return caches.open(k).then(function (c) {
        return c.keys().then(function (reqs) {
          out.files += reqs.length;
          return Promise.all(reqs.map(function (rq) {
            if (/\.(png|jpe?g|webp|gif)(\?|$)/i.test(rq.url) || rq.url.indexOf('/web-proxy/') >= 0) out.images++;
            return c.match(rq).then(function (res) { return res ? res.clone().blob().then(function (b) { out.bytes += b.size; }) : null; }).catch(function () {});
          }));
        });
      });
    }));
  }).then(function () { return out; }).catch(function () { return out; });
}
function syncNow() {
  var jobs = [
    fetchJson(PROXY + '/api/index.php?request=getTopics', { cache: 'reload' }),
    fetchJson(PROXY + '/api/index.php?request=getGranths', { cache: 'reload' }),
    fetchJson(PROXY + '/api/index.php?request=getPramans', { cache: 'reload' })
  ];
  return Promise.all(jobs).then(function (r) {
    S.topics = r[0].data || []; S.granths = r[1].data || []; S.pramans = r[2].data || []; S.source = 'live';
    try { localStorage.setItem('granth-catalog', JSON.stringify({ topics: S.topics, granths: S.granths, pramans: S.pramans, at: Date.now() })); } catch (e) {}
    lsSet('granth-last-sync', Date.now());
    indexData();
    return Promise.all([
      fetchJson(ADMIN + '/config.json', { cache: 'reload' }).then(function (j) { S.config = j; lsSet('granth-config', j); }).catch(function () {}),
      fetchJson(ADMIN + '/content/manifest.json', { cache: 'reload' }).then(function (j) { S.content = j; lsSet('granth-content', j); }).catch(function () {})
    ]);
  }).then(function () {
    if (!window.caches) return;
    return caches.keys().then(function (keys) {
      var k = keys.filter(function (x) { return x.indexOf('granth-html-') === 0; })[0];
      if (!k) return;
      return caches.open(k).then(function (c) {
        return Promise.all(['./', './index.html', './js/app.js', './css/app.css', './data/topics.json', './data/granths.json', './data/pramans.json'].map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
      });
    });
  });
}
function clearImageCache() {
  if (!window.caches) return Promise.resolve(0);
  var n = 0;
  return caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      return caches.open(k).then(function (c) {
        return c.keys().then(function (reqs) {
          return Promise.all(reqs.map(function (rq) {
            var u = rq.url;
            if (/\.(png|jpe?g|webp|gif)(\?|$)/i.test(u) && !/\/(icons|assets)\//.test(u) || u.indexOf('/web-proxy/uploads') >= 0) { n++; return c.delete(rq); }
            return null;
          }));
        });
      });
    }));
  }).then(function () { return n; });
}
function lastSyncAt() {
  var v = lsGet('granth-last-sync', null);
  if (v) return v;
  var c = lsGet('granth-catalog', null);
  return c && c.at ? c.at : null;
}

/* ---------- notifications (admin messages + feedback replies) ---------- */
var Notif = { count: 0, msgs: [], fb: [] };
function fetchNotifs() {
  if (!Auth.user) { Notif.msgs = []; Notif.fb = []; Notif.count = 0; updateBadge(); return Promise.resolve(); }
  return Auth.token().then(function (tok) {
    var h = { Authorization: 'Bearer ' + tok };
    return Promise.all([
      fetch(ADMIN + '/user/messages?include_seen=1', { headers: appKeyHeaders(h), cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
      fetch(ADMIN + '/feedback/my?include_seen=1&limit=50', { headers: appKeyHeaders(h), cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]);
  }).then(function (r) {
    Notif.msgs = r[0] && Array.isArray(r[0].items) ? r[0].items : [];
    var f = r[1] ? (r[1].items || r[1].feedback || r[1].data || []) : [];
    Notif.fb = Array.isArray(f) ? f : [];
    var unreadMsg = Notif.msgs.filter(function (m) { return !(m.seen === true || m.seen === 1 || m.seen === '1'); }).length;
    var unreadFb = Notif.fb.filter(function (m) { return (m.admin_reply || m.reply) && !(m.seen === true || m.seen === 1 || m.seen === '1'); }).length;
    Notif.count = unreadMsg + unreadFb;
    updateBadge();
  }).catch(function () {});
}
function updateBadge() {
  var b = $('#settingsBadge');
  if (!b) { var btn = $('[data-go="settings"].mast-btn'); if (btn) { b = document.createElement('span'); b.className = 'mast-badge'; b.id = 'settingsBadge'; btn.appendChild(b); } }
  if (b) { b.hidden = !Notif.count; b.textContent = Notif.count > 9 ? '9+' : String(Notif.count); }
  var f = $('#notifFolderBadge'); if (f) { f.hidden = !Notif.count; f.textContent = String(Notif.count); }
}
function ackNotifs() {
  if (!Auth.user) return;
  var mids = Notif.msgs.filter(function (m) { return !(m.seen === true || m.seen === 1) && parseInt(m.id, 10) > 0; }).map(function (m) { return parseInt(m.id, 10); }).slice(0, 50);
  var fids = Notif.fb.filter(function (m) { return (m.admin_reply || m.reply) && !(m.seen === true || m.seen === 1) && parseInt(m.id, 10) > 0; }).map(function (m) { return parseInt(m.id, 10); }).slice(0, 50);
  Auth.token().then(function (tok) {
    var h = appKeyHeaders({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok });
    var jobs = [];
    if (mids.length) jobs.push(fetch(ADMIN + '/user/messages/ack', { method: 'POST', headers: h, body: JSON.stringify({ ids: mids, id_token: tok }) }).catch(function () {}));
    if (fids.length) jobs.push(fetch(ADMIN + '/feedback/my/ack', { method: 'POST', headers: h, body: JSON.stringify({ ids: fids }) }).catch(function () {}));
    return Promise.all(jobs);
  }).then(function () { Notif.count = 0; updateBadge(); }).catch(function () {});
}

/* ---------- settings views ---------- */
function settingsFoldersHtml() {
  var folders = [
    ['display', 'डिस्प्ले', 'PDF स्टाइल, लेआउट, अक्षर का आकार, एनिमेशन', 'sun', 'saffron', '#/settings/display'],
    ['sync', 'सिंक / ऑफ़लाइन', 'ऑफ़लाइन स्थिति, आख़िरी सिंक, सिंक बटन', 'refresh', 'saffron', '#/settings/sync'],
    ['downloads', 'डाउनलोड', 'सेव की हुई PDF और फ़ाइलें, App Album', 'download', 'maroon', '#/settings/downloads'],
    ['notify', 'सूचनाएँ', 'एडमिन के संदेश और फ़ीडबैक के जवाब', 'bell', 'gold', '#/settings/notify'],
    ['account', 'अकाउंट', Auth.user ? (Auth.user.email || '') : 'Google लॉगिन, आपकी प्रोफ़ाइल', 'user', 'maroon', '#/account'],
    ['ai', 'तत्त्व AI', 'AI से प्रश्न पूछें, ज्ञान चर्चा', 'sparkles', 'saffron', '#/ai'],
    ['support', 'सहायता', 'प्रश्न / फ़ीडबैक भेजें, एडमिन का जवाब देखें', 'help', 'maroon', '#/settings/support'],
    ['album', 'App Album', 'सेव की हुई PDF और तस्वीरें', 'image', 'gold', '#/gallery'],
    ['about', 'जानकारी', 'नीतियाँ, संपर्क, शेयर, रीसेट, वर्शन', 'info', 'gold', '#/settings/about'],
    ['terms', 'नियम और शर्तें', 'ऐप इस्तेमाल करने की शर्तें', 'file', 'maroon', '#/settings/terms']
  ];
  var flags = (S.config && S.config.flags) || {};
  return head('सेटिंग', '', 'saffron', 'settings', true) + folders.filter(function (f) { return !(f[0] === 'support' && flags.support_enabled === false) && !(f[0] === 'ai' && flags.ai_enabled === false); }).map(function (f, i) {
    return '<button class="card tile-row press entry" style="--i:' + i + '" data-href="' + f[5] + '"><span class="ico tone-' + f[4] + '">' + icon(f[3]) + '</span><span class="grow"><b>' + f[1] + (f[0] === 'notify' ? '<span class="badge" id="notifFolderBadge"' + (Notif.count ? '' : ' hidden') + '>' + Notif.count + '</span>' : '') + '</b><small>' + esc(f[2]) + '</small></span><span class="chev">' + icon('chev') + '</span></button>';
  }).join('');
}
function seg(attr, opts, cur) {
  return '<div class="seg">' + opts.map(function (x) { return '<button type="button" ' + attr + '="' + x[0] + '"' + (String(cur) === String(x[0]) ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
}
V.settings = function () {
  var sub = S.route.sub;
  if (sub === 'display') {
    var t = themePref(), fs = fontScale();
    return head('डिस्प्ले', 'थीम, लेआउट, अक्षर का आकार, PDF स्टाइल', 'saffron', 'settings', true) +
      '<div class="card note"><b>थीम</b><div class="actions">' + seg('data-theme-set', [['light', 'लाइट'], ['dark', 'डार्क'], ['system', 'सिस्टम']], t) + '</div></div>' +
      '<div class="card note"><b>PDF सेटिंग</b><div class="actions">' + seg('data-pdfstyle', [['classic', 'Classic'], ['compact', 'Compact'], ['card', 'Card']], pdfStyle()) + '</div></div>' +
      '<div class="card note"><b>लेआउट</b><div class="actions">' + seg('data-layout', [['grid', 'ग्रिड'], ['list', 'सूची']], layoutPref()) + '</div></div>' +
      '<div class="card note"><b>अक्षर का आकार</b><div class="range-row"><span>अ</span><input type="range" id="fontRange" min="0.85" max="1.35" step="0.05" value="' + fs + '" aria-label="अक्षर का आकार"><b id="fontVal">' + Math.round(fs * 100) + '%</b></div><div class="set-sample" id="fontSample">नमूना: सत ग्रंथों के प्रमाण</div></div>' +
      '<div class="card note"><b>एनिमेशन</b><div class="actions">' + seg('data-anim', [['1', 'चालू'], ['0', 'कम']], lsGet('granth-anim', true) === false ? '0' : '1') + '</div></div>';
  }
  if (sub === 'sync') {
    var cat = lsGet('granth-catalog', null);
    return head('सिंक / ऑफ़लाइन', 'ऑफ़लाइन स्थिति, आख़िरी सिंक, सिंक बटन', 'saffron', 'refresh', true) +
      '<div class="card note" id="syncCard"><div class="kv"><span>सूची</span><b>' + (cat ? 'डिवाइस पर सेव है' : (S.source === 'live' ? 'ऑनलाइन मिली' : 'ऐप के साथ आई')) + '</b></div>' +
      '<div class="kv"><span>विषय · ग्रन्थ · प्रमाण</span><b>' + S.topics.length + ' · ' + S.granths.length + ' · ' + S.pramans.length + '</b></div>' +
      '<div class="kv"><span>आख़िरी सिंक</span><b id="syncWhen">' + esc(fmtWhen(lastSyncAt())) + '</b></div>' +
      '<div class="kv"><span>ऑफ़लाइन सेव फ़ाइलें</span><b id="syncFiles">…</b></div>' +
      '<div class="kv"><span>कैश साइज़</span><b id="syncSize">…</b></div>' +
      '<div class="kv"><span>इंटरनेट</span><b>' + (navigator.onLine === false ? 'ऑफ़लाइन' : 'ऑनलाइन') + '</b></div>' +
      '<div class="actions" style="margin-top:12px"><button class="btn primary" id="syncNow">' + icon('refresh') + 'अभी सिंक करें</button><button class="btn" id="clearImg">' + icon('trash') + 'इमेज कैश साफ़ करें</button></div><p class="sub" id="syncMsg" style="color:var(--muted);margin:8px 0 0"></p></div>' +
      '<div class="card note"><b>अपने-आप सिंक</b><div class="actions">' + seg('data-autosync', [['1', 'चालू'], ['0', 'बंद']], lsGet('granth-autosync', true) === false ? '0' : '1') + '</div><small style="color:var(--muted)">चालू होने पर ऐप खुलते ही सूची अपने-आप नई हो जाती है।</small></div>';
  }
  if (sub === 'downloads') {
    return head('डाउनलोड', 'सेव की हुई PDF और फ़ाइलें', 'maroon', 'download', true) +
      '<div class="actions" style="margin:0 0 12px"><label class="btn primary">' + icon('plus') + 'फ़ाइल जोड़ें<input type="file" id="albumAdd" accept="application/pdf,image/*" multiple hidden></label><button class="btn" data-go="highlighter">' + icon('highlighter') + 'Highlight PDF</button></div><div class="album-grid" id="album"></div>';
  }
  if (sub === 'notify') {
    return head('सूचनाएँ', 'एडमिन के संदेश और फ़ीडबैक के जवाब', 'gold', 'bell', true) + '<div id="notifList">' + (Auth.user ? '<div class="skel"></div>' : '<div class="card note"><p>एडमिन के संदेश और जवाब देखने के लिए Google से लॉगिन करें।</p><div class="actions"><button class="btn small" data-go="account">लॉगिन</button></div></div>') + '</div>';
  }
  if (sub === 'support') {
    return V.feedback().replace('फ़ीडबैक</h2>', 'सहायता</h2>');
  }
  if (sub === 'terms') {
    return head('नियम और शर्तें', 'ऐप इस्तेमाल करने की शर्तें', 'maroon', 'file', true) +
      '<a class="card tile-row press" href="terms/"><span class="ico tone-maroon">' + icon('file') + '</span><span class="grow"><b>नियम और शर्तें</b><small>Terms of Use</small></span><span class="chev">' + icon('chev') + '</span></a>' +
      '<a class="card tile-row press" href="privacy/"><span class="ico tone-saffron">' + icon('shield') + '</span><span class="grow"><b>गोपनीयता नीति</b><small>Privacy Policy</small></span><span class="chev">' + icon('chev') + '</span></a>' +
      '<a class="card tile-row press" href="about/"><span class="ico tone-gold">' + icon('info') + '</span><span class="grow"><b>ऐप के बारे में</b><small>About</small></span><span class="chev">' + icon('chev') + '</span></a>';
  }
  if (sub === 'about') {
    return head('जानकारी', 'नीतियाँ, संपर्क, शेयर, रीसेट, वर्शन', 'gold', 'info', true) +
      '<a class="card tile-row press" href="privacy/"><span class="ico tone-maroon">' + icon('shield') + '</span><span class="grow"><b>गोपनीयता नीति</b></span></a>' +
      '<a class="card tile-row press" href="terms/"><span class="ico tone-saffron">' + icon('file') + '</span><span class="grow"><b>नियम और शर्तें</b></span></a>' +
      '<a class="card tile-row press" href="about/"><span class="ico tone-gold">' + icon('info') + '</span><span class="grow"><b>ऐप के बारे में</b></span></a>' +
      '<button class="card tile-row press" id="shareApp"><span class="ico tone-saffron">' + icon('share') + '</span><span class="grow"><b>ऐप शेयर करें</b></span></button>' +
      '<button class="card tile-row press" id="resetSettings"><span class="ico tone-maroon">' + icon('reset') + '</span><span class="grow"><b>सेटिंग रीसेट करें</b><small>थीम, लेआउट, अक्षर का आकार, PDF स्टाइल</small></span></button>' +
      '<p style="color:var(--muted)">वर्शन ' + APP_VERSION + ' · वेब (HTML)</p>';
  }
  return settingsFoldersHtml();
};
function drawNotifs() {
  var box = $('#notifList'); if (!box || !Auth.user) return;
  fetchNotifs().then(function () {
    if (!$('#notifList')) return;
    var h = '<h3 class="section-title">एडमिन के संदेश</h3>';
    h += Notif.msgs.length ? Notif.msgs.map(function (m) {
      var unread = !(m.seen === true || m.seen === 1 || m.seen === '1');
      return '<div class="notif-item' + (unread ? ' unread' : '') + '">' + (m.title ? '<b>' + esc(m.title) + '</b>' : '') + '<p>' + esc(m.message || '') + '</p>' + (m.created_at ? '<small>' + esc(m.created_at) + '</small>' : '') + '</div>';
    }).join('') : '<div class="empty">अभी कोई संदेश नहीं</div>';
    h += '<h3 class="section-title">फ़ीडबैक के जवाब</h3>';
    h += Notif.fb.length ? Notif.fb.map(function (it) {
      var reply = it.admin_reply || it.reply || '';
      var unread = reply && !(it.seen === true || it.seen === 1 || it.seen === '1');
      return '<div class="notif-item' + (unread ? ' unread' : '') + '"><small>' + esc(it.created_at || '') + '</small><p>' + esc(it.message || '') + '</p>' + (reply ? '<div class="reply"><b>एडमिन का जवाब:</b> ' + esc(reply) + '</div>' : '<small>अभी जवाब नहीं आया</small>') + '</div>';
    }).join('') : '<div class="empty">अभी कोई फ़ीडबैक नहीं भेजा गया</div>';
    $('#notifList').innerHTML = h;
    ackNotifs();
  });
}
function bindSettingsX() {
  $$('[data-pdfstyle]').forEach(function (b) { b.addEventListener('click', function () { lsSet('granth-pdf-style', b.getAttribute('data-pdfstyle')); render(); }); });
  $$('[data-layout]').forEach(function (b) { b.addEventListener('click', function () { lsSet('granth-layout', b.getAttribute('data-layout')); applyDisplayPrefs(); render(); }); });
  $$('[data-autosync]').forEach(function (b) { b.addEventListener('click', function () { lsSet('granth-autosync', b.getAttribute('data-autosync') === '1'); render(); }); });
  var fr = $('#fontRange');
  if (fr) fr.addEventListener('input', function () { var v = parseFloat(fr.value); lsSet('granth-font-scale', v); applyDisplayPrefs(); $('#fontVal').textContent = Math.round(v * 100) + '%'; });
  var sn = $('#syncNow');
  if (sn) {
    cacheStats().then(function (c) { var f = $('#syncFiles'), z = $('#syncSize'); if (f) f.textContent = c.files + ' फ़ाइलें'; if (z) z.textContent = fmtBytes(c.bytes); });
    sn.addEventListener('click', function () {
      sn.disabled = true; $('#syncMsg').textContent = 'सिंक हो रहा है…';
      syncNow().then(function () { $('#syncMsg').textContent = 'सिंक पूरा हुआ'; toast('सिंक पूरा हुआ'); }, function () { $('#syncMsg').textContent = navigator.onLine === false ? 'इंटरनेट नहीं है, सेव की हुई सूची चल रही है' : 'सिंक नहीं हो सका'; })
        .then(function () { sn.disabled = false; var w = $('#syncWhen'); if (w) w.textContent = fmtWhen(lastSyncAt()); return cacheStats(); })
        .then(function (c) { var f = $('#syncFiles'), z = $('#syncSize'); if (f) f.textContent = c.files + ' फ़ाइलें'; if (z) z.textContent = fmtBytes(c.bytes); });
    });
    $('#clearImg').addEventListener('click', function () {
      clearImageCache().then(function (n) { toast(n ? n + ' इमेज कैश से हटाई गईं' : 'इमेज कैश पहले से खाली है'); return cacheStats(); }).then(function (c) { var f = $('#syncFiles'), z = $('#syncSize'); if (f) f.textContent = c.files + ' फ़ाइलें'; if (z) z.textContent = fmtBytes(c.bytes); });
    });
  }
  if (S.route.sub === 'downloads') bindGallery();
  if (S.route.sub === 'notify') drawNotifs();
  if (S.route.sub === 'support') bindFeedback();
  var rs = $('#resetSettings');
  if (rs) rs.addEventListener('click', function () {
    var s = sheet('<h3>सेटिंग रीसेट करें</h3><p class="sub">सारी सेटिंग पहले जैसी (डिफ़ॉल्ट) हो जाएँगी। डाउनलोड किए ग्रंथ, पेज और PDF नहीं हटेंगे।</p><div class="actions"><button class="btn" data-rs="no">रद्द करें</button><button class="btn primary" data-rs="yes">रीसेट करें</button></div>', true);
    s.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rs]'); if (!b) return;
      if (b.getAttribute('data-rs') === 'yes') {
        ['granth-theme', 'granth-anim', 'granth-layout', 'granth-font-scale', 'granth-pdf-style', 'granth-autosync'].forEach(function (k) { try { localStorage.removeItem(k); } catch (x) {} });
        applyTheme(themePref()); document.documentElement.classList.remove('no-anim'); applyDisplayPrefs();
        closeSheet(); toast('सेटिंग रीसेट हो गई'); render();
      } else closeSheet();
    });
  });
}

/* ---------- Tatv AI parity: votes, send to admin, PDF actions, ज्ञान चर्चा ---------- */
var votes = lsGet('granth-ai-votes', {});
var flagQ = lsGet('granth-ai-flagq', []);
function aiKey(m, i) { return m.key || ('h' + i + '-' + String(m.text || '').slice(0, 24)); }
function flushFlags() {
  if (!flagQ.length) return Promise.resolve();
  var item = flagQ[0];
  var body = { iid: iid(), kind: item.kind || 'thumbs_down', lang: 'hi', app_version: APP_VERSION };
  Object.keys(item).forEach(function (k) { if (k !== 'key') body[k] = item[k]; });
  return fetch(ADMIN + '/ai/flags', { method: 'POST', headers: appKeyHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(body) }).then(function (r) {
    if (r.status >= 200 && r.status < 300) { flagQ.shift(); lsSet('granth-ai-flagq', flagQ); return flushFlags(); }
    if (r.status === 400 || r.status === 413) { flagQ.shift(); lsSet('granth-ai-flagq', flagQ); return flushFlags(); }
  }).catch(function () {});
}
function queueDown(key, question, answer, reason, quiz) {
  flagQ = flagQ.filter(function (e) { return e.key !== key; });
  var it = { key: key, question: String(question || '').slice(0, 500), answer: String(answer || '').slice(0, 2000), reason: String(reason || '').slice(0, 300), chat: 'web', at: new Date().toISOString() };
  if (quiz) it.quiz = quiz;
  flagQ.push(it); if (flagQ.length > 50) flagQ.shift();
  lsSet('granth-ai-flagq', flagQ);
  return flushFlags();
}
function prevQuestion(i) { for (var j = i - 1; j >= 0; j--) if (chat[j].role === 'user') return chat[j].text; return ''; }
function aiActionsHtml(m, i) {
  if (m.role === 'user' || m.pending) return '';
  var k = aiKey(m, i), v = votes[k] || 0;
  var h = '<div class="ai-acts" data-ai-i="' + i + '">';
  h += '<button type="button" class="ai-act' + (v === 1 ? ' on' : '') + '" data-vote="1" aria-label="पसंद">' + icon('up') + (v === 1 ? 'पसंद ✓' : 'पसंद') + '</button>';
  h += '<button type="button" class="ai-act' + (v === -1 ? ' on' : '') + '" data-vote="-1" aria-label="पसंद नहीं">' + icon('down') + (m.flagState === 'sent' ? 'भेजा ✓' : m.flagState === 'queued' ? 'भेजना बाकी' : 'पसंद नहीं') + '</button>';
  if (m.offerAdmin && !m.adminSent) h += '<button type="button" class="ai-act admin" data-ask-admin>' + icon('send') + 'एडमिन को भेजें</button>';
  if (m.adminSent) h += '<span class="ai-act">एडमिन को भेजा ✓</span>';
  return h + '</div>';
}
function refPdfHtml(r) {
  if (r.type !== 'praman' && r.type !== 'granth') return '';
  var gid = r.type === 'granth' ? r.id : (S.pramanById[r.id] ? S.pramanById[r.id].granth_id : r.granth_id);
  if (!gid) return '';
  var g = S.granthById[gid];
  var h = '<div class="ref-acts"><button type="button" class="ai-act" data-ai-hl="' + esc(gid) + '">' + icon('highlighter') + 'Highlight PDF</button>';
  if (g && /^https?:/.test(g.granthURL || '')) h += '<button type="button" class="ai-act" data-ai-orig="' + esc(gid) + '">' + icon('book') + 'Original PDF</button>';
  return h + '</div>';
}
var QUIZ_LABELS = ['क', 'ख', 'ग', 'घ', 'ङ', 'च'];
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function quizHtml(m, i) {
  var q = m.quiz; if (!q) return '';
  var opts = m.quizOpts || q.options || [];
  var res = m.quizResult;
  var h = '<div class="quiz-card" data-quiz-i="' + i + '">';
  h += opts.map(function (o, k) {
    var cls = '';
    if (res) {
      var ck = res.correct_option != null ? norm(res.correct_option) === norm(o) : (res.correct_index != null && q.options[res.correct_index] != null && norm(q.options[res.correct_index]) === norm(o));
      if (ck) cls = ' right';
      else if (m.quizPick != null && norm(m.quizPick) === norm(o)) cls = ' wrong';
    } else if (m.quizPick != null && norm(m.quizPick) === norm(o)) cls = ' on';
    return '<button type="button" class="quiz-opt' + cls + '" data-quiz-pick="' + esc(o) + '"' + (res || m.quizPick != null ? ' disabled' : '') + '><span class="ql">' + (QUIZ_LABELS[k] || (k + 1)) + ')</span><span>' + esc(o) + '</span></button>';
  }).join('');
  if (res) h += '<div class="quiz-verdict ' + (res.correct === true ? 'ok' : res.correct === false ? 'bad' : '') + '">' + (res.correct === true ? '✓ सही' : res.correct === false ? '✗ गलत' : '•') + (res.feedback ? ' · ' + esc(String(res.feedback).replace(/\*\*/g, '')) : '') + '</div>';
  if (res) h += '<div class="ai-acts"><button type="button" class="ai-act" data-quiz-next>' + icon('chev') + 'नया प्रश्न</button></div>';
  return h + '</div>';
}
function msgHtml(m, i) {
  i = i == null ? chat.indexOf(m) : i;
  if (m.role === 'user') return '<div class="msg user">' + esc(m.text) + '</div>';
  var h = '<div class="msg bot" data-msg-i="' + i + '">' + esc(m.text);
  if (m.quiz) h += quizHtml(m, i);
  var refs = (m.refs || []).filter(function (r) { return r.type === 'praman' || r.type === 'topic' || r.type === 'granth'; });
  if (refs.length) h += '<div class="refs">' + refs.map(function (r) {
    var route = r.type === 'praman' ? '#/pramans?id=' : r.type === 'topic' ? '#/pramans?topic=' : '#/pramans?granth=';
    var sub = r.type === 'praman' ? [r.granth, r.topic].filter(Boolean).join(' · ') : (r.type === 'topic' ? 'विषय' : 'ग्रन्थ');
    return '<button class="ref-card press" data-href="' + route + esc(r.id) + '"><span class="grow"><b>' + esc(r.title || ('#' + r.id)) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span><span class="open-btn">खोलें' + icon('chev') + '</span></button>' + refPdfHtml(r);
  }).join('') + '</div>';
  var src = (m.sources || []).filter(function (s) { return s.url; }).slice(0, 4);
  if (src.length) h += '<div class="refs">' + src.map(function (s) { return '<a class="ref-card" target="_blank" rel="noopener" href="' + esc(s.url) + '"><span class="grow"><b>' + esc(s.title || s.book || s.url) + '</b><small>वेब स्रोत</small></span><span class="open-btn">खोलें' + icon('external') + '</span></a>'; }).join('') + '</div>';
  h += aiActionsHtml(m, i);
  return h + '</div>';
}
var quizMode = false;
var quizAvoid = lsGet('granth-quiz-recent', []);
function redrawChat() {
  var box = $('#chat'); if (!box) return;
  box.innerHTML = chat.map(function (m, i) { return msgHtml(m, i); }).join('') || '<div class="msg bot">सत साहेब जी 🙏 कोई भी प्रश्न पूछें, मैं ग्रंथों के प्रमाण के साथ जवाब दूँगा।</div>';
}
function aiPost(body) {
  var send = function (tok) {
    if (tok) body.id_token = tok;
    return fetch(AI + '/ask', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Granth-Client': 'granth-app-1' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; }); });
  };
  return (Auth.user ? Auth.token() : Promise.resolve(null)).then(send);
}
function answerToMsg(res, q) {
  var m;
  if (res.status === 200 && res.j && typeof res.j.answer === 'string' && res.j.answer.trim()) {
    var refs = res.j.refs || [];
    if (!refs.length && Array.isArray(res.j.cited)) refs = res.j.cited.map(function (id) { var p = S.pramanById[id]; return { type: 'praman', id: id, title: p ? p.title : ('प्रमाण #' + id), granth: p ? p.granth_title : '', topic: p ? p.topic_title : '' }; });
    m = { role: 'bot', text: res.j.answer.trim(), refs: refs, sources: res.j.sources || [], q: q };
    var offer = res.j.ask_admin === true ? true : (typeof res.j.found === 'boolean' ? !res.j.found : res.j.not_found === true);
    if (offer) m.offerAdmin = true;
    if (res.j.next_question && res.j.next_question.id != null && res.j.next_question.text) {
      var nq = res.j.next_question;
      m.quiz = { id: String(nq.id), text: String(nq.text), options: (nq.options || []).filter(function (o) { return typeof o === 'string' && o.trim(); }).slice(0, 6), praman_id: nq.praman_id };
      m.quizOpts = shuffle(m.quiz.options);
      quizAvoid = [m.quiz.id].concat(quizAvoid.filter(function (x) { return x !== m.quiz.id; })).filter(function (x) { return /^[a-f0-9]{16}$/.test(x); }).slice(0, 50);
      lsSet('granth-quiz-recent', quizAvoid);
    }
    if (res.j.quiz_result) m.quizResult = res.j.quiz_result;
  } else if (res.status === 429) m = { role: 'bot', text: 'अभी बहुत सारे प्रश्न आ रहे हैं, थोड़ी देर बाद फिर पूछें।' };
  else m = { role: 'bot', text: 'अभी जवाब नहीं मिल सका, कृपया फिर कोशिश करें।', offerAdmin: true, q: q };
  return m;
}
function chatHistory() { return chat.slice(-8).map(function (m) { return { role: m.role === 'user' ? 'user' : 'assistant', text: String(m.text || '').slice(0, 1500) }; }); }
function askQuiz(question, replyTo, pickIdx) {
  var box = $('#chat'); if (!box) return;
  chat.push({ role: 'user', text: question });
  var pend = { role: 'bot', text: '', pending: true };
  redrawChat();
  box.insertAdjacentHTML('beforeend', '<div class="msg bot" id="quizPend"><span class="typing"><i></i><i></i><i></i></span></div>');
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  var body = { question: question.slice(0, 1000), history: chatHistory().slice(0, -1), app_version: APP_VERSION, iid: iid(), mode: 'gyan_charcha' };
  if (replyTo) body.quiz_reply_to = { question_id: replyTo };
  if (!replyTo && quizAvoid.length) body.avoid_question_ids = quizAvoid;
  aiPost(body).then(function (res) {
    var m = answerToMsg(res, question);
    if (replyTo && m.quizResult) {
      var qi = -1;
      for (var j = chat.length - 1; j >= 0; j--) if (chat[j].quiz && chat[j].quiz.id === replyTo) { qi = j; break; }
      if (qi < 0) for (var k = chat.length - 1; k >= 0; k--) if (chat[k].quiz && !chat[k].quizResult) { qi = k; break; }
      if (qi >= 0) { chat[qi].quizResult = m.quizResult; chat[qi].quizPick = question; }
      delete m.quizResult;
      // The verdict text stays as its own message only if it adds an explanation.
    }
    if (pickIdx != null && replyTo) { /* selection stored above */ }
    chat.push(m); lsSet('granth-chat', chat.slice(-40));
    redrawChat();
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }).catch(function () { chat.push({ role: 'bot', text: 'इंटरनेट नहीं मिल रहा, कनेक्शन जाँचकर फिर पूछें।' }); redrawChat(); });
}
function sendToAdmin(i, btn) {
  var m = chat[i]; if (!m) return;
  var q = m.q || prevQuestion(i);
  if (!q || q.trim().length < 3) { toast('प्रश्न नहीं मिला'); return; }
  btn.disabled = true;
  var body = { iid: iid(), question: q.trim().slice(0, 500), lang: 'hi', platform: 'web' };
  (Auth.user ? Auth.token() : Promise.resolve(null)).then(function (tok) {
    return fetch(ADMIN + '/ai/questions', { method: 'POST', headers: appKeyHeaders(tok ? { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok } : { 'Content-Type': 'application/json' }), body: JSON.stringify(body) });
  }).then(function (r) {
    if (r.status === 200 || r.status === 201 || r.status === 202) { m.adminSent = true; lsSet('granth-chat', chat.slice(-40)); toast('प्रश्न एडमिन को भेज दिया गया'); redrawChat(); }
    else { btn.disabled = false; toast(r.status === 429 ? 'आज की सीमा पूरी हो गई, कल फिर भेजें' : 'अभी नहीं भेज सके, फिर कोशिश करें'); }
  }).catch(function () { btn.disabled = false; toast('इंटरनेट नहीं मिल रहा'); });
}
function bindAiX() {
  var box = $('#chat'); if (!box) return;
  var tools = $('#aiTools');
  if (tools) tools.addEventListener('click', function (e) {
    if (e.target.closest('[data-quiz-start]')) { quizMode = true; askQuiz('ज्ञान चर्चा: मुझसे एक प्रश्न पूछिए', null); }
  });
  box.addEventListener('click', function (e) {
    var vb = e.target.closest('[data-vote]');
    if (vb) {
      var i = num(vb.closest('[data-ai-i]').getAttribute('data-ai-i')), m = chat[i]; if (!m) return;
      var k = aiKey(m, i), want = num(vb.getAttribute('data-vote'));
      if (want === 1) { votes[k] = votes[k] === 1 ? 0 : 1; lsSet('granth-ai-votes', votes); redrawChat(); return; }
      if (votes[k] === -1) { votes[k] = 0; lsSet('granth-ai-votes', votes); redrawChat(); return; }
      var s = sheet('<h3>क्या गलत लगा?</h3><p class="sub">चाहें तो कारण लिखें (ज़रूरी नहीं)</p><label class="field"><textarea id="downReason" maxlength="300" placeholder="कारण…"></textarea></label><div class="actions"><button class="btn" data-dn="no">रद्द करें</button><button class="btn primary" data-dn="yes">भेजें</button></div>', true);
      s.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-dn]'); if (!b) return;
        if (b.getAttribute('data-dn') === 'yes') {
          votes[k] = -1; lsSet('granth-ai-votes', votes);
          var quiz = null;
          if (m.quiz) quiz = { question_id: String(m.quiz.id).slice(0, 64), text: String(m.quiz.text).slice(0, 500), options: m.quiz.options.slice(0, 8), correct_index: m.quizResult && m.quizResult.correct_index != null ? m.quizResult.correct_index : null, selected_index: null };
          m.flagState = 'queued';
          queueDown(k, m.q || prevQuestion(i), m.text, $('#downReason', s).value, quiz).then(function () { m.flagState = flagQ.some(function (x) { return x.key === k; }) ? 'queued' : 'sent'; lsSet('granth-chat', chat.slice(-40)); redrawChat(); });
          toast('धन्यवाद, आपकी राय दर्ज हो गई');
        }
        closeSheet(); redrawChat();
      });
      return;
    }
    var ab = e.target.closest('[data-ask-admin]');
    if (ab) { sendToAdmin(num(ab.closest('[data-msg-i]').getAttribute('data-msg-i')), ab); return; }
    var hl = e.target.closest('[data-ai-hl]');
    if (hl) {
      var gid = hl.getAttribute('data-ai-hl'), list = S.pramansByGranth[gid] || [], g = S.granthById[gid];
      if (!list.length) { toast('इस ग्रन्थ में प्रमाण नहीं हैं'); return; }
      toast('PDF बन रही है…');
      renderPramanPages(list, g ? g.title : '').then(function (b) { return sendToHighlighter(b, (g ? g.title : 'granth').slice(0, 60) + '.pdf'); }).catch(function () { toast('PDF नहीं बन सकी'); });
      return;
    }
    var og = e.target.closest('[data-ai-orig]');
    if (og) { var g2 = S.granthById[og.getAttribute('data-ai-orig')]; if (g2 && g2.granthURL) openViewer(g2.title, frameUrl(g2.granthURL), g2.granthURL); else toast('Original PDF अभी उपलब्ध नहीं है'); return; }
    var qp = e.target.closest('[data-quiz-pick]');
    if (qp && !qp.disabled) {
      var qi = num(qp.closest('[data-quiz-i]').getAttribute('data-quiz-i')), qm = chat[qi]; if (!qm || !qm.quiz) return;
      qm.quizPick = qp.getAttribute('data-quiz-pick');
      askQuiz(qm.quizPick, qm.quiz.id);
      return;
    }
    if (e.target.closest('[data-quiz-next]')) { askQuiz('नया प्रश्न पूछिए', null); }
  });
}

/* ---------- presence: GUSER TIME heartbeats (CONTRACT §19.1), same body as Flutter ---------- */
var PresenceX = { fg: false, timer: null, lastScreen: null, pending: false, token: null };
function presenceScreen() {
  var r = S.route || parseRoute(), n = r.name;
  var s = n === 'dashboard' ? 'home' : n === 'granths' ? (r.params.get('r') ? 'folder' : 'folders') : n === 'pramans' ? ((r.params.get('granth') || r.params.get('id')) ? 'reader' : 'pramans') : n === 'pdfs' ? 'granth-pdfs' : n === 'books' ? 'bhakti-books' : n === 'settings' || n === 'account' ? 'page' : n === 'feedback' ? 'page' : n;
  s = String(s).toLowerCase();
  return /^[a-z0-9_-]{1,24}$/.test(s) ? s : null;
}
function presenceBody() {
  var b = { install_id: iid() };
  if (Auth.user && /^[A-Za-z0-9_-]{1,128}$/.test(Auth.user.uid)) b.uid = Auth.user.uid;
  var sc = presenceScreen(); if (sc) b.screen = sc;
  b.platform = 'web';
  b.app_version = APP_VERSION;
  return b;
}
function presenceSend(kind, closing) {
  if (kind === 'heartbeat' && PresenceX.pending) return;
  if (kind === 'heartbeat') PresenceX.pending = true;
  var done = function () { if (kind === 'heartbeat') PresenceX.pending = false; };
  var go2 = function (tok) {
    var b = presenceBody();
    if (tok) b.id_token = tok;
    if (tok) PresenceX.token = tok;
    if (kind === 'heartbeat') PresenceX.lastScreen = b.screen;
    try {
      fetch(ADMIN + '/presence/' + kind, { method: 'POST', headers: appKeyHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(b), keepalive: true }).catch(function () {});
    } catch (e) {}
    done();
  };
  if (closing) { go2(PresenceX.token || Auth.idToken); return; }
  (Auth.user ? Auth.token().catch(function () { return null; }) : Promise.resolve(null)).then(go2, function () { go2(null); });
}
function presenceEnter() {
  if (PresenceX.fg) return;
  PresenceX.fg = true;
  clearInterval(PresenceX.timer);
  PresenceX.timer = setInterval(function () { if (PresenceX.fg) presenceSend('heartbeat'); }, 20000);
  presenceSend('heartbeat');
}
function presenceLeave() {
  if (!PresenceX.fg) return;
  PresenceX.fg = false;
  clearInterval(PresenceX.timer); PresenceX.timer = null;
  presenceSend('leave', true);
}
function presenceNav() {
  if (!PresenceX.fg) return;
  if (presenceScreen() === PresenceX.lastScreen) return;
  presenceSend('heartbeat');
}
function startPresence() {
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') presenceLeave(); else presenceEnter(); });
  window.addEventListener('pagehide', presenceLeave);
  window.addEventListener('pageshow', function () { if (document.visibilityState !== 'hidden') presenceEnter(); });
  if (document.visibilityState !== 'hidden') presenceEnter();
}

/* ---------- foreground time for /events (fg_s, watch_s) ---------- */
var fgStart = Date.now(), fgMs = lsGet('granth-fg-ms', 0) || 0;
function fgTick() { if (document.visibilityState !== 'hidden') { fgMs += Date.now() - fgStart; } fgStart = Date.now(); lsSet('granth-fg-ms', fgMs); }
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') fgTick(); else fgStart = Date.now(); });

function boot() {
  buildChrome();
  $('#app').hidden = false;
  window.addEventListener('hashchange', function () { S.depth++; onRoute(); });
  S.route = parseRoute();
  render();
  requestAnimationFrame(function () { requestAnimationFrame(dismissLoader); });
  Promise.all([loadConfig(), loadCatalog()]).then(function () { indexData(); render(); renderGate(); });
  loadFirebase();
  checkAppUpdate();
  installBanner();
  startPresence();
  setTimeout(function () { fetchNotifs(); flushFlags(); }, 4000);
  setInterval(function () { if (lsGet('granth-autosync', true) !== false && navigator.onLine !== false && document.visibilityState !== 'hidden') syncNow().catch(function () {}); }, 120000);
  setTimeout(flushEvents, 8000);
  setInterval(flushEvents, 60000);
  window.addEventListener('pagehide', flushEvents);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
setTimeout(dismissLoader, 6000);

window.GranthWeb = { state: S, renderPdf: renderPramanPages };
})();
