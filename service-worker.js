const CACHE_NAME = "tuff-calc-v1";

const FILES = [
    "./",
    "./index.html",
    "./manifest.json",
    "./Line Noise - Magenta Moon (Part II).mp3"
];

self.addEventListener("install", e => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
    );
});

self.addEventListener("fetch", e => {
    e.respondWith(
        caches.match(e.request).then(res => res || fetch(e.request))
    );
});