# ⛏️ Mi Mundo Minecraft - PWA

Una app web con temática de Minecraft que funciona sin internet. Sí, leíste bien, sin internet.

## 🤔 ¿Qué es esto?

Es una PWA (Progressive Web App) básica y funcional
## 📁 ¿Cómo está armado?

```
minecraft-pwa/
│
├── public/
│   ├── index.html              
│   ├── service-worker.js       
│   ├── manifest.json          
│   ├── icon-192.png            
│   └── icon-512.png           
│
├── src/
│   ├── App.js                  
│   └── index.js                
│
└── README.md                   
```

### La estructura de la app (App Shell)

**App Shell** es básicamente la "cáscara" de la aplicación que siempre se ve:

1. **Header (arriba)**: El título bonito de Minecraft
2. **Menú**: 3 botones para cambiar de vista
3. **Contenido**: Lo que cambia según qué botón presiones
4. **Footer (abajo)**: Un pie de página sencillo

Todo esto se guarda en caché para que funcione sin internet.

### ¿Cómo funciona el contenido dinámico?

Hay 3 vistas diferentes:
- **Bloques**: Una lista de bloques de Minecraft
- **Mobs**: Criaturas del juego
- **Tareas**: Una lista de cosas por hacer (estas sí puedes marcar con click)

Cuando cambias de vista, simula que está cargando datos (por eso ves "Cargando..."). Es falso, los datos están hardcodeados, pero simula cómo sería si trajeras info real de un servidor.

### El Service Worker (la parte importante)

Este archivo (`service-worker.js`) es el que hace que todo funcione offline:

1. **Al instalarse**: Guarda los archivos importantes en el caché del navegador
2. **Al activarse**: Limpia cachés viejos si los hay
3. **Al hacer peticiones**: Primero busca en caché, si no está ahí, busca en internet

Básicamente, es como tener una copia de la app en tu navegador.

### El Manifest

El `manifest.json` tiene la info para que puedas instalar la app:
- Nombre de la app
- Colores (cafés, tema tierra)
- Iconos
- Cómo se debe abrir (pantalla completa sin barra del navegador)

## 🚀 ¿Cómo lo corro?

### Primera vez

```bash
# Instalar dependencias
npm install

# Construir para producción (IMPORTANTE)
npm run build

# Instalar el servidor (solo la primera vez)
npm install -g serve

# Correr la app
serve -s build
```

Abre tu navegador en `http://localhost:3000` (o el puerto que te diga).

### Las veces siguientes

```bash
# Solo esto
serve -s build
```

**OJO**: NO uses `npm start` porque el Service Worker no funciona en modo desarrollo. Siempre `npm run build` + `serve`.

## 🧪 ¿Cómo pruebo que funciona offline?

Aquí es donde se pone interesante.

### Opción 1: Chrome DevTools (la fácil)

1. Abre la app en Chrome
2. Presiona **F12** para abrir las herramientas
3. Ve a la pestaña **"Network"** (o Red)
4. Arriba hay un dropdown que dice "No throttling"
5. Cámbialo a **"Offline"**
6. Recarga la página (**F5**)
7. ¿Sigue funcionando? ¡Listo! ✅

Si ves el dinosaurio de "Sin internet", algo salió mal.

### Opción 2: Desconectar internet de verdad

1. Abre la app y espera a que cargue todo
2. Desconecta tu WiFi
3. Recarga la página (**F5**)
4. Debería seguir funcionando perfectamente

### ¿Cómo sé si el Service Worker está activo?

1. **F12** → Pestaña **"Application"**
2. En el menú izquierdo, busca **"Service Workers"**
3. Debes ver `service-worker.js` con un círculo verde
4. El status debe decir "activated and is running"

Si no lo ves, probablemente usaste `npm start` en vez de `serve -s build`.

### ¿Cómo veo qué está en caché?

1. **F12** → Pestaña **"Application"**
2. En el menú izquierdo, busca **"Cache Storage"**
3. Expande **"minecraft-pwa-v1"**
4. Ahí están todos los archivos guardados

## 🎨 Los colores

Todo es temática tierra/madera de Minecraft:
- Cafés (#8B4513, #654321, #D2691E, #A0522D)
- Verde para botones activos (#4CAF50)
- Sin degradados ni nada fancy, solo colores planos



## 📝 Tecnologías usadas

- **React**: Para hacer la interfaz
- **Service Worker**: Para el caché y modo offline
- **Web App Manifest**: Para poder instalar la app
- **CSS inline**: Estilos simples directo en el código

Nada complicado, puro JavaScript/React básico.



## 🎮 ¿Se puede instalar como app?

Sí. Si abres la app en Chrome, te debería aparecer un iconito en la barra de direcciones para instalarla. Le das click y se instala como si fuera una app nativa.
