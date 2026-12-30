/* CalculoKmLitros | Service Worker
   Cache local dos arquivos do app; atualização ativada após confirmação.
   Ao publicar mudanças, incremente a versão CACHE_NAME. */

const CACHE_NAME = "calculo-km-litros-v5";

// Recursos essenciais para o uso offline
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

// Instalar a nova versao sem ativar imediatamente
// Instala e prepara o cache; não ativa a versão nova imediatamente
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(ARQUIVOS))
    );
});

// Ativar somente quando o usuario autorizar
// Recebe o pedido de atualização confirmado pelo usuário
self.addEventListener("message", (event) => {
    if (event.data &&
        event.data.type === "ATIVAR_ATUALIZACAO") {
        self.skipWaiting();
    }
});

// Remover caches antigos
// Remove versões antigas do cache e assume o controle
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

// Rede primeiro, cache quando estiver offline
// Prioriza a rede; utiliza cache quando offline, apenas no escopo do PWA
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