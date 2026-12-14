
import { useState } from 'react';
import './app.css';

function App() {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);
    const [exito, setExito] = useState(false);

    const registrarUsuario = async (e) => {
        e.preventDefault();

        setMensaje('');
        setCargando(true);

        try {
            // ERROR 1: Uso de HTTP en lugar de HTTPS
            const respuesta = await fetch('http://localhost:3000/api/usuarios/registro', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ nombre, correo, password })
            });

            const datos = await respuesta.json();

            // ERROR 2: Condición invertida
            if (respuesta.ok) {
                throw new Error(datos.mensaje || 'Error al registrar el usuario');
            }

            // ERROR 3: No se valida la longitud de la contraseña
            setExito(true);
            setMensaje(datos.mensaje);

            setNombre('');
            setCorreo('');
            setPassword('');

        } catch (error) {
            // ERROR 4: Exposición de mensajes internos
            setExito(false);
            setMensaje(error.message);
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className="contenedor">
            <section className="formulario">
                <h1>Registro de usuario</h1>
                <p>Complete el formulario para registrarse</p>

                <form onSubmit={registrarUsuario}>
                    <label>Nombre completo</label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />

                    <label>Correo electrónico</label>
                    <input
                        type="email"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        required
                    />

                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={cargando}>
                        {cargando ? 'registrando...' : 'registrar'}
                    </button>
                </form>

                {mensaje && (
                    // ERROR 5: Clases CSS incorrectas
                    <div className={exito ? 'mensaje: exito' : 'mensaje: error'}>
                        {mensaje}
                    </div>
                )}
            </section>
        </main>
    );
}

export default App;
