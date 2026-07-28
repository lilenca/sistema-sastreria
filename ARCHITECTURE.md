# Arquitectura - Sistema Sastrería

Resumen

- Aplicación monolítica en Node.js + Express que sirve API REST y frontend estático desde `/public`.
- Persistencia: originalmente MySQL; ahora soporta opcionalmente Supabase (Postgres) como alternativa.
- Autenticación: mínima en el código actual; recomendamos integrar autenticación de Supabase o JWT en el backend.

Componentes

- Servidor (backend): `src/server.js` — configura Express, middlewares y rutas.
- Controladores: `src/controllers/*` — contienen la lógica de negocio (clientes, prendas).
- Configuración DB: `src/config/db.js` — pool MySQL; `src/config/supabase.js` — cliente Supabase opcional.
- Frontend estático: `public/` — HTML, CSS, JS que consumen las APIs.
- Scripts y utilidades: `scripts/` — helpers para inicialización y despliegue.

Decisiones clave

- Compatibilidad dual: el backend usa MySQL por defecto pero detecta `SUPABASE_*` para usar Supabase, permitiendo migración sin romper el frontend.
- Separación de responsabilidades: controladores manejan la lógica, `config` expone conexiones reutilizables.

Extensiones recomendadas

- Añadir autenticación centralizada (JWT o Supabase Auth) y middleware `auth` para proteger rutas.
- Añadir pruebas unitarias e2e y CI (ya existe flujo CI básico en el repositorio padre).
- Contenerizar con Docker Compose (API + reverso + Supabase local si es necesario) para despliegue reproducible.
