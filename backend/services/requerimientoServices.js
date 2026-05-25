import { pool } from '../db.js';

export const obtenerOfertas = async () => {
  try {

    const result = await pool.query(`
      SELECT 
        o.id,
        o.titulo,
        o.salario,
        o.estado,
        o.ubicacion_id,
        r.experiencia,
        r.edad_min,
        r.edad_max
      FROM oferta o
      LEFT JOIN requerimientos r 
      ON o.id = r.oferta_id
      ORDER BY o.id DESC
    `);

    return result.rows;

  } catch (error) {
    console.error("ERROR REAL:", error); 
    throw error;
  }
};