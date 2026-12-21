// Eski Namaz Yoklama kabuğunu kaldırır ve kullanıcıyı yeni adrese gönderir.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: 'window' });
    windows.forEach(client => client.navigate('https://namaz-yoklama-pwa.onrender.com/').catch(() => {}));
  })());
});
