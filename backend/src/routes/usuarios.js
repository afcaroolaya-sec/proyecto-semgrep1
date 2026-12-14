
const express = require('express');
const router = express.Router();

// Usuarios de prueba
let usuarios = [];

router.post('/registro', (req, res) => {
    const { nombre, correo, password } = req.body || {};

    // ERROR 1: Validación insuficiente
    if (!nombre || !correo || !password) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    // ERROR 2: No se valida el formato del correo
    // ERROR 3: No se valida la longitud de la contraseña
    // ERROR 4: No se comprueba si el correo ya existe

    // ERROR 5: Contraseña almacenada en texto plano
    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        correo,
        password
    };

    // ERROR 6: Se guardan directamente los datos recibidos
    usuarios.push(nuevoUsuario);

    res.status(201).json({
        mensaje: 'Usuario registrado correctamente',
        usuario: {
            id: nuevoUsuario.id,
            nombre: nuevoUsuario.nombre,
            correo: nuevoUsuario.correo
        }
    });
});

module.exports = router;
