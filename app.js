import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const app = express();

// ITERACIÓN 0: Configurar archivos estáticos y Morgan aquí


// ITERACIÓN 1: Implementar ruta GET / (home)


// ITERACIÓN 2: Implementar ruta GET /about


// ITERACIÓN 3: Implementar ruta GET /blog


// ITERACIÓN 4: Implementar ruta 404 (catch-all)

// No edites esto ⬇️
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Error: Port ${PORT} is already in use. Please try a different port.`);
    process.exit(1);
  } else {
    console.error('Server error:', err);
    process.exit(1);
  }
});
