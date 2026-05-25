import { pool } from '../db.js';
import bcrypt from 'bcryptjs';

export const getAllUsuarios = async () => {
    const result = await pool.query(
        'SELECT * FROM usuarios ORDER BY fecha_creacion DESC'
    );
    return result.rows;
};

// Buscar usuario por correo
export const getUsuarioByCorreo = async (correo) => {
    const result = await pool.query(
        'SELECT * FROM usuarios WHERE correo_acceso = $1',
        [correo]
    );
    return result.rows;
};

// Buscar usuario por nombre (Filtro LIKE)
export const getBuscarNombre = async (nombre) => {
    const buscar = `%${nombre}%`;
    const result = await pool.query(
        'SELECT * FROM usuarios WHERE nombre ILIKE $1 OR apellido ILIKE $1',
        [buscar]
    );
    return result.rows;
};

// REGISTRAR USUARIO
export const registrarUsuario = async (
    nombre, apellido, telefono, correo_acceso, 
    contrasena, fecha_nacimiento, departamento, ciudad) => {
    try {
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(contrasena, salt);

        const query = `
            INSERT INTO usuarios (
                nombre, apellido, telefono, correo_acceso, 
                contrasena, fecha_nacimiento, departamento, ciudad
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
            RETURNING id_usuario, nombre, apellido, correo_acceso
        `;

        const result = await pool.query(query, [
            nombre,
            apellido,
            telefono,
            correo_acceso,
            hash,
            fecha_nacimiento,
            departamento,
            ciudad
        ]);

        return result.rows[0];

    } catch (err) {
        throw err;
    }
};

// ACTUALIZAR USUARIO
export const actualizarUsuario = async (usuarioData) => {
    const [
        nombre,
        apellido,
        telefono,
        correo_acceso,
        contrasena,
        fecha_nacimiento,
        departamento,
        ciudad,
        id_usuario
    ] = usuarioData;

    try {
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(contrasena, salt);

        const query = `
            UPDATE usuarios SET
                nombre = $1,
                apellido = $2,
                telefono = $3,
                correo_acceso = $4,
                contrasena = $5,
                fecha_nacimiento = $6,
                departamento = $7,
                ciudad = $8
            WHERE id_usuario = $9
            RETURNING *
        `;

        const result = await pool.query(query, [
            nombre,
            apellido,
            telefono,
            correo_acceso,
            hash,
            fecha_nacimiento,
            departamento,
            ciudad,
            id_usuario
        ]);

        if (result.rowCount === 0) {
            throw new Error('Usuario no encontrado');
        }

        return result.rows[0];

    } catch (err) {
        throw err;
    }
};

// ELIMINAR USUARIO
export const eliminarUsuario = async (id_usuario) => {
    try {
        const result = await pool.query(
            'DELETE FROM usuarios WHERE id_usuario = $1 RETURNING *',
            [id_usuario]
        );

        if (result.rowCount === 0) {
            throw new Error('Usuario no encontrado');
        }

        return {
            message: 'Usuario eliminado correctamente',
            usuario: result.rows[0]
        };

    } catch (err) {
        throw err;
    }
};

// LOGIN USUARIO 
export const loginUsuario = async (correo_acceso, contrasena) => {
    try {
        const result = await pool.query(
            'SELECT * FROM usuarios WHERE correo_acceso = $1',
            [correo_acceso]
        );

        if (result.rowCount === 0) {
            throw new Error('Usuario no encontrado');
        }

        const usuario = result.rows[0];

        const passwordValida = bcrypt.compareSync(
            contrasena,
            usuario.contrasena
        );

        if (!passwordValida) {
            throw new Error('Contraseña incorrecta');
        }

        return {
            id_usuario: usuario.id_usuario,
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            correo_acceso: usuario.correo_acceso
        };

    } catch (err) {
        throw err;
    }
};

