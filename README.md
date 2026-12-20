# AsistPoch · Class attendance

[Open application](https://fernando-bravox.github.io/fernando-bravox/asist.html) · [Portfolio](https://fernando-bravox.github.io/fernando-bravox/) · [Interactive source](showcase/index.html)

Manage students by course, record daily attendance and export the register. Removing a student also removes their marks for that course after confirmation.

![AsistPoch web interface](showcase/preview.jpg)

## Workspace navigation

**Overview** · Attendance · Students · Gradebook · Class calendar · Attendance report

**Resumen** · Asistencia · Estudiantes · Calificaciones · Calendario · Informe de asistencia

Open a report row to schedule a follow-up. Search and filter the report before exporting CSV. The calendar and gradebook records are saved with the active account and workspace. Guest changes last only for the current visit.

Entra desde el portafolio o usa el servidor SQLite para ver las seis secciones. El archivo HTML sin sesión mantiene la vista principal.

## Run AsistPoch with accounts and SQLite

[Download this repository as a ZIP](https://github.com/fernando-bravox/AsistPoch/archive/refs/heads/main.zip). Extract it, open a terminal at the repository root and use Node.js 24. This edition uses built-in Node modules and the bundled browser client.

```sh
node platform/server.mjs
```

Open http://127.0.0.1:4104 and create an account. Choose a username with 3–32 letters, numbers, periods, underscores or hyphens and a unique password of 12–128 characters. Use sample data. Each account gets an isolated workspace, JSON export, password changes and up to five earlier versions. Signing out or changing your password ends the previous session. There is no email recovery.

- [Database schema](platform/schema.sql) runs on startup. SQLite stores users, expiring sessions, workspace documents and snapshots in `platform/data/asist.sqlite`. The database and backups are ignored by Git. Keep the entire data directory private and persistent across upgrades.
- `node platform/check.mjs` runs an isolated account and recovery test. `node platform/backup.mjs` creates a private database copy in the data directory. Stop the server and preserve the current data folder before restoring a backup into a fresh folder as `asist.sqlite`.
- The default server listens on loopback. For your own host configure `DATA_DIR`, `HOST`, `PORT` and `PUBLIC_ORIGIN` (the exact browser origin without a trailing slash). Use HTTPS behind a reverse proxy that preserves the Host header. Set `REGISTRATION=closed` to disable new registrations.
- This personal edition saves client-managed records as versioned JSON. It does not authorize real transactions, verify business data independently or share records between users. Keep it separate from the original stack below.

**En español** · Descarga y descomprime el ZIP completo. Con Node.js 24, ejecuta `node platform/server.mjs` en la carpeta principal y abre http://127.0.0.1:4104. El servidor crea la base de datos automáticamente. Para conservar tus cuentas y registros al actualizar, guarda la carpeta `platform/data` en privado.

The portfolio link offers device-only accounts and a temporary guest session. Clearing site storage removes local accounts. The downloadable SQLite edition has separate accounts. Opening the standalone HTML directly skips the account portal.


## English

Open `showcase/index.html` directly in a browser. Use EN or ES to change languages. This standalone web edition uses fictional data and stores changes locally. The original React client and Express server are separate. The web application uses manual attendance and does not access cameras.

## Español

Gestiona estudiantes, registra la asistencia por fecha y exporta el reporte de cada clase. Abre `showcase/index.html` en el navegador. La versión web utiliza datos ficticios, conserva los cambios en el dispositivo y funciona sin conexión al servidor original.

---

# Sistema de Asistencia (App informativa) + API (Servidor)
Esta solución está hecha 100% en JavaScript e incluye:
- **Servidor (Node + Express)**: autenticación, roles, materias, horarios, matrícula, asistencias, exportación a Excel y endpoint para eventos de cámara.
- **Cliente (React)**: interfaz para Admin / Profesor / Estudiante.

> La app **no maneja cámara**. La cámara/servidor externo solo **envía eventos** al API (`/api/camera/event`).

## Requisitos
- Node.js 18+ (recomendado 20+)
- NPM

## 1) Ejecutar el servidor
```bash
cd server
npm install
cp .env.example .env
npm run seed   # crea el admin por defecto
npm run dev
```
Servidor en: http://localhost:4000

### Credenciales admin por defecto (seed)
- Email: admin@demo.com
- Password: Admin123*

## 2) Ejecutar el cliente
En otra terminal:
```bash
cd client
npm install
npm run dev
```
Cliente en: http://localhost:5173

## 3) Enviar eventos desde el servidor de cámara (ejemplo)
Configura en `server/.env` el `CAMERA_API_KEY`.
Ejemplo con curl:
```bash
curl -X POST http://localhost:4000/api/camera/event \
  -H "Content-Type: application/json" \
  -H "x-api-key: TU_API_KEY" \
  -d '{
    "faceId": "face-001",
    "timestamp": "2025-12-16T13:05:10-05:00"
  }'
```

## Estructura del proyecto
- `server/` API + base JSON (lowdb)
- `client/` React UI

## Notas importantes
- Base de datos: `server/data/db.json`
- Para producción, cambia `JWT_SECRET` y activa HTTPS / CORS restringido.
