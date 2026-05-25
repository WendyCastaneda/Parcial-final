import { pool } from '../db.js';

export const getOfertas = async () => {
  const result = await pool.query("SELECT * FROM oferta");
  return result.rows;
};

export const getOfertasActivas = async () => {
  const result = await pool.query(
    "SELECT * FROM oferta WHERE estado = 'Activa'"
  );
  return result.rows;
};

export const getOfertasPorEmpresa = async (empresaId) => {
  const result = await pool.query(
    "SELECT * FROM oferta WHERE empresa_id = $1",
    [empresaId]
  );
  return result.rows;
};

export const crearOferta = async (data) => {
  const result = await pool.query(
    `INSERT INTO oferta 
    (titulo, complemento, titulo_oferta, descripcion, salario, jornada, tipo_contrato, vacantes, estado, empresa_id, ubicacion_id)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
    RETURNING *`,
    [
      data.titulo,
      data.complemento,
      data.titulo_oferta,
      data.descripcion,
      data.salario,
      data.jornada,
      data.tipo_contrato,
      data.vacantes,
      data.estado,
      data.empresa_id,
      data.ubicacion_id
    ]
  );

  return result.rows[0];
};

export const getOfertasCompletas = async () => {
  const result = await pool.query(`SELECT * FROM oferta`);
  return result.rows;
};

export const actualizarEstadoOferta = async (id, estado) => {
  const result = await pool.query(
    'UPDATE oferta SET estado = $1 WHERE id = $2 RETURNING *',
    [estado, id]
  );
  return result.rows[0];
};

export const eliminarOferta = async (id) => {
  const result = await pool.query(
    'DELETE FROM oferta WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};