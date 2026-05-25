import { pool } from "../db.js";

// CREAR POSTULACIÓN
export const crearPostulacion = async (usuario_id, oferta_id) => {
  try {
    const result = await pool.query(
      `
      INSERT INTO postulaciones (usuario_id, oferta_id)
      VALUES ($1, $2)
      RETURNING *
      `,
      [usuario_id, oferta_id]
    );
    return result.rows[0];
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// OBTENER POSTULADOS DE UNA EMPRESA
export const obtenerPostulados = async (empresaId) => {
  try {
    const result = await pool.query(
      `
      SELECT
        p.id,
        p.estado,
        u.id_usuario,
        u.nombre,
        u.apellido,
        u.correo_acceso AS correo,
        u.telefono,
        u.ciudad,
        c.archivo_url,
        o.id AS oferta_id,
        o.titulo,
        r.experiencia,
        r.estudios,
        r.conocimientos,
        p.fecha_postulacion

      FROM postulaciones p

      INNER JOIN usuarios u
        ON p.usuario_id = u.id_usuario

      INNER JOIN oferta o
        ON p.oferta_id = o.id

      LEFT JOIN cvs c
        ON u.id_usuario = c.id_usuario

      LEFT JOIN requerimientos r
        ON o.id = r.oferta_id

      WHERE o.empresa_id = $1

      ORDER BY p.fecha_postulacion DESC
      `,
      [empresaId]
    );
    return result.rows;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// ACTUALIZAR ESTADO
export const actualizarEstadoPostulacion = async (id, estado) => {
  try {
    const result = await pool.query(
      `
      UPDATE postulaciones
      SET estado = $1
      WHERE id = $2
      RETURNING *
      `,
      [estado, id]
    );
    return result.rows[0];
  } catch (error) {
    console.log(error);
    throw error;
  }
};