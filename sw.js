/* Service worker: deja la guía disponible sin conexión */
const VERSION = 'paula-v2';
const CORE = [
  './', './index.html', './manifest.webmanifest', './css/styles.css',
  './js/worldmask.js', './js/data-trip.js', './js/data-general.js', './js/data-phrases.js', './js/data-options.js',
  './js/data-europa.js', './js/data-oriente.js', './js/data-asia.js', './js/data-africa.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-64.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // APIs en vivo (tasas, clima, traducción): siempre a la red
  if (/open\.er-api\.com|open-meteo\.com|mymemory\.translated\.net|jsdelivr\.net/.test(url.host) || url.pathname.startsWith('/api/')) return;
  // Fuentes de Google: caché primero
  if (/fonts\.(googleapis|gstatic)\.com/.test(url.host)) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit))));
    return;
  }
  if (url.origin !== location.origin) return;
  // Archivos del sitio: red primero (para recibir actualizaciones), caché si no hay conexión
  e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html'))));
});
