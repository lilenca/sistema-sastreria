# Sistema de Gestión para Sastrería "suitz"

Un sistema web completo para gestionar clientes y prendas de vestir en una sastrería, desarrollado con Node.js, Express, MySQL y Vanilla JS/CSS.

## Características
- Diseño premium en negro y dorado.
- Gestión de Clientes (CRUD completo y buscador).
- Gestión de Prendas y Trabajos (CRUD completo y filtro por estado).
- Generación de contratos en PDF listos para imprimir.

## Requisitos Previos
- **Node.js** (v14 o superior)
- **MySQL** (XAMPP, WAMP, o servidor local MySQL)

## Instalación Paso a Paso

1. **Configurar la Base de Datos:**
   - Abre tu cliente MySQL (por ejemplo, phpMyAdmin o MySQL Workbench).
   - Crea la base de datos y las tablas ejecutando el script que se encuentra en `database/init.sql`.

2. **Configurar las Credenciales (Opcional):**
   - Si tu MySQL tiene contraseña o un usuario diferente a `root`, abre el archivo `src/config/db.js` y edita las siguientes líneas:
     ```javascript
     user: 'root',
     password: '', // Pon tu contraseña aquí
     ```

3. **Instalar Dependencias:**
   - Abre la terminal (o consola de comandos) en la carpeta del proyecto (`sastreria-app`).
   - Ejecuta el siguiente comando para instalar los paquetes necesarios:
     ```bash
     npm install
     ```

4. **Ejecutar el Servidor:**
   - Una vez instaladas las dependencias, en la misma terminal ejecuta:
     ```bash
     npm start
     ```
   - Verás el mensaje: `Servidor de Sastrería corriendo en http://localhost:3000`
   - Y otro mensaje: `Conexión exitosa a la base de datos MySQL (sastreria_db)`

5. **Usar la Aplicación:**
   - Abre tu navegador web y ve a `http://localhost:3000`
   - ¡Ya puedes empezar a gestionar tus clientes y prendas!

## Estructura de Carpetas
- `/database`: Script SQL inicial.
- `/public`: Archivos del frontend (HTML, CSS, JS).
- `/src`: Código fuente del servidor (Controladores, Rutas y Configuración).

Documentación relevante:

- [ARCHITECTURE.md](ARCHITECTURE.md) — arquitectura del proyecto.
- [STRUCTURE.md](STRUCTURE.md) — árbol de archivos y descripción.
- [SUPABASE_INTEGRATION.md](SUPABASE_INTEGRATION.md) — pasos para crear y conectar Supabase.
- [DEPLOYMENT.md](DEPLOYMENT.md) — instrucciones para desplegar en Vercel u otros hosts.
