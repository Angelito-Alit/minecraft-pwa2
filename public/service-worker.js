// Nombre del caché
const CACHE_NAME = 'minecraft-pwa-v1';

// Archivos que se guardarán en caché (App Shell)
const ARCHIVOS_CACHE = [
  '/',
  '/index.html',
  '/manifest.json'
];

// Instalar Service Worker y guardar archivos en caché
self.addEventListener('install', function(evento) {
  console.log('Service Worker: Instalando...');
  
  evento.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('Service Worker: Archivos en caché');
        return cache.addAll(ARCHIVOS_CACHE);
      })
      .catch(function(error) {
        console.log('Error al cachear archivos:', error);
      })
  );
  
  // Forzar que el Service Worker se active inmediatamente
  self.skipWaiting();
});

// Activar Service Worker y limpiar cachés antiguos
self.addEventListener('activate', function(evento) {
  console.log('Service Worker: Activado');
  
  evento.waitUntil(
    caches.keys().then(function(nombres) {
      return Promise.all(
        nombres.map(function(nombre) {
          // Si hay un caché viejo, eliminarlo
          if (nombre !== CACHE_NAME) {
            console.log('Service Worker: Eliminando caché antiguo:', nombre);
            return caches.delete(nombre);
          }
        })
      );
    })
  );
  
  // Tomar control de todas las páginas inmediatamente
  return self.clients.claim();
});

// Interceptar peticiones y servir desde caché
self.addEventListener('fetch', function(evento) {
  evento.respondWith(
    caches.match(evento.request)
      .then(function(respuesta) {
        // Si está en caché, devolver desde caché
        if (respuesta) {
          return respuesta;
        }
        
        // Si no está en caché, hacer petición a la red
        return fetch(evento.request)
          .then(function(respuesta) {
            // Verificar respuesta válida
            if (!respuesta || respuesta.status !== 200 || respuesta.type === 'error') {
              return respuesta;
            }
            
            // Solo cachear peticiones GET
            if (evento.request.method !== 'GET') {
              return respuesta;
            }
            
            // Clonar respuesta para guardar en caché
            const respuestaClon = respuesta.clone();
            
            caches.open(CACHE_NAME)
              .then(function(cache) {
                cache.put(evento.request, respuestaClon);
              });
            
            return respuesta;
          })
          .catch(function() {
            // Si falla la red, mostrar página offline básica
            console.log('Sin conexión para:', evento.request.url);
          });
      })
  );
});