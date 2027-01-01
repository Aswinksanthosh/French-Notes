// Service worker. Two jobs: (1) lets Chrome/Android offer "install to home screen", and
// (2) lets the site open with no internet (class, bus, aeroplane mode).
//
// How it works (kept simple on purpose):
//  - install:  saves the pages and small files listed in PRECACHE in a cache called french-notes-<VERSION>.
//  - requests: for this site's own files it asks the network FIRST, so a phone that is online always gets
//    the newest notes. If the network fails, answers with a server error, or is slower than NETWORK_WAIT_MS,
//    the saved copy is used instead. Every good network answer is saved again, so the copy stays fresh.
//  - activate: deletes every older french-notes-* cache, then takes over the open pages.
//  - Other sites (Google sign-in, Firebase, the word-meaning service) are never touched: they need the internet anyway.
//
// UPDATES: the browser checks this file on every visit. Change it in ANY way (for example bump VERSION) and the new
// worker installs by itself on the next visit, so an update always reaches an installed phone. Because pages are
// fetched network-first, new notes also reach phones without touching this file.
// Add a page to PRECACHE only if it must work offline straight after the very first visit; every page that was
// opened once while online is saved anyway.

const VERSION = 'v16';
const PREFIX = 'french-notes-';
const CACHE = PREFIX + VERSION;
const NETWORK_WAIT_MS = 4000; // a slow network gives up after this long when a saved copy exists
const PRECACHE = [
  'index.html', 'plan.html', 'session.html', 'speaking.html', 'private.html', 'a2-adjectives-adverbs.html',
  'voice-ui.css', 'voice-ui.js', 'gemini-rules.js', 'a2-gemini-data.js',
  'plan-data.js', 'speaking-data.js', 'study-timer.js', 'device-guard.js', 'cloud-sync.js',
  'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // One file at a time, so a missing file never stops the worker from installing.
    await Promise.all(PRECACHE.map(async (file) => {
      try {
        const res = await fetch(new Request(file, { cache: 'reload' }));
        if (res.status === 200) await cache.put(file, res);
        else console.warn('[service worker] could not save', file, 'status', res.status);
      } catch (err) {
        console.warn('[service worker] could not save', file, err);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      for (const name of await caches.keys()) {
        if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
      }
    } catch (err) {
      console.warn('[service worker] could not delete old caches', err);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return; // other sites: the browser handles them
  if (req.headers.has('range')) return; // partial downloads (audio, video) are never cached
  event.respondWith(answer(req, event));
});

/** The saved copy of a request, or undefined. An exact match wins over one that differs only in ?v=... */
async function findSaved(req) {
  const cache = await caches.open(CACHE);
  let hit = await cache.match(req);
  if (!hit) hit = await cache.match(req, { ignoreSearch: true });
  if (!hit && req.mode === 'navigate' && new URL(req.url).pathname.endsWith('/')) hit = await cache.match('index.html');
  return hit;
}

/** Saves a good network answer. For files named ...?v=N only the newest copy of that file is kept. */
function remember(req, res, event) {
  if (res.status !== 200 || res.type !== 'basic') return;
  const copy = res.clone();
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await cache.put(req, copy);
      const url = new URL(req.url);
      if (!url.searchParams.has('v')) return;
      for (const old of await cache.keys()) {
        const o = new URL(old.url);
        if (o.pathname === url.pathname && o.search !== url.search) await cache.delete(old);
      }
    }).catch((err) => console.warn('[service worker] could not save', req.url, err)),
  );
}

async function answer(req, event) {
  const saved = await findSaved(req);
  const network = fetch(req).then((res) => {
    remember(req, res, event);
    return res;
  });
  event.waitUntil(network.catch(() => {})); // keep the worker alive so a slow answer is still saved
  if (!saved) return network; // nothing saved yet: only the network can answer (the browser's offline page if it fails)
  let timer;
  const tooSlow = new Promise((resolve) => {
    timer = setTimeout(() => resolve(saved), NETWORK_WAIT_MS);
  });
  try {
    const res = await Promise.race([network, tooSlow]);
    return res.status >= 500 ? saved : res;
  } catch (err) {
    return saved; // offline
  } finally {
    clearTimeout(timer);
  }
}
