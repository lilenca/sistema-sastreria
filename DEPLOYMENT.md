# Despliegue a producción (Vercel)

Opciones recomendadas:

- Vercel (fácil para frontend + serverless functions). El proyecto actual es un servidor Express; en Vercel puedes desplegarlo como "Serverless Function" o usar una plataforma tipo Render/Heroku/DigitalOcean para mantener un proceso Node.js.

Pasos rápidos para Vercel (recomendado si ya usas Vercel):

1. En tu máquina: asegúrate de estar autenticado con `vercel login`.
2. En la raíz del proyecto ejecuta `vercel link` y sigue los prompts para vincular al proyecto existente en tu cuenta.
3. Añade las variables de entorno en el dashboard de Vercel (Settings → Environment Variables):
   - `SUPABASE_URL` (Value)
   - `SUPABASE_SERVICE_ROLE_KEY` (Value) — marcar como `Encrypted`/Secret
4. Despliega con `vercel --prod` o usando el botón/CI de GitHub.

Si prefieres desplegar un proceso Node.js clásico (no serverless):
- Usa Render/Heroku/ DigitalOcean App Platform o Docker en una VM; éstos permiten correr `npm start` persistentemente.

Recomendaciones finales:
- Configura backup de la base de datos y acceso restringido.
- Habilita HTTPS y políticas de seguridad (CORS, Helmet, rate limiting) en el servidor.

*** End Patch