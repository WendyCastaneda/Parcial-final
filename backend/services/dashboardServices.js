import { pool } from '../db.js';

export const totalUsuarios = async () => {
    const result = await pool.query(`SELECT COUNT(*) AS total FROM usuarios`);
    return result.rows[0];
};

export const totalEmpresas = async () => {
    const result = await pool.query(`SELECT COUNT(*) AS total FROM empresa`);
    return result.rows[0];
};

export const crecimientoMensualUsuarios = async () => {
    const result = await pool.query(`
        SELECT 
            TO_CHAR(fecha_creacion, 'Mon') AS mes,
            COUNT(*) AS total
        FROM usuarios
        WHERE fecha_creacion >= NOW() - INTERVAL '6 months'
        GROUP BY DATE_TRUNC('month', fecha_creacion), TO_CHAR(fecha_creacion, 'Mon')
        ORDER BY DATE_TRUNC('month', fecha_creacion)
    `);
    return result.rows;
};

export const empresasRecientes = async () => {
    const result = await pool.query(`
        SELECT nombre_empresa, sector, fecha_creacion
        FROM empresa
        ORDER BY fecha_creacion DESC
        LIMIT 4
    `);
    return result.rows;
};

export const empresasPorSector = async () => {
    const result = await pool.query(`
        SELECT 
            COALESCE(sector, 'Sin sector') AS sector,
            COUNT(*) AS total
        FROM empresa
        GROUP BY sector
        ORDER BY total DESC
        LIMIT 5
    `);
    return result.rows;
};