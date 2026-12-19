/* Tryb offline: wszystkie pliki kursu są zapisywane w pamięci urządzenia przy pierwszym otwarciu. */
const CACHE='geodezja-a717e87346';
const FILES=[
  './',
  './app.css',
  './fonts/Barlow-400-latin-ext.woff2',
  './fonts/Barlow-400-latin.woff2',
  './fonts/Barlow-400i-latin-ext.woff2',
  './fonts/Barlow-400i-latin.woff2',
  './fonts/Barlow-500-latin-ext.woff2',
  './fonts/Barlow-500-latin.woff2',
  './fonts/Barlow-600-latin-ext.woff2',
  './fonts/Barlow-600-latin.woff2',
  './fonts/Barlow-700-latin-ext.woff2',
  './fonts/Barlow-700-latin.woff2',
  './fonts/BarlowSemiCondensed-600-latin-ext.woff2',
  './fonts/BarlowSemiCondensed-600-latin.woff2',
  './fonts/BarlowSemiCondensed-700-latin-ext.woff2',
  './fonts/BarlowSemiCondensed-700-latin.woff2',
  './fonts/fonts.css',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './index.html',
  './js/app.js',
  './js/c1-podstawy.js',
  './js/c2-pomiary.js',
  './js/c3-obliczenia.js',
  './js/c4-mapy.js',
  './js/c5-prawo.js',
  './js/c6-praktyka.js',
  './js/core.js',
  './js/slownik.js',
  './js/widgets-a.js',
  './js/widgets-b.js',
  './js/widgets-c.js',
  './js/zlecenia.js',
  './manifest.webmanifest'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>r.mode==='navigate'?caches.match('./index.html'):undefined)))
});
