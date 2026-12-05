// Service worker do QBAFO: guarda o jogo no celular para funcionar sem internet.
// Ao publicar uma versão nova, mude o número em VERSAO para os celulares baixarem a atualização.
const VERSAO = 'qbafo-v12';
const ARQUIVOS = [
  './', './index.html', './qbafo.html', './decida.html', './trancar.html', './glass.css', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png',
  './vendor/peerjs.min.js', './vendor/qrcode.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // As cartas: primeiro a versão da internet (para uma senha nova valer na hora), senão a guardada
  if (url.pathname.endsWith('/cartas.trancado')){
    e.respondWith(caches.open(VERSAO).then(async cache => {
      try { const res = await fetch(req); if (res.ok) cache.put(req, res.clone()); return res; }
      catch (err) { return (await cache.match(req, {ignoreSearch: true})) || Response.error(); }
    }));
    return;
  }
  // O resto: responde com o que está guardado e busca a versão nova em segundo plano.
  // ignoreSearch: o link de convite (?sala=...) abre o mesmo index.html guardado
  e.respondWith(caches.open(VERSAO).then(async cache => {
    const guardado = await cache.match(req, {ignoreSearch: true}) ||
                     (req.mode === 'navigate' ? await cache.match('./index.html') : undefined);
    const rede = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => guardado);
    return guardado || rede;
  }));
});
