import { db } from "../config/db.js";

export const InscripcionModelo = {
    getAll: async () => {
        const [rows] = await db.query(`
            SELECT i.*, 
                e.nombre AS estudiante_nombre,
                e.apellido AS estudiante_apellido,
                c.nombre AS curso_nombre
            FROM inscripciones i
            JOIN estudiantes e ON i.estudiante_id = e.id
            JOIN cursos c ON i.curso_id = c.id
        `);
        return rows;
    },

    create: async (data) => {
        const [result] = await db.query(
            "INSERT INTO inscripciones (estudiante_id, curso_id, estado) VALUES (?, ?, ?)",
            [data.estudiante_id, data.curso_id, data.estado]
        );
        return result.insertId;
    },

    update: async (id, data) => {
        await db.query(
            "UPDATE inscripciones SET estado = ? WHERE id = ?",
            [data.estado, id]
        );
        return true;
    },

    delete: async (id) => {
        await db.query("DELETE FROM inscripciones WHERE id = ?", [id]);
        return true;
    },
};
