
import { pool } from '../db.js';

import bcrypt from 'bcryptjs';

// Obtener todas las empresas
export const getAllEmpresas = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM empresa');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Buscar empresa por correo (PARA API)
export const getEmpresaByCorreo = async (req, res) => {
    const { correo } = req.params;
    try {
        const result = await pool.query(
            'SELECT * FROM empresa WHERE correo_acceso = $1',
            [correo]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// FUNCIÓN SOLO PARA LOGIN 
export const getEmpresaByCorreoLogin = async (correo) => {
    const result = await pool.query(
        'SELECT * FROM empresa WHERE correo_acceso = $1',
        [correo]
    );
    return result.rows[0]; 
};

// Buscar empresa por nombre
export const getBuscarNombre = async (nombre) => {
    const buscar = `%${nombre}%`;
    const result = await pool.query(
        'SELECT * FROM empresa WHERE nombre_empresa LIKE $1',
        [buscar]
    );
    return result.rows;
};

// REGISTRAR EMPRESA (CON CONTRASEÑA ENCRIPTADA)
export const registrarEmpresa = async (
    nombre_contacto,
    telefono,
    correo_acceso,
    contrasena,
    nombre_empresa,
    razon_social,
    pais,
    nit,
    departamento,
    ciudad,
    sector,
    num_trabajadores,
    num_vacantes_anuales
) => {
    try {
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(contrasena, salt);

        const query = `
            INSERT INTO empresa (
                nombre_contacto,
                telefono,
                correo_acceso,
                contrasena,
                nombre_empresa,
                razon_social,
                pais,
                nit,
                departamento,
                ciudad,
                sector,
                num_trabajadores,
                num_vacantes_anuales
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
            RETURNING *
        `;

        const result = await pool.query(query, [
            nombre_contacto,
            telefono,
            correo_acceso,
            hash, // contraseña encriptada
            nombre_empresa,
            razon_social,
            pais,
            nit,
            departamento,
            ciudad,
            sector,
            num_trabajadores,
            num_vacantes_anuales
        ]);

        return result.rows[0];

    } catch (err) {
        throw err;
    }
};


// LOGIN EMPRESA (CON BCRYPT)
export const loginEmpresa = async (correo, contrasena) => {

    const empresa = await getEmpresaByCorreoLogin(correo);

    if (!empresa) {
        throw new Error('Empresa no encontrada');
    }

    //  Comparar contraseña encriptada
    const esValida = bcrypt.compareSync(contrasena, empresa.contrasena);

    if (!esValida) {
        throw new Error('Credenciales incorrectas');
    }

    return empresa;
};

// ACTUALIZAR EMPRESA
export const actualizarEmpresa = async (empresa) => {
    const query = `
        UPDATE empresa SET
            nombre_contacto     = $1,
            telefono            = $2,
            correo_acceso       = $3,
            contrasena          = $4,
            nombre_empresa      = $5,
            razon_social        = $6,
            pais                = $7,
            nit                 = $8,
            departamento        = $9,
            ciudad              = $10,
            sector              = $11,
            num_trabajadores    = $12,
            num_vacantes_anuales= $13
        WHERE id_empresa = $14
        RETURNING *`;

    const result = await pool.query(query, empresa);

    if (result.rowCount === 0) {
        throw new Error('Empresa no encontrada');
    }

    return result.rows[0];
};

// ELIMINAR EMPRESA
export const eliminarEmpresa = async (id_empresa) => {
    try {
        const empresaAEliminar = await pool.query(
            'SELECT * FROM empresa WHERE id_empresa = $1',
            [id_empresa]
        );

        if (empresaAEliminar.rowCount === 0) {
            throw new Error('Empresa no encontrada');
        }

        await pool.query(
            'DELETE FROM empresa WHERE id_empresa = $1',
            [id_empresa]
        );

        return {
            message: 'Empresa eliminada correctamente',
            empresa: empresaAEliminar.rows[0]
        };

    } catch (err) {
        return { error: err.message };
    }
};