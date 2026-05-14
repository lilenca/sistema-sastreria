const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../public')));

// Rutas API
const clientesRoutes = require('./routes/clientesRoutes');
const prendasRoutes = require('./routes/prendasRoutes');

app.use('/api/clientes', clientesRoutes);
app.use('/api/prendas', prendasRoutes);

// Ruta de fallback para SPA (si fuera necesario)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor de Sastrería corriendo en http://localhost:${port}`);
});
