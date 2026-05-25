import * as ofertaService from "../services/ofertaService.js";

export const getOfertas = async (req, res) => {
  const data = await ofertaService.getOfertas();
  res.json(data);
};

export const getOfertasActivas = async (req, res) => {
  const data = await ofertaService.getOfertasActivas();
  res.json(data);
};

export const getOfertasPorEmpresa = async (req, res) => {
  const data = await ofertaService.getOfertasPorEmpresa(req.params.id);
  res.json(data);
};

export const crearOferta = async (req, res) => {
  try {
    const nueva = await ofertaService.crearOferta(req.body);
    res.status(201).json(nueva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear oferta" });
  }
};

export const getOfertasCompletas = async (req, res) => {
  const data = await ofertaService.getOfertasCompletas();
  res.json(data);
};

export const actualizarEstadoOferta = async (req, res) => {
  try {
    const data = await ofertaService.actualizarEstadoOferta(req.params.id, req.body.estado);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar estado" });
  }
};

export const eliminarOferta = async (req, res) => {
  try {
    const data = await ofertaService.eliminarOferta(req.params.id);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar oferta" });
  }
};