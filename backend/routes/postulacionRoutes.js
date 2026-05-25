import express from "express";

import {
  crear,
  obtenerPostuladosEmpresa,
  actualizarEstado
} from "../controller/postulacionController.js";

const router = express.Router();

router.post("/", crear);
router.get("/empresa/:empresaId", obtenerPostuladosEmpresa);
router.put("/:id/estado", actualizarEstado);

export default router;