import { pool } from '../db.js';

// VERIFICAR PLAN ACTIVO
export const obtenerPlanActivo = async (id_empresa) => {

    const query = `
        SELECT * FROM planes
        WHERE id_empresa = $1 AND activo = true
        ORDER BY id_plan DESC
        LIMIT 1
    `;

    const result = await pool.query(query, [String(id_empresa)]);

    return result.rows[0] || null;
};

// REGISTRAR PLAN
export const registrarPlan = async (nombre, precio, id_empresa) => {

    const query = `
        INSERT INTO planes 
        (nombre, precio, descripcion, id_empresa, activo, fecha_creacion)
        VALUES ($1, $2, $3, $4, true, NOW())
        RETURNING *
    `;

    const result = await pool.query(query, [
        nombre,
        precio,
        'Plan contratado desde plataforma',
        String(id_empresa)
    ]);

    return result.rows[0];
};

// OBTENER PLANES
export const obtenerPlanesPorEmpresa = async (id_empresa) => {

    const query = `
        SELECT * FROM planes
        WHERE id_empresa = $1
        ORDER BY id_plan DESC
    `;

    const result = await pool.query(query, [String(id_empresa)]);

    return result.rows;
};