import express from "express";
import { getRequerimientos } from "../controllers/requerimientoController.js";

const router = express.Router();

router.get("/", getRequerimientos);

export default router;