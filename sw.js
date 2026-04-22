const CACHE_NAME = 'quiz-anime-v1';
const assets = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/perguntas.json',
  '/assets/luffy.png',
  '/assets/fundo.png'
  // Adicione todos os seus assets aqui
];

// Instala o Service Worker e guarda os arquivos no cache
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// Responde com o cache quando estiver offline
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});