import { Router } from 'express';
import { loginAdmin } from '../services/adminServices.js';

const router = Router();

// LOGIN ADMIN
router.post('/login', async (req, res) => {
    try {
        const { username, contrasena } = req.body;

        if (!username || !contrasena) {
            return res.status(400).json({
                error: 'Faltan datos'
            });
        }

        const admin = await loginAdmin(username, contrasena);

        res.json({
            message: 'Login exitoso',
            admin
        });

    } catch (err) {
        res.status(401).json({
            error: err.message
        });
    }
});

export default router;