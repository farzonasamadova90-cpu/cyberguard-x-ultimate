"use strict";

/* CYBERGUARD X — сервис-воркер: сохраняет все файлы сайта на устройстве,
   чтобы приложение работало без интернета. Сначала пробует сеть (чтобы
   подхватывать обновления), без сети — отдаёт сохранённую копию.
   При изменении списка файлов увеличьте номер версии. */

const CACHE_NAME = "cyberguard-x-final-v10";
const ASSETS = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./guard-plus.js",
    "./radar-v4.js",
    "./wow-features.js",
    "./wireless-lab.js",
    "./trainer.js",
    "./quality-lab.js",
    "./report-police.js",
    "./manifest.json",
    "./icons/icon.svg",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./icons/icon-maskable-512.png",
    "./fonts/inter-cyrillic-ext-wght-normal.woff2",
    "./fonts/inter-cyrillic-wght-normal.woff2",
    "./fonts/inter-latin-ext-wght-normal.woff2",
    "./fonts/inter-latin-wght-normal.woff2"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;
    if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
    event.respondWith(
        fetch(request)
            .then(response => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
                }
                return response;
            })
            // Без сети: страница с параметрами тоже открывается из сохранённого index.html
            .catch(() => caches.match(request, { ignoreSearch: request.mode === "navigate" }))
    );
});
