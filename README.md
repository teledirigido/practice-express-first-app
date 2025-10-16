# Mi primera aplicación en Express

Vamos a construir nuestra primera aplicación web con Node.js y Express, sirviendo páginas HTML.

## Primeros Pasos

### 1. Fork & Clone

1. Haz **Fork** de este repositorio
2. Clona tu fork y navega a la carpeta del proyecto

### 2. Configuración del Proyecto

**Nota:** A diferencia de otros proyectos, este NO tiene `package.json` pre-configurado. Tú crearás todo desde cero siguiendo las iteraciones a continuación.

## Archivos que TÚ Crearás

Durante la Iteración 0, crearás estos archivos:
- ✅ `package.json` (con `npm init -y`)
- ✅ `.env` (copiando de `.env.example`)
- ✅ Añadir morgan a `app.js`

## Estructura de los Archivos

```bash
express-first-app/
├── app.js              # Archivo principal del servidor Express
├── views/              # Carpeta que contiene las páginas HTML
│   ├── home.html       # Página principal
│   ├── about.html      # Página sobre nosotros
│   ├── blog.html       # Página del blog
│   └── 404.html        # Página de error 404
├── public/             # Archivos estáticos (CSS, imágenes, etc.)
│   └── styles.css      # Tu archivo CSS (vacío, añade estilos tú)
├── package.json        # Dependencias y scripts (lo crearás en Iteración 0)
├── .env.example        # Plantilla para variables de entorno
├── .env                # Variables de entorno (lo crearás en Iteración 0)
└── node_modules/       # Dependencias instaladas (generado por npm)
```

**Descripción de archivos clave:**

- **app.js** - Aquí es donde crearás tus rutas. Este archivo tiene comentarios que te guían.
- **views/** - Carpeta que contiene todas las páginas HTML que tu servidor va a servir.
- **public/** - Carpeta para archivos estáticos (CSS, imágenes, JavaScript del cliente).
- **public/styles.css** - Archivo CSS vacío donde puedes añadir tus estilos personalizados.
- **.env** - Archivo para almacenar variables de entorno como el puerto del servidor.
- **package.json** - Define las dependencias del proyecto y scripts npm.

## Tu Tarea

Actualmente, tenemos una aplicación en desarrollo donde las rutas están incompletas. Revisa la estructura de archivos y luego completa las siguientes iteraciones.

---

### Iteración 0: Configuración Inicial

Antes de empezar con las rutas, necesitas configurar tu entorno de trabajo desde cero.

**Pasos:**

1. **Inicializar el proyecto Node.js:**
   ```bash
   npm init -y
   ```

   Esto crea un archivo `package.json` básico. El flag `-y` acepta todas las opciones por defecto.

2. **Configurar ES Modules:**
   ```bash
   npm pkg set type=module
   ```

   Esto añade `"type": "module"` a tu `package.json`, permitiendo usar `import` en lugar de `require`.

3. **Configurar el script de inicio:**
   ```bash
   npm pkg set scripts.start="node --watch app.js"
   ```

   Esto configura el comando `npm start` para ejecutar tu aplicación con auto-reload.

4. **Instalar dependencias:**
   ```bash
   npm install express dotenv morgan
   ```

   Esto instala:
   - `express` - Framework web para crear el servidor
   - `dotenv` - Para leer variables de entorno desde `.env`
   - `morgan` - Middleware de logging para ver las peticiones HTTP

   Tu `package.json` final debería verse similar a esto:
   ```json
   {
     "name": "express-first-app",
     "version": "1.0.0",
     "type": "module",
     "scripts": {
       "test": "echo \"Error: no test specified\" && exit 1",
       "start": "node --watch app.js"
     },
     "dependencies": {
       "dotenv": "^17.2.3",
       "express": "^5.1.0",
       "morgan": "^1.10.0"
     }
   }
   ```

5. **Crear archivo `.env`:**

   Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`:
   ```bash
   PORT=3000
   ```

6. **Configurar archivos estáticos y Morgan:**

   Añade estas líneas a tu `app.js` (después de `const app = express();` pero antes de las rutas):

   ```js
   import morgan from 'morgan';

   // Servir archivos estáticos desde la carpeta 'public'
   app.use(express.static('public'));

   // Logger para ver las peticiones HTTP
   app.use(morgan('dev'));
   ```

   **¿Qué hace `express.static('public')`?**

   Sirve archivos estáticos (CSS, imágenes, JS) desde la carpeta `public`. Ahora tu `styles.css` estará disponible en `http://localhost:3000/styles.css`

7. **Iniciar el servidor:**
   ```bash
   npm start
   ```

   Deberías ver en la consola:
   ```
   Server running at http://localhost:3000
   ```

8. **Verificar que el servidor funciona:**

   Abre tu navegador y visita `http://localhost:3000`

   Verás este mensaje de error:
   ```
   Cannot GET /
   ```

   **¡Esto es correcto!** ✅

   El servidor está funcionando, pero aún no has definido ninguna ruta. El error `Cannot GET /` significa que Express está escuchando pero no encuentra una ruta para `/`.

   Crearemos las rutas en las siguientes iteraciones.

---

### Iteración 1: Ruta Home (GET /)

Crea una ruta para la página principal que sirva el archivo `views/home.html`.

**Endpoint:** `GET /`

**¿Cómo servir un archivo HTML?**

Para servir archivos HTML necesitas:

**Usa `response.sendFile()` en tu ruta:**
   ```js
   app.get('/', (request, response) => {
     response.sendFile(__dirname + '/views/home.html');
   });
   ```

**Verifica que funciona:**
Visita `http://localhost:3000/` en tu navegador. Deberías ver la página principal.

---

### Iteración 2: Ruta About (GET /about)

Crea una ruta para la página "About" que sirva el archivo `views/about.html`.

**Endpoint:** `GET /about`

**Ejemplo:**
```js
app.get('/about', (request, response) => {
  response.sendFile(__dirname + '/views/about.html');
});
```

**Verifica que funciona:**
Visita `http://localhost:3000/about` en tu navegador.

---

### Iteración 3: Ruta Blog (GET /blog)

Crea una ruta para la página "Blog" que sirva el archivo `views/blog.html`.

**Endpoint:** `GET /blog`

**Verifica que funciona:**
Visita `http://localhost:3000/blog` en tu navegador.

---

### Iteración 4: Ruta 404 (Catch-all)

Crea una ruta "catch-all" que capture todas las rutas no definidas y sirva la página `views/404.html`.

**Endpoint:** Cualquier ruta no definida

**¿Cómo funciona el catch-all?**

En Express, las rutas se evalúan en orden de arriba hacia abajo. La ruta catch-all debe ir **al final de todas tus rutas**.

```js
// Todas tus rutas van aquí primero
app.get('/', ...);
app.get('/about', ...);
app.get('/blog', ...);

// La ruta catch-all va AL FINAL
app.use((request, response) => {
  response.status(404).sendFile(__dirname + '/views/404.html');
});
```

**Puntos clave:**
- Usa `app.use()` en lugar de `app.get()` para capturar TODOS los métodos HTTP
- Establece el código de estado a 404 con `response.status(404)`
- Esta ruta debe ir **después** de todas tus otras rutas

**Verifica que funciona:**
Visita `http://localhost:3000/ruta-que-no-existe` en tu navegador. Deberías ver la página 404.

---

## FAQ

<details>
<summary>1. ¿Qué es __dirname y por qué lo necesitamos?</summary>

<br>

En Node.js con CommonJS (usando `require`), `__dirname` está disponible automáticamente y representa el directorio actual.

Pero cuando usamos ES Modules (usando `import`), `__dirname` no existe por defecto. Por eso necesitamos crearlo manualmente:

```js
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

**Desglosándolo:**
- `import.meta.url` - URL completa del archivo actual (ej. `file:///Users/tu-nombre/proyecto/app.js`)
- `fileURLToPath()` - Convierte la URL a una ruta del sistema de archivos
- `path.dirname()` - Obtiene el directorio de esa ruta

**¿Por qué lo necesitamos?**
Para construir rutas absolutas a nuestros archivos HTML. Sin esto, Express no sabría dónde encontrar `views/home.html`.

</details>

<details>
<summary>2. ¿Por qué usar response.sendFile() en lugar de response.send()?</summary>

<br>

**`response.send()`** - Envía texto o HTML directamente como string:
```js
response.send('<h1>Hello World</h1>');
```

**`response.sendFile()`** - Lee y envía un archivo completo:
```js
response.sendFile(__dirname + '/views/home.html');
```

**Ventajas de sendFile():**
- ✅ Separa HTML del código JavaScript (mejor organización)
- ✅ Más fácil de mantener archivos HTML grandes
- ✅ Permite trabajar con múltiples páginas de forma limpia
- ✅ Establece automáticamente el Content-Type correcto

</details>

<details>
<summary>3. ¿Qué es Morgan y por qué usarlo?</summary>

<br>

Morgan es un middleware de logging para Express que registra información sobre cada petición HTTP.

**Instalación:**
```bash
npm install morgan
```

**Uso básico:**
```js
import morgan from 'morgan';
app.use(morgan('dev'));
```

**¿Qué muestra?**
```
GET /home 200 15.432 ms - 512
│   │      │   │          │
│   │      │   │          └─ Tamaño de la respuesta (bytes)
│   │      │   └─ Tiempo de respuesta
│   │      └─ Código de estado HTTP
│   └─ Ruta visitada
└─ Método HTTP
```

**Beneficios:**
- Ver todas las peticiones en tiempo real
- Detectar errores (códigos 404, 500, etc.)
- Monitorear el rendimiento (tiempos de respuesta)
- Útil para debugging durante el desarrollo

**Diferentes formatos:**
```js
app.use(morgan('dev'));     // Colorizado, para desarrollo
app.use(morgan('combined')); // Formato detallado, para producción
app.use(morgan('tiny'));     // Formato mínimo
```

</details>

<details>
<summary>4. ¿Por qué la ruta 404 usa app.use() en lugar de app.get()?</summary>

<br>

**`app.get()`** - Solo maneja peticiones GET:
```js
app.get('/about', ...) // ✅ GET /about
                        // ❌ POST /about
                        // ❌ PUT /about
```

**`app.use()`** - Maneja TODOS los métodos HTTP:
```js
app.use('/about', ...)  // ✅ GET /about
                        // ✅ POST /about
                        // ✅ PUT /about
```

**Para la ruta 404:**
Queremos capturar CUALQUIER petición que no coincida con nuestras rutas, sin importar el método HTTP. Por eso usamos `app.use()`.

```js
// Captura GET, POST, PUT, DELETE, etc. a cualquier ruta no definida
app.use((request, response) => {
  response.status(404).sendFile(__dirname + '/views/404.html');
});
```

</details>

<details>
<summary>5. ¿Qué es el archivo .env y por qué lo necesitamos?</summary>

<br>

El archivo `.env` almacena variables de entorno - valores de configuración que pueden cambiar dependiendo de dónde se ejecuta tu aplicación (desarrollo, producción, etc.).

**Beneficios:**
- **Flexibilidad:** Cambiar configuraciones sin modificar el código (ej. cambiar puertos fácilmente)
- **Seguridad:** Mantener datos sensibles (claves API, contraseñas) fuera del código
- **Buena Práctica:** Nunca hacer commit de `.env` a git (usar `.env.example` en su lugar)

**Cómo funciona:**
El paquete `dotenv` lee el archivo `.env` y hace las variables disponibles a través de `process.env.NOMBRE_VARIABLE`.

**Ejemplo:**

`.env`:
```bash
PORT=3000
DB_HOST=localhost
API_KEY=secret123
```

`app.js`:
```js
import 'dotenv/config';

console.log(process.env.PORT);     // "3000"
console.log(process.env.DB_HOST);  // "localhost"
console.log(process.env.API_KEY);  // "secret123"
```

</details>

<details>
<summary>6. ¿Qué hace npm init -y?</summary>

<br>

`npm init` es el comando para inicializar un nuevo proyecto Node.js. Crea un archivo `package.json` que gestiona tu proyecto.

**Sin el flag `-y`:**
```bash
npm init
```
Te hace varias preguntas interactivas:
- package name
- version
- description
- entry point
- etc.

**Con el flag `-y`:**
```bash
npm init -y
```
Acepta TODAS las opciones por defecto automáticamente, sin hacer preguntas. Es más rápido.

**¿Qué crea?**
Un archivo `package.json` básico:
```json
{
  "name": "express-first-app",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}
```

**Después de `npm init -y` usamos `npm pkg set`:**

`npm pkg set` es un comando que modifica tu `package.json` automáticamente:

```bash
# Añadir "type": "module"
npm pkg set type=module

# Añadir script "start"
npm pkg set scripts.start="node --watch app.js"
```

Es más rápido que editar manualmente el archivo. Finalmente instalas dependencias con `npm install`.

</details>

<details>
<summary>7. ¿Qué significa "type": "module" en package.json?</summary>

<br>

Node.js soporta dos sistemas de módulos:

**1. CommonJS (sistema antiguo):**
```js
const express = require('express');
module.exports = app;
```

**2. ES Modules (sistema moderno - default en navegadores):**
```js
import express from 'express';
export default app;
```

**¿Por qué usamos `"type": "module"`?**
- ✅ Sintaxis más moderna y estándar
- ✅ Misma sintaxis que React, Vue, etc.
- ✅ Mejor soporte para imports dinámicos
- ✅ Compatible con el JavaScript moderno del navegador

**En package.json:**
```json
{
  "type": "module"
}
```

Esto le dice a Node.js que use ES Modules por defecto en todos tus archivos `.js`.

</details>

<details>
<summary>8. ¿Cómo puedo probar mi aplicación sin un navegador?</summary>

<br>

**Opción 1: cURL (línea de comandos)**
```bash
# Probar ruta home
curl http://localhost:3000/

# Ver solo los encabezados de respuesta
curl -I http://localhost:3000/

# Probar ruta 404
curl http://localhost:3000/ruta-inexistente
```

**Opción 2: Extensión REST Client de VS Code**
Instala la extensión "REST Client" y crea un archivo `test.http`:

```http
### Home
GET http://localhost:3000/

### About
GET http://localhost:3000/about

### Blog
GET http://localhost:3000/blog

### 404
GET http://localhost:3000/ruta-inexistente
```

Haz clic en "Send Request" arriba de cada petición.

**Opción 3: Postman**
- Descarga [Postman](https://www.postman.com/)
- Crea una nueva petición GET
- Ingresa la URL `http://localhost:3000/`
- Haz clic en "Send"

</details>

---

## Recursos Adicionales

- [Express - Serving Static Files](https://expressjs.com/en/starter/static-files.html)
- [Express - Basic Routing](https://expressjs.com/en/starter/basic-routing.html)
- [Morgan - npm](https://www.npmjs.com/package/morgan)
- [Dotenv - npm](https://www.npmjs.com/package/dotenv)
