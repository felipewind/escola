// Service worker do app instalável (PWA).
// A versão vem do endereço de registro (sw.js?v=VERSAO, em js/app.js).
// Cada versão tem seu próprio cache; ao ativar, os caches antigos são apagados
// e a versão nova assume o controle na hora, sem prender ninguém numa versão velha.
const VERSAO = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = `escola-${VERSAO}`;
const v = c => `${c}?v=${VERSAO}`;

const ARQUIVOS = [
  './',
  'index.html',
  v('manifest.webmanifest'),
  v('css/base.css'),
  v('css/temas/neutro.css'), v('css/temas/capivara.css'), v('css/temas/guerreiro.css'),
  v('js/app.js'), v('js/audio.js'), v('js/jornada.js'), v('js/matematica.js'),
  v('js/portugues.js'), v('js/progresso.js'), v('js/recompensas.js'),
  v('js/explicacoes/comum.js'), v('js/explicacoes/soma.js'), v('js/explicacoes/subtracao.js'),
  v('js/explicacoes/multiplicacao.js'), v('js/explicacoes/divisao.js'),
  v('dados/portugues-3ano.json'), v('dados/portugues-6ano.json'),
  'img/icone.svg', 'img/capivara.svg', 'img/guerreiro.svg',
  'img/app/icone-192.png', 'img/app/icone-512.png',
  'img/app/icone-maskable-192.png', 'img/app/icone-maskable-512.png', 'img/app/apple-touch-icon.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n.startsWith('escola-') && n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Página: sempre tenta a rede primeiro (para receber versões novas); sem internet, usa o cache.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put('./', copia)); return r; })
        .catch(() => caches.match('./', { cacheName: CACHE }))
    );
    return;
  }

  // Demais arquivos têm ?v= no endereço: o cache desta versão responde; o resto vem da rede.
  e.respondWith(
    caches.match(req, { cacheName: CACHE }).then(salvo => salvo || fetch(req).then(r => {
      if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return r;
    }))
  );
});
