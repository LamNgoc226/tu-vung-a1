// Lưu trang vào máy để dùng offline. Sau mỗi lần cập nhật tệp, tăng số phiên bản (v9 → v10…).
const CACHE = 'english-by-noc-v9';
const FILES = ['./', 'index.html', 'grammar.js', 'grammar.json', 'sync.js', 'firebase-config.js', 'manifest.webmanifest', 'audio.json','guide.json','icon-180.png','icon-192.png','icon-512.png','listening.json','speaking.json','stories.json','talk.json','tstories.json','think.json','topics.json','words-a1.json','words-a2.json','words-b1.json','words-b2.json','words-c1.json','words-c2.json','writing.json'];

self.addEventListener('install', e => {
  // Tệp nào thiếu thì bỏ qua, không làm hỏng việc cài đặt.
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(FILES.map(f => c.add(f).catch(() => null))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Có mạng: lấy bản mới rồi lưu lại. Mất mạng: dùng bản đã lưu.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;
  // File âm thanh lớn: tải thẳng từ mạng (không lưu offline).
  if (url.pathname.endsWith('.mp3')) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
