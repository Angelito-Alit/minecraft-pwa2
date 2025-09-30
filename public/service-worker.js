// Nombre del caché
const CACHE_NAME = 'minecraft-pwa-v1';

// Archivos que se guardarán en caché (App Shell)
const ARCHIVOS_CACHE = [
  '/',
  '/index.html',
  '/static/css/main.css',
  '/static/js/main.js',
  '/manifest.json'
];

// Instalar Service Worker y guardar archivos en caché
self.addEventListener('install', (evento) => {
  console.log('Service Worker: Instalando...');
  
  evento.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Archivos en caché');
        return cache.addAll(ARCHIVOS_CACHE);
      })
      .catch((error) => {
        console.log('Error al cachear archivos:', error);
      })
  );
});

// Activar Service Worker y limpiar cachés antiguos
self.addEventListener('activate', (evento) => {
  console.log('Service Worker: Activado');
  
  evento.waitUntil(
    caches.keys().then((nombres) => {
      return Promise.all(
        nombres.map((nombre) => {
          // Si hay un caché viejo, eliminarlo
          if (nombre !== CACHE_NAME) {
            console.log('Service Worker: Eliminando caché antiguo:', nombre);
            return caches.delete(nombre);
          }
        })
      );
    })
  );
});

// Interceptar peticiones y servir desde caché
self.addEventListener('fetch', (evento) => {
  evento.respondWith(
    caches.match(evento.request)
      .then((respuesta) => {
        // Si está en caché, devolver desde caché
        if (respuesta) {
          return respuesta;
        }
        
        // Si no está en caché, hacer petición a la red
        return fetch(evento.request)
          .then((respuesta) => {
            // Verificar respuesta válida
            if (!respuesta || respuesta.status !== 200) {
              return respuesta;
            }
            
            // Clonar respuesta para guardar en caché
            const respuestaClon = respuesta.clone();
            
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(evento.request, respuestaClon);
              });
            
            return respuesta;
          })
          .catch(() => {
            console.log('Sin conexión');
          });
      })
  );
});