import { Router } from 'express';
import {
    getAllUsuarios,
    getUsuarioByCorreo,
    getBuscarNombre,
    registrarUsuario,
    actualizarUsuario,
    eliminarUsuario,
    loginUsuario
} from '../services/usuarioServices.js';

const router = Router();

// OBTENER TODOS LOS USUARIOS
router.get('/', async (req, res) => {
    try {
        const usuarios = await getAllUsuarios();
        res.json(usuarios);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// BUSCAR POR CORREO
router.get('/buscarPorCorreo/:correo', async (req, res) => {
    try {
        const { correo } = req.params;
        const usuarios = await getUsuarioByCorreo(correo);
        res.json(usuarios);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// BUSCAR POR NOMBRE
router.get('/buscarPorNombre/:nombre', async (req, res) => {
    const { nombre } = req.params;
    try {
        const usuarios = await getBuscarNombre(nombre);
        res.json(usuarios);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// REGISTRAR USUARIO
router.post('/', async (req, res) => {
    try {
        const {
            nombre, apellido, telefono,
            correo_acceso, contrasena,
            fecha_nacimiento, departamento, ciudad
        } = req.body;

        const nuevoUsuario = await registrarUsuario(
            nombre, apellido, telefono,
            correo_acceso, contrasena,
            fecha_nacimiento, departamento, ciudad
        );

        res.status(201).json(nuevoUsuario);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ACTUALIZAR USUARIO
router.put('/:id_usuario', async (req, res) => {
    try {
        const { id_usuario } = req.params;
        const {
            nombre, apellido, telefono,
            correo_acceso, contrasena,
            fecha_nacimiento, departamento, ciudad
        } = req.body;

        const updatedUsuario = await actualizarUsuario([
            nombre, apellido, telefono,
            correo_acceso, contrasena,
            fecha_nacimiento, departamento, ciudad,
            id_usuario
        ]);

        res.status(200).json(updatedUsuario);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ELIMINAR USUARIO
router.delete('/:id_usuario', async (req, res) => {
    try {
        const { id_usuario } = req.params;
        const result = await eliminarUsuario(id_usuario);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// LOGIN USUARIO
router.post('/login', async (req, res) => {
    try {
        const { correo_acceso, contrasena } = req.body;

        if (!correo_acceso || !contrasena) {
            return res.status(400).json({ error: 'Faltan datos' });
        }

        const usuario = await loginUsuario(correo_acceso, contrasena);

        res.status(200).json({ message: 'Login exitoso', usuario });

    } catch (err) {
        res.status(401).json({ error: err.message });
    }
});

export default router;