import {
  crearPostulacion,
  obtenerPostulados,
  actualizarEstadoPostulacion
} from "../services/postulacionServices.js";

export const crear = async (req, res) => {
  try {
    const { usuario_id, oferta_id } = req.body;
    const postulacion = await crearPostulacion(usuario_id, oferta_id);
    res.json(postulacion);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error al crear postulación",
      error: error.message
    });
  }
};

export const obtenerPostuladosEmpresa = async (req, res) => {
  try {
    const { empresaId } = req.params;
    const candidatos = await obtenerPostulados(empresaId);
    res.json(candidatos);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error al obtener postulados",
      error: error.message
    });
  }
};

export const actualizarEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    const result = await actualizarEstadoPostulacion(id, estado);
    res.json(result);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error al actualizar estado",
      error: error.message
    });
  }
};