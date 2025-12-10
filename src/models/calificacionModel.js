import { db } from "../config/db.js";

export const CalificacionModelo = {
    getAll: async () => {
        const [rows] = await db.query(`
            SELECT ca.*,
                e.nombre AS estudiante_nombre,
                e.apellido AS estudiante_apellido,
                c.nombre AS curso_nombre
            FROM calificaciones ca
            JOIN estudiantes e ON ca.estudiante_id = e.id
            JOIN cursos c ON ca.curso_id = c.id
        `);
        return rows;
    },

    create: async (data) => {
        const [result] = await db.query(
            "INSERT INTO calificaciones (estudiante_id, curso_id, nota, descripcion) VALUES (?, ?, ?, ?)",
            [data.estudiante_id, data.curso_id, data.nota, data.descripcion]
        );
        return result.insertId;
    },

    update: async (id, data) => {
        await db.query(
            "UPDATE calificaciones SET nota = ?, descripcion = ? WHERE id = ?",
            [data.nota, data.descripcion, id]
        );
        return true;
    },

    delete: async (id) => {
        await db.query("DELETE FROM calificaciones WHERE id = ?", [id]);
        return true;
    },
};
