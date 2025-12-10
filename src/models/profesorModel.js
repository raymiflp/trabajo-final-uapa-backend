import { db } from "../config/db.js";

export const Profesor = {

    getAll: async () => {
        const [rows] = await db.query("SELECT * FROM profesores");
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query(
            "SELECT * FROM profesores WHERE id = ?",
            [id]
        );
        return rows[0];
    },

    create: async (data) => {
        const [result] = await db.query(
            `INSERT INTO profesores (nombre, apellido, email, telefono, especialidad)
            VALUES (?, ?, ?, ?, ?)`,
            [
                data.nombre,
                data.apellido,
                data.email,
                data.telefono,
                data.especialidad
            ]
        );
        return result.insertId;
    },

    update: async (id, data) => {
        const [result] = await db.query(
            `UPDATE profesores SET
                nombre = ?, apellido = ?, email = ?, telefono = ?, especialidad = ?
            WHERE id = ?`,
            [
                data.nombre,
                data.apellido,
                data.email,
                data.telefono,
                data.especialidad,
                id
            ]
        );
        return result.affectedRows;
    },

    delete: async (id) => {
        const [result] = await db.query(
            "DELETE FROM profesores WHERE id = ?",
            [id]
        );
        return result.affectedRows;
    }
};
