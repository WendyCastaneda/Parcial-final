import { Router } from 'express';
import { pool } from '../db.js';

import {
    getAllEmpresas,
    getEmpresaByCorreo,
    getBuscarNombre,
    registrarEmpresa,
    actualizarEmpresa,
    eliminarEmpresa,
    loginEmpresa
} from '../services/empresaServices.js';

const router = Router();

// GET TODAS LAS EMPRESAS
router.get('/', getAllEmpresas);

// BUSCAR POR CORREO
router.get('/buscarPorCorreo/:correo', getEmpresaByCorreo);

// BUSCAR POR NOMBRE
router.get('/buscarPorNombre/:nombre', async (req, res) => {
    try {
        const empresas = await getBuscarNombre(req.params.nombre);
        res.json(empresas);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// REGISTRAR EMPRESA
router.post('/', async (req, res) => {
    try {
        const {
            nombre_contacto, telefono, correo_acceso, contrasena,
            nombre_empresa, razon_social, pais, nit,
            departamento, ciudad, sector, num_trabajadores, num_vacantes_anuales
        } = req.body;

        const nuevaEmpresa = await registrarEmpresa(
            nombre_contacto, telefono, correo_acceso, contrasena,
            nombre_empresa, razon_social, pais, nit,
            departamento, ciudad, sector, num_trabajadores, num_vacantes_anuales
        );

        res.status(201).json(nuevaEmpresa);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// SUSPENDER EMPRESA
router.put('/suspender/:id_empresa', async (req, res) => {
    try {
        const { id_empresa } = req.params;
        const result = await pool.query(
            'UPDATE empresa SET estado = $1 WHERE id_empresa = $2 RETURNING *',
            ['suspendida', id_empresa]
        );
        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Empresa no encontrada' });
        }
        res.json({ message: 'Empresa suspendida', empresa: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ACTIVAR EMPRESA
router.put('/activar/:id_empresa', async (req, res) => {
    try {
        const { id_empresa } = req.params;
        const result = await pool.query(
            'UPDATE empresa SET estado = $1 WHERE id_empresa = $2 RETURNING *',
            ['activa', id_empresa]
        );
        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Empresa no encontrada' });
        }
        res.json({ message: 'Empresa activada', empresa: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ACTUALIZAR EMPRESA
router.put('/:id_empresa', async (req, res) => {
    try {
        const {
            nombre_contacto, telefono, correo_acceso, contrasena,
            nombre_empresa, razon_social, pais, nit,
            departamento, ciudad, sector, num_trabajadores, num_vacantes_anuales
        } = req.body;

        const { id_empresa } = req.params;

        const empresa = [
            nombre_contacto, telefono, correo_acceso, contrasena,
            nombre_empresa, razon_social, pais, nit,
            departamento, ciudad, sector, num_trabajadores, num_vacantes_anuales,
            id_empresa
        ];

        const updatedEmpresa = await actualizarEmpresa(empresa);
        res.status(200).json(updatedEmpresa);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ELIMINAR EMPRESA
router.delete('/:id_empresa', async (req, res) => {
    try {
        const result = await eliminarEmpresa(req.params.id_empresa);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// LOGIN EMPRESA
router.post('/login', async (req, res) => {
    try {
        const { correo_acceso, contrasena } = req.body;

        if (!correo_acceso || !contrasena) {
            return res.status(400).json({ error: 'Faltan datos' });
        }

        const empresa = await loginEmpresa(correo_acceso, contrasena);
        res.status(200).json({ message: 'Login exitoso', empresa });
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
});

export default router;
