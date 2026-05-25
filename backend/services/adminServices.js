import { pool } from '../db.js';
import bcrypt from 'bcryptjs';

// LOGIN ADMIN
export const loginAdmin = async (username, contrasena) => {

    const result = await pool.query(
        'SELECT * FROM admin WHERE username = $1',
        [username]
    );

    const admin = result.rows[0];

    if (!admin) {
        throw new Error('Admin no encontrado');
    }

    const esValida = bcrypt.compareSync(contrasena, admin.contrasena);

    if (!esValida) {
        throw new Error('Credenciales incorrectas');
    }

    // NO devolver contraseña
    delete admin.contrasena;

    return admin;
};