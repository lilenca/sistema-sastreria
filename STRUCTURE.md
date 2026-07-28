# Estructura del proyecto - sistema-sastreria

Árbol de archivos (raíz del proyecto)

```
sistema-sastreria/
├─ package.json
├─ database/
│  ├─ init.sql
│  └─ init_supabase.sql
├─ public/             # Frontend estático (HTML/CSS/JS)
├─ src/
│  ├─ server.js        # Entrada del servidor
│  ├─ controllers/     # Lógica de negocio (clientes, prendas)
│  └─ config/          # Conexiones (db.js, supabase.js)
├─ scripts/            # Scripts de ayuda (run_sql, deploy helpers)
└─ README.md
```

Descripción rápida

- `package.json`: scripts y dependencias. Ejecutar `npm start` para levantar el servidor.
- `database/init.sql`: esquema y datos iniciales para MySQL.
- `database/init_supabase.sql`: esquema y datos iniciales adaptados a Postgres (Supabase).
- `src/config/db.js`: configuración de conexión a MySQL (pool).
- `src/config/supabase.js`: cliente Supabase, usado si se configuran las variables de entorno.
