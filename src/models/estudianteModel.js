import { db } from "../config/db.js";

export const Estudiante = {
    getAll: async () => {
        const [rows] = await db.query("SELECT * FROM estudiantes");
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query(
            "SELECT * FROM estudiantes WHERE id = ?",
            [id]
        );
        return rows[0];
    },

    create: async (data) => {
        const [result] = await db.query(
            `INSERT INTO estudiantes 
            (matricula, nombre, apellido, email, fecha_nacimiento, sexo, telefono, direccion, grado_actual)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                data.matricula,
                data.nombre,
                data.apellido,
                data.email,
                data.fecha_nacimiento,
                data.sexo,
                data.telefono,
                data.direccion,
                data.grado_actual
            ]
        );
        return result.insertId;
    },

    update: async (id, data) => {
        const [result] = await db.query(
            `UPDATE estudiantes SET
            matricula = ?, nombre = ?, apellido = ?, email = ?, fecha_nacimiento = ?, sexo = ?, telefono = ?, 
            direccion = ?, grado_actual = ?, estado = ?
            WHERE id = ?`,
            [
                data.matricula,
                data.nombre,
                data.apellido,
                data.email,
                data.fecha_nacimiento,
                data.sexo,
                data.telefono,
                data.direccion,
                data.grado_actual,
                data.estado,
                id
            ]
        );
        return result.affectedRows;
    },

    delete: async (id) => {
        const [result] = await db.query(
            "DELETE FROM estudiantes WHERE id = ?",
            [id]
        );
        return result.affectedRows;
    }
};
