# Simulación de DNS local

## 1. Abre el Bloc de notas como administrador

## 2. Abre el archivo `C:\Windows\System32\drivers\etc\hosts`

## 3. Añade una línea como esta:

```
127.0.0.1 miapp.local
```

## 4. Configura Vite para escuchar en todas las interfaces

En tu `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  }
})
```

## 5. Arranca el servidor normalmente

```bash
npm run dev
```

## 6. Las peticiones ahora irán a:

```
http://miapp.local:5173
```

aunque puedes seguir usando `localhost:5173` o `127.0.0.1:5173` indistintamente.