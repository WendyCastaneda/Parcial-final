// Importamos express, el framework para manejar rutas y peticiones
import express from 'express';

// Importamos cors para permitir peticiones desde el frontend
import cors from 'cors';

import dotenv from 'dotenv';
dotenv.config();

// IMPORTACIONES CORREGIDAS
import empresaRouter from './routes/empresaRoutes.js';
import usuarioRouter from './routes/usuarioRoutes.js';
import adminRouter from './routes/adminRoutes.js';
import planesRouter from './routes/planesRoutes.js';
import dashboardRouter from './routes/dashboardRoutes.js';
import ofertaRouter from './routes/ofertaRoutes.js';
import postulacionRouter from './routes/postulacionRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Definimos una ruta GET en la raíz del servidor
app.get('/', (req, res) => {
    res.send('¡Servidor de JobMatch funcionando correctamente!');
});

// Rutas principales
app.use('/empresas', empresaRouter);
app.use('/usuarios', usuarioRouter);
app.use('/admin', adminRouter);
app.use('/planes', planesRouter);
app.use('/dashboard',dashboardRouter);
app.use('/api/ofertas', ofertaRouter);
app.use("/postulaciones", postulacionRouter);



// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});