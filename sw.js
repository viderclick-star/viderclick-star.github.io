const CACHE = 'cdh-v4.0';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './barcode-detector.js', './zxing_reader.wasm', './ico/logo.webp', './favicon.png', './ico/record.webp', './ico/video.webp', './ico/pack.webp', './ico/packed.webp', './ico/orders.webp', './ico/scan.webp', './ico/process.webp', './ico/ship.webp', './ico/track.webp', './ico/return.webp', './ico/cancel.webp', './ico/check.webp', './ico/library.webp', './ico/upload.webp', './ico/share.webp', './ico/sync.webp', './ico/settings.webp', './ico/account.webp', './ico/stats.webp', './ico/report.webp', './ico/bell.webp', './ico/qr.webp', './ico/storage.webp', './ico/trash.webp'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  const offline = () => caches.match(r, {ignoreSearch: true}).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
  // Yêu cầu có tham số (?t=, ?v=, ?sync=): luôn lấy từ máy chủ, không lưu vào bộ nhớ đệm
  if (u.search) { e.respondWith(fetch(r).catch(offline)); return; }
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(offline));
});
