const CACHE_NAME = 'fisilti-v3';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './seed-boks.webm'
];

// Sık güncellenen, hafif dosyalar: her zaman ÖNCE AĞDAN dene — yeni yüklediğin
// sürüm telefonuna hemen yansısın; ağ yoksa önbellekteki en son sürüme düş.
const NETWORK_FIRST_FILES = ['index.html', 'manifest.json', 'sw.js'];
// Nadiren değişen, ağır dosyalar: önce önbellekten ver (hız ve mobil veri tasarrufu).
const CACHE_FIRST_FILES = ['seed-boks.webm', 'icon-192.png', 'icon-512.png', 'icon-192-maskable.png', 'icon-512-maskable.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // addAll hepsi-ya-da-hiçbiri çalışır; büyük ses dosyası tek başına başarısız olursa
      // diğer dosyaların önbelleğe alınmasını engellemesin diye tek tek deniyoruz.
      Promise.allSettled(APP_SHELL.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function fileNameOf(request){
  try{
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return null;
    return url.pathname.split('/').pop() || 'index.html';
  }catch(e){ return null; }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const name = fileNameOf(event.request);
  const isNavigation = event.request.mode === 'navigate';
  const isNetworkFirst = isNavigation || (name !== null && NETWORK_FIRST_FILES.includes(name));

  if (isNetworkFirst){
    // Ağ öncelikli: her açılışta güncel sürümü almaya çalış, sadece çevrimdışıyken önbelleğe düş.
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => cached || caches.match('./index.html'))
        )
    );
    return;
  }

  // Diğer her şey (ikonlar, ses dosyası vb.): önbellek öncelikli
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => cached);
    })
  );
});
