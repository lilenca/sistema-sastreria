# Integración con Supabase

Objetivo: usar Supabase (Postgres) como backend de datos alternativo a MySQL y aprovechar Supabase Auth/Storage si se desea.

Pasos para crear el proyecto en Supabase

1. Crear un proyecto en https://app.supabase.com (inicia sesión).
2. Anotar `Project URL` (SUPABASE_URL) y `Service Role Key` desde Settings → API.
3. En el editor SQL de Supabase, ejecutar el contenido de `database/init_supabase.sql` para crear tablas y datos de prueba.

Variables de entorno (solo en backend):

- `SUPABASE_URL` = https://xyz.supabase.co
- `SUPABASE_SERVICE_ROLE_KEY` = <service_role_key> (no exponer en el cliente)

Cómo probar localmente (ejemplo):

```powershell
# Desde la raíz del proyecto
$env:PG_CONNECTION = "postgres://user:password@host:5432/postgres"   # cadena de conexión DB (opcional)
$env:SUPABASE_URL = "https://xyz.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY = "<service_role_key>"
npm run db:init   # ejecuta scripts/run_sql.js si proporciona PG_CONNECTION
npm start
```

Notas de seguridad

- No usar `SERVICE_ROLE_KEY` en el frontend. Guardarlo como variable de entorno privada en Vercel/Host.
- Para la API pública del cliente, usar `anon` key y RLS (Row Level Security) si usas Supabase Auth.