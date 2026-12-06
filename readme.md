## Cómo ponerlo en marcha

Hace falta tener Node.js instalado. Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Después abre http://localhost:5173 en el navegador.

## Servidor de datos (json-server)

Las películas se guardan en `db.json` y se sirven con json-server. Hacen falta **dos terminales** abiertas a la vez.

**Encender**

```bash
# Terminal 1: la API
npm run api

# Terminal 2: la web
npm run dev
```

- API: http://localhost:3000/films (si ves el JSON con las películas, funciona).
- Web: http://localhost:5173

**Apagar**

En cada terminal pulsa `Ctrl + C` (y confirma con `S` si Windows pregunta "¿Desea terminar el trabajo por lotes?").

Si el puerto 3000 se queda ocupado y no deja arrancar la API, se libera desde PowerShell:

```powershell
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess -Force
```

**Ojo:** cada vez que crees, borres o edites una película, json-server reescribe `db.json`. Eso es normal.

---

`npm install` lee `package.json` y descarga todo lo necesario (React, Vite y Tailwind) en la carpeta `node_modules`. Por eso `node_modules` se puede borrar: se vuelve a crear con `npm install`.