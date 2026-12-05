// Service worker do QBAFO: guarda o jogo no celular para funcionar sem internet.
// Ao publicar uma versão nova, mude o número em VERSAO para os celulares baixarem a atualização.
const VERSAO = 'qbafo-v14';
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
  // As páginas (menu e jogos): primeiro a versão da internet, para atualização aparecer na hora;
  // sem internet (ou se demorar mais de 4 s), abre a guardada.
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')){
    e.respondWith(caches.open(VERSAO).then(async cache => {
      const guardado = () => cache.match(req, {ignoreSearch: true}).then(r => r || cache.match('./index.html'));
      try {
        const res = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error('lento')), 4000))]);
        if (res.ok){ cache.put(req, res.clone()); return res; }
        return (await guardado()) || res;
      } catch (err) { return (await guardado()) || Response.error(); }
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
