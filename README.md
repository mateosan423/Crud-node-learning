# Crud-node-learning

API REST de práctica para crear, leer, actualizar y borrar usuarios, hecha con Node.js, Express 5 y PostgreSQL.

## Requisitos

- Node.js 20.6 o superior (para usar `--env-file`)
- PostgreSQL en ejecución

## Instalación

```bash
git clone https://github.com/mateosan423/Crud-node-learning.git
cd Crud-node-learning
npm install
```

## Base de datos

Crea una base de datos y, dentro de ella, la tabla `usuarios`:

```sql
CREATE TABLE usuarios (
  id     SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  email  TEXT NOT NULL UNIQUE
);
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con los datos de tu conexión:

```env
PGHOST=localhost
PGPORT=5432
PGUSER=tu_usuario
PGPASSWORD=tu_contraseña
PGDATABASE=tu_base_de_datos
```

El archivo `.env` está en `.gitignore`: no lo subas al repositorio.

## Ejecutar

```bash
node --env-file=.env index.js
```

El servidor queda en `http://localhost:3000`.

## Endpoints

| Método | Ruta            | Descripción                  | Respuesta correcta |
|--------|-----------------|------------------------------|--------------------|
| POST   | `/usuarios`     | Crea un usuario              | 201                |
| GET    | `/usuarios`     | Lista todos, ordenados por id | 200               |
| GET    | `/usuarios/:id` | Obtiene un usuario           | 200                |
| PUT    | `/usuarios/:id` | Actualiza nombre y email     | 200                |
| DELETE | `/usuarios/:id` | Borra un usuario             | 204                |

`POST` y `PUT` esperan un cuerpo JSON con los dos campos:

```json
{
  "nombre": "Ana",
  "email": "ana@example.com"
}
```

### Errores

| Código | Cuándo                              |
|--------|-------------------------------------|
| 400    | Falta `nombre` o `email`, o el id no es un número |
| 404    | El usuario no existe                |
| 409    | El email ya está registrado         |
| 500    | Error interno                       |

## Ejemplo (PowerShell)

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/usuarios -ContentType 'application/json' -Body '{"nombre":"Ana","email":"ana@example.com"}'
```

```powershell
Invoke-RestMethod http://localhost:3000/usuarios
```
