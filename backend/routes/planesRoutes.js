import { Router } from 'express';
import {
    registrarPlan,
    obtenerPlanesPorEmpresa,
    obtenerPlanActivo
} from '../services/planesServices.js';

const router = Router();

// REGISTRAR PLAN
router.post('/registrar', async (req, res) => {
    try {

        console.log("BODY RECIBIDO:", req.body);

        const { nombre, precio, id_empresa } = req.body;

        if (!nombre || !precio || !id_empresa) {
            return res.status(400).json({
                error: 'Faltan datos del plan'
            });
        }

        // Verificar si ya tiene un plan activo
        const planExistente = await obtenerPlanActivo(id_empresa);

        if (planExistente) {
            return res.status(409).json({
                error: 'plan_activo',
                mensaje: `Ya cuentas con el plan "${planExistente.nombre}" activo. Cancela tu plan actual para contratar uno nuevo.`,
                plan: planExistente
            });
        }

        const plan = await registrarPlan(nombre, precio, id_empresa);

        res.status(201).json(plan);

    } catch (err) {
        console.error("ERROR EN /registrar:", err.message);
        res.status(500).json({ error: err.message });
    }
});

// GET PLANES EMPRESA
router.get('/empresa/:id_empresa', async (req, res) => {
    try {

        const { id_empresa } = req.params;

        const planes = await obtenerPlanesPorEmpresa(id_empresa);

        res.json(planes);

    } catch (err) {
        console.error("ERROR EN /empresa:", err.message);
        res.status(500).json({ error: err.message });
    }
});

// GET PLAN ACTIVO
router.get('/activo/:id_empresa', async (req, res) => {
    try {

        const { id_empresa } = req.params;

        const plan = await obtenerPlanActivo(id_empresa);

        res.json(plan || null);

    } catch (err) {
        console.error("ERROR EN /activo:", err.message);
        res.status(500).json({ error: err.message });
    }
});

export default router;