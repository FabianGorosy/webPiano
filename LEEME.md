# Cumbión en internet (Dokploy)

**Dominio:** `cumbion.109.199.99.184.sslip.io` (gratis: sslip.io apunta solo a la IP del servidor 109.199.99.184).
El juego se conecta a `wss://cumbion.109.199.99.184.sslip.io/online`.

Un solo servidor Node (sin dependencias) que sirve, en el mismo puerto **3000**:

| Ruta | Qué hace |
|---|---|
| `/` | Página de descarga |
| `/Cumbion-Organo.apk` | El APK del juego |
| `/rally/` | Página de descarga de **Rally Polvareda** (el juego de rally de Franco) |
| `/rally/jugar/` | Rally Polvareda para jugar en el navegador |
| `/rally/Rally-Polvareda.apk` | El APK del rally (1,5 MB, va en el repo) |
| `/rally/Rally-Polvareda-Instalador.exe` | El instalador de PC del rally (se sube aparte, ver abajo) |
| `/salud` | Chequeo de salud (JSON) |
| WebSocket (ej. `wss://dominio/online`) | Modo ONLINE del juego |

## Antes de subir

```bash
node preparar.js
```

Copia `online.js` (desde `Cumbion-PC/servidor-online.js`) y arma `publico/index.html`.
Hay que correrlo cada vez que cambie el servidor online o la página.

## En Dokploy

1. **Crear Application** → Build type: **Dockerfile** (está en la raíz de esta carpeta).
2. **Origen del código**: un repo de Git con esta carpeta (el APK no va al repo: pesa más de 100 MB).
3. **Domains**: agregar el dominio, **Container Port 3000**, HTTPS activado (Let's Encrypt).
   Traefik ya deja pasar WebSocket, no hace falta configurar nada más.
4. **El APK** (elegir una):
   - **Volumen**: en *Advanced → Volumes* agregar un *Bind mount* del servidor, por ejemplo
     `/srv/cumbion/descargas` → `/app/descargas`, y copiar ahí `Cumbion-Organo.apk` (por SSH/SCP).
   - **Enlace externo**: variable de entorno `URL_APK=https://...` (por ejemplo, un archivo de GitHub Releases).
   - **Dentro de la imagen**: `node preparar.js --con-apk` y subir el código sin Git.
5. **Deploy** y probar `https://dominio/salud` → `{"ok":true,"apk":true,...}`.

## Después

En `OrganoCumbia/src/online.js` poner `SERVIDOR_PUBLICO = 'wss://dominio/online'` y volver a armar
el APK (`OrganoCumbia/scripts/crear-apk.ps1 -Rapido`) y el instalador de la PC (`Cumbion-PC: npm run dist`).

## Rally Polvareda (en `/rally/`)

Antes de subir, si cambió el juego o su página:

```bash
node preparar-rally.js
```

Copia la página, el juego y el APK desde `Python/aseto corsa rally` a `publico/rally/`.

**El instalador de PC** (`Rally-Polvareda-Instalador.exe`, 116 MB) no entra en GitHub. Igual que el APK de Cumbión:
- **Volumen**: copiarlo al mismo bind mount de descargas (por ejemplo `/srv/cumbion/descargas/Rally-Polvareda-Instalador.exe`), o
- **Enlace externo**: variable de entorno `URL_EXE_RALLY=https://...`.

Mientras no esté, el botón de PC de la página dice "¡muy pronto!" y el resto funciona igual.
