/* Granth Web service worker.
   Cache-first with background stale-while-revalidate for the static app shell,
   so repeat opens come straight from the cache. Dynamic APIs are never cached. */
'use strict';

var VERSION = 'granth-html-v2';
var PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './favicon.png',
  './highlighter/lib/pdf.worker.min.js',
  './highlighter/lib/jspdf.umd.min.js',
  './highlighter/lib/pdf.min.js',
  './favicon.ico',
  './css/app.css',
  './js/app.js',
  './js/india.js',
  './icons/Icon-192.png',
  './icons/Icon-512.png',
  './icons/Icon-maskable-192.png',
  './icons/Icon-maskable-512.png',
  './assets/fonts/DMSans-Regular.ttf',
  './assets/fonts/DMSans-SemiBold.ttf',
  './assets/fonts/NotoSansDevanagari-Regular.ttf',
  './assets/fonts/NotoSansDevanagari-SemiBold.ttf',
  './assets/fonts/TiroDevanagariSanskrit-Regular.ttf',
  './assets/fonts/YatraOne-Devanagari.ttf',
  './assets/fonts/YatraOne-Latin.ttf',
  './assets/brand/app_logo.png',
  './assets/brand/counter/click.wav',
  './assets/brand/counter/corner.png',
  './assets/brand/counter/hero.png',
  './assets/brand/counter/deity_brahma_savitri.png',
  './assets/brand/counter/deity_durga.png',
  './assets/brand/counter/deity_ganesha.png',
  './assets/brand/counter/deity_kabir.png',
  './assets/brand/counter/deity_shiva_parvati.png',
  './assets/brand/counter/deity_vishnu_lakshmi.png',
  './assets/brand/login/mandala_back.png',
  './assets/brand/login/mandala_center.png',
  './assets/brand/login/mandala_front.png',
  './assets/brand/aarti/manglacharan.m4a',
  './about/',
  './about/index.html',
  './about/logo.png',
  './privacy/',
  './privacy/index.html',
  './terms/',
  './terms/index.html',
  './open/',
  './open/index.html',
  './highlighter/',
  './highlighter/index.html',
  './assets/brand/ebook/covers/bhaktisebhagwantak.jpg',
  './assets/brand/ebook/covers/andhshradha.jpg',
  './assets/brand/ebook/covers/garimagitaki.jpg',
  './assets/brand/ebook/covers/muktibodh.jpg',
  './assets/brand/ebook/covers/kabirbadayakrishna.jpg',
  './assets/brand/ebook/covers/gyanganga.jpg',
  './assets/brand/ebook/covers/kabirsagarkasarlarth.jpg',
  './assets/brand/ebook/covers/adhyatmgyanroopitobkagola.jpg',
  './assets/brand/ebook/covers/kkkr.jpg',
  './assets/brand/ebook/covers/dhartiparavtar.jpg',
  './assets/brand/ebook/covers/bhaktibodhhindilts1.jpg',
  './assets/brand/ebook/covers/dhartiuparswarg.jpg',
  './assets/brand/ebook/covers/jeenekirah.jpg',
  './assets/brand/ebook/covers/aag.jpg',
  './assets/brand/ebook/covers/gitateragyanamritfull.jpg',
  './data/config.json',
  './data/content.json',
  './data/topics.json',
  './data/granths.json',
  './data/pramans.json'
];

var EXCLUDE_HOST = [/(^|\.)workers\.dev$/, /(^|\.)googleapis\.com$/, /(^|\.)firebaseapp\.com$/, /(^|\.)gstatic\.com$/];

function isExcluded(url) {
  if (url.origin !== self.location.origin) return true;
  if (EXCLUDE_HOST.some(function (re) { return re.test(url.hostname); })) return true;
  if (url.pathname.indexOf('/__/') !== -1) return true;
  if (/\/sw\.js$/.test(url.pathname)) return true;
  return false;
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VERSION).then(function (cache) {
      // Add one by one so a single missing file does not fail the whole install.
      return Promise.all(PRECACHE.map(function (u) {
        return cache.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION && k.indexOf('granth-html-') === 0; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function cacheable(res) {
  return res && res.ok && res.status === 200 && (res.type === 'basic' || res.type === 'default');
}

function fromNetwork(req, cache, key) {
  return fetch(req).then(function (res) {
    if (cacheable(res)) cache.put(key, res.clone()).catch(function () {});
    return res;
  });
}

function matchCached(cache, req, url) {
  return cache.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    // Directory URLs: /about/ is stored as /about/ or /about/index.html
    if (/\/$/.test(url.pathname)) return cache.match(url.pathname + 'index.html', { ignoreSearch: true });
    if (req.mode === 'navigate' && !/\.[a-z0-9]+$/i.test(url.pathname)) return cache.match(url.pathname + '/', { ignoreSearch: true });
    return undefined;
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (isExcluded(url)) return;
  // Media range requests go to the network untouched.
  if (req.headers.has('range')) return;

  e.respondWith(
    caches.open(VERSION).then(function (cache) {
      return matchCached(cache, req, url).then(function (hit) {
        var refresh = fromNetwork(req, cache, req);
        if (hit) {
          // Serve the cached copy now, refresh it in the background.
          e.waitUntil(refresh.catch(function () {}));
          return hit;
        }
        return refresh.catch(function () {
          if (req.mode === 'navigate') {
            return cache.match('./index.html').then(function (idx) { return idx || Response.error(); });
          }
          return Response.error();
        });
      });
    })
  );
});
