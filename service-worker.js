const CACHE_NAME = "calculo-km-litros-v1";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./Css/style.css",
    "./Script/script.js",
    "./Images/logotipo.png",
    "./Images/icon-192.png",
    "./Images/icon-512.png"
];

// Instalar e armazenar arquivos
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(ARQUIVOS))
            .then(() => self.skipWaiting())
    );
});

// Remover caches antigos
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((nomes) =>
            Promise.all(
                nomes
                    .filter((nome) =>
                        nome.startsWith("calculo-km-litros-") &&
                        nome !== CACHE_NAME
                    )
                    .map((nome) => caches.delete(nome))
            )
        ).then(() => self.clients.claim())
    );
});

// Usar arquivos locais quando estiver offline
self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin ||
        !url.pathname.startsWith(
            new URL(self.registration.scope).pathname
        )) {
        return;
    }

    event.respondWith(
        fetch(event.request).catch(() =>
            caches.match(event.request)
        )
    );
});