import { Router } from 'express';
import {
    totalUsuarios,
    totalEmpresas,
    crecimientoMensualUsuarios,
    empresasRecientes,
    empresasPorSector
} from '../services/dashboardServices.js';

const router = Router();

router.get('/totales', async (req, res) => {
    try {
        const [usuarios, empresas] = await Promise.all([
            totalUsuarios(),
            totalEmpresas()
        ]);
        res.json({ usuarios, empresas });
    } catch (err) {
        console.error("ERROR /dashboard/totales:", err.message);
        res.status(500).json({ error: err.message });
    }
});

router.get('/crecimiento-usuarios', async (req, res) => {
    try {
        const data = await crecimientoMensualUsuarios();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/empresas-recientes', async (req, res) => {
    try {
        const data = await empresasRecientes();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/empresas-por-sector', async (req, res) => {
    try {
        const data = await empresasPorSector();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;