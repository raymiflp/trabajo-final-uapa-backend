import { db } from "../config/db.js";

export const UsuarioModelo = {
    create: async (data) => {
        const [result] = await db.query(
            "INSERT INTO usuarios (username, password, rol) VALUES (?, ?, ?)",
            [data.username, data.password, data.rol]
        );
        return result.insertId;
    },

    findAll: async () => {
        const [rows] = await db.query("SELECT id, username, rol FROM usuarios");
        return rows;
    },

    findById: async (id) => {
        const [rows] = await db.query(
            "SELECT id, username, rol FROM usuarios WHERE id = ?",
            [id]
        );
        return rows[0];
    },

    update: async (id, data) => {
        const [result] = await db.query(
            "UPDATE usuarios SET username = ?, password = ?, rol = ? WHERE id = ?",
            [data.username, data.password, data.rol, id]
        );
        return result.affectedRows;
    },

    delete: async (id) => {
        const [result] = await db.query(
            "DELETE FROM usuarios WHERE id = ?",
            [id]
        );
        return result.affectedRows;
    },

    findByUsername: async (username) => {
        const [rows] = await db.query(
            "SELECT * FROM usuarios WHERE username = ?",
            [username]
        );
        return rows[0];
    }
};
