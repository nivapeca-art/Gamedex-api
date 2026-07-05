
# GameDex API

Esta API permite registrar usuarios, autenticarse mediante JWT y gestionar estudios y videojuegos mediante una arquitectura REST. Los endpoints públicos permiten consultar información, mientras que las operaciones de creación, actualización y eliminación requieren autenticación.

---

## Tecnologías

- Node.js
- Express
- PostgreSQL
- pg
- bcryptjs
- jsonwebtoken
- Zod
- dotenv
- cors

---

## Instalación

1. Clonar el repositorio.

```bash
git clone https://github.com/nivapeca-art/Gamedex-api.git
```

2. Instalar dependencias.

```bash
npm install
```

3. Crear un archivo `.env` usando `.env.example`.

4. Crear la base de datos y ejecutar el script del archivo `sql/init.sql` sobre PostgreSQL para crear las tablas de la base de datos.

5. Iniciar el servidor.

```bash
npm run dev
```

---

## Variables de entorno

El proyecto utiliza las siguientes variables:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=gamedex_db 

JWT_SECRET=tu_clave_secreta

Puede cambiar el nombre de la base de datos, siempre que coincida con el valor configurado en el archivo .env.
```

---

## Endpoints

### Auth

POST /api/auth/register

```json
{
  "username": "",
  "email": "",
  "password": ""
}
```

POST /api/auth/login

```json
{
  "email": "",
  "password": ""
}
```

---

## Autenticación

Los endpoints POST, PUT y DELETE requieren un JWT enviado en el encabezado:

```http
Authorization: Bearer <token>
```

---

### Studios

GET /api/studios

GET /api/studios/:id

POST /api/studios

```json
{
  "name": "Nintendo",
  "country": "Japón",
  "founded_year": 1889
}

```

PUT /api/studios/:id

DELETE /api/studios/:id

GET /api/studios/:id/games

```json
{
  "studio": {
    "id": 1,
    "name": "Nintendo",
    "country": "Japón",
    "founded_year": 1889
  },
    "games": [
      {
      "id": 1,
      "title": "The Legend of Zelda",
      "genre": "Adventure",
      "release_year": 1986
      },
      {
      "id": 7,
      "title": "Super Mario Bros",
      "genre": "Platform",
      "release_year": 1985
      }
    ]
}


```
---

### Games

GET /api/games

GET /api/games/:id

POST /api/games

```json
{
  "title": "The Legend of Zelda",
  "genre": "Adventure",
  "release_year": 1986,
  "studio_id": 1
}

```

PUT /api/games/:id

DELETE /api/games/:id


---

## Decisiones técnicas

- Contraseñas protegidas con bcrypt.
- Autenticación mediante JWT.
- Validación de datos con Zod.
- Consultas SQL parametrizadas para evitar SQL Injection.
- Arquitectura organizada en controllers, routes, middleware, schemas y db.
- Relaciones entre tablas usando claves foráneas y consultas JOIN.

---

## Respuestas HTTP

La API utiliza los siguientes códigos de estado HTTP:

| Código | Significado | Cuándo se devuelve |
|--------:|-------------|--------------------|
| 200 OK | Operación realizada correctamente. | Consultas (GET), actualizaciones (PUT) y eliminaciones (DELETE). |
| 201 Created | Recurso creado correctamente. | Al registrar un usuario o crear un estudio o videojuego. |
| 400 Bad Request | Datos inválidos. | Cuando la validación con Zod falla o faltan campos obligatorios. |
| 401 Unauthorized | No autorizado. | Cuando no se envía un JWT válido o el token ha expirado. |
| 404 Not Found | Recurso no encontrado. | Cuando no existe el estudio, videojuego o usuario solicitado. |
| 409 Conflict | Conflicto con el estado actual. | Por ejemplo, al intentar eliminar un estudio que tiene videojuegos asociados. |
| 500 Internal Server Error | Error interno del servidor. | Cuando ocurre un error inesperado en la aplicación o en la base de datos. |

