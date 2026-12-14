const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión de las rutas de usuarios
const usuariosRoutes = require('./routes/usuarios');
app.use('/api/usuarios', usuariosRoutes);

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Backend funcionando correctamente',
        proyecto: 'Mini proyecto Semgrep'
    });
});

// Ruta de prueba
app.get('/api/saludo', (req, res) => {
    res.json({
        mensaje: 'Hola, estamos conectados al backend'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});

