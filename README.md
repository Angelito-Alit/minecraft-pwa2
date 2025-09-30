# Mi Mundo Minecraft - PWA

Aplicación Web Progresiva (PWA) sencilla con temática de Minecraft que implementa App Shell y funciona sin conexión.

## 📋 Características

- **App Shell completo**: Encabezado, menú, contenido dinámico y pie de página
- **Service Worker**: Caché de archivos para funcionamiento offline
- **Manifest.json**: Configuración para instalar como app
- **Contenido dinámico**: 3 vistas diferentes (Bloques, Mobs, Tareas)
- **Diseño Minecraft**: Colores tierra sin degradados, estilo pixelado

## 🏗️ Arquitectura

```
mi-minecraft-pwa/
├── public/
│   ├── index.html          # HTML principal con registro de SW
│   ├── manifest.json       # Configuración de la PWA
│   ├── service-worker.js   # Service Worker para caché
│   ├── icon-192.png        # Icono 192x192
│   └── icon-512.png        # Icono 512x512
├── src/
│   ├── App.jsx             # Componente principal con App Shell
│   └── index.js            # Punto de entrada
└── README.md
```

## 🚀 Instalación

1. Clonar el repositorio
2. Instalar dependencias:
```bash
npm install
```

3. Iniciar servidor de desarrollo:
```bash
npm start
```

4. Para producción:
```bash
npm run build
npm install -g serve
serve -s build
```

## 🧪 Cómo probar el funcionamiento offline

### Opción 1: Chrome DevTools
1. Abrir la aplicación en Chrome
2. Presionar F12 para abrir DevTools
3. Ir a la pestaña "Application"
4. En "Service Workers" verificar que esté activo
5. Marcar la casilla "Offline"
6. Recargar la página (F5)
7. La app seguirá funcionando

### Opción 2: Sin conexión real
1. Abrir la aplicación
2. Esperar a que cargue completamente
3. Desactivar WiFi/datos
4. Recargar la página
5. La app debe seguir funcionando

## 📱 Instalación como app

1. Abrir en Chrome (escritorio o móvil)
2. Buscar el ícono de instalación en la barra de direcciones
3. Click en "Instalar"
4. La app se instala como aplicación nativa

## 🎨 Paleta de colores

- **Fondo principal**: `#8B4513` (marrón tierra)
- **Encabezado/Footer**: `#654321` (marrón oscuro)
- **Menú**: `#D2691E` (chocolate)
- **Botones**: `#8B4513` / `#4CAF50` (verde activo)
- **Contenido**: `#A0522D` (sienna)

## ⚙️ Funcionamiento del Service Worker

El Service Worker almacena en caché:
- HTML principal
- Archivos CSS y JS
- Manifest.json

**Estrategia**: Cache First
- Primero busca en caché
- Si no existe, hace petición a la red
- Guarda nuevas peticiones en caché

## 📊 Componentes del App Shell

### Encabezado
- Título de la aplicación
- Subtítulo descriptivo

### Menú principal
- 3 botones de navegación
- Indicador visual de vista activa

### Contenido dinámico
- Simula carga de datos
- Cambia según la vista seleccionada
- Lista de elementos con emojis


## 🔧 Tecnologías

- **React 18**: Framework principal
- **Service Worker**: Caché y offline
- **Web App Manifest**: Instalación PWA
- **CSS en línea**: Estilos simples
