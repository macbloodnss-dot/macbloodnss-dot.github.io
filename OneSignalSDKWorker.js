importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
// Needs internet: always loads the latest page, with a short message when offline
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).catch(() =>
    new Response("You are offline. Connect to the internet to use MAC Blood Bank. Organised by NSS Unit No. 24, Mar Athanasius College (Autonomous), Kothamangalam",
      { headers: { "Content-Type": "text/plain" } })));
});
