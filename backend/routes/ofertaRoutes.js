import express from "express";
import {
  getOfertas,
  getOfertasActivas,
  getOfertasPorEmpresa,
  crearOferta,
  getOfertasCompletas,
  actualizarEstadoOferta,
  eliminarOferta
} from "../controller/ofertaController.js";

const router = express.Router();

router.get("/", getOfertas);
router.get("/activas", getOfertasActivas);
router.get("/empresa/:id", getOfertasPorEmpresa);
router.post("/", crearOferta);
router.get("/completas", getOfertasCompletas);
router.put("/:id/estado", actualizarEstadoOferta);
router.delete("/:id", eliminarOferta);

export default router;