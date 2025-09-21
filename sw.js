self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('gzmarkweb-v1').then((cache) => {
      return cache.addAll([
        './',
        './index.html',
        './src/style.css',
        './src/style.js',
        './src/jquery-2.0.0.min.js',
        './src/jquery.dataTables.min.css',
        './src/jquery.dataTables.min.js',
        './dist/jquery.cropit.js',
        './src/dataop.js',
        './src/save.js'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});