/* sw.js — the dashboard's service worker. It does ONE thing: show the push
   notifications the server sends (the Logger's "rest is over"). It has no fetch
   handler, so it never caches or changes how pages load.
   Registered by logger.html when you turn on the 🔔 on the rest clock. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  // Apple requires every push to show a notification, so this always shows one.
  e.waitUntil(self.registration.showNotification(d.title || 'Rest over', {
    body: d.body || '',
    tag: d.tag || 'rest-timer',
    renotify: true,
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [220, 120, 220],
    data: { url: d.url || '/group.html?g=training#logger' },
  }));
});

// tapping it brings the app back on the Logger
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/group.html?g=training#logger';
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if ('focus' in c) { try { await c.focus(); return; } catch (err) {} }
    }
    if (self.clients.openWindow) await self.clients.openWindow(url);
  })());
});
