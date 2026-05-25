import { obtenerOfertas } from "../services/requerimientoServices.js";

export const getRequerimientos = async (req, res) => {
  try {
    const data = await obtenerOfertas();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error" });
  }
};