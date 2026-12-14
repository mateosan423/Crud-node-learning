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

Crea una base de datos y, dentro de ella, las tablas `usuarios` y `api_keys`:

```sql
CREATE TABLE usuarios (
  id     SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  email  TEXT NOT NULL UNIQUE
);

CREATE TABLE api_keys (
  id      SERIAL PRIMARY KEY,
  cliente TEXT NOT NULL,
  hash    TEXT NOT NULL UNIQUE,
  activa  BOOLEAN NOT NULL DEFAULT true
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

## Autenticación

Cada cliente usa su propia API key. Para crear una:

```bash
node --env-file=.env crear-key.js Ana
```

La clave se muestra una sola vez: en la base de datos solo se guarda su hash.

Todas las peticiones deben incluirla en esta cabecera; si falta, no existe o está anulada, la API responde `401`:

```
x-api-key: tu_api_key
```

Para anular las claves de un cliente:

```sql
UPDATE api_keys SET activa = false WHERE cliente = 'Ana';
```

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
| 401    | Falta la API key, no es válida o está anulada |
| 404    | El usuario no existe                |
| 409    | El email ya está registrado         |
| 500    | Error interno                       |

## Ejemplo (PowerShell)

```powershell
$headers = @{ 'x-api-key' = 'tu_api_key' }
```

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/usuarios -Headers $headers -ContentType 'application/json' -Body '{"nombre":"Ana","email":"ana@example.com"}'
```

```powershell
Invoke-RestMethod http://localhost:3000/usuarios -Headers $headers
```
