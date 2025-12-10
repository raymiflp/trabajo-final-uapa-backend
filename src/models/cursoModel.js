import { db } from "../config/db.js";

export const Curso = {
    getAll: async () => {
        const [rows] = await db.query("SELECT * FROM cursos");
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query(
            "SELECT * FROM cursos WHERE id = ?",
            [id]
        );
        return rows[0];
    },

    create: async (data) => {
        const [result] = await db.query(
            `INSERT INTO cursos (codigo, nombre, descripcion, creditos)
            VALUES (?, ?, ?, ?)`,
            [
                data.codigo,
                data.nombre,
                data.descripcion,
                data.creditos
            ]
        );
        return result.insertId;
    },

    update: async (id, data) => {
        const [result] = await db.query(
            `UPDATE cursos SET
                codigo = ?, nombre = ?, descripcion = ?, creditos = ?
            WHERE id = ?`,
            [
                data.codigo,
                data.nombre,
                data.descripcion,
                data.creditos,
                id
            ]
        );
        return result.affectedRows;
    },

    delete: async (id) => {
        const [result] = await db.query(
            "DELETE FROM cursos WHERE id = ?",
            [id]
        );
        return result.affectedRows;
    }
};
