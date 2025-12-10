import { UsuarioModelo } from "../models/UsuarioModel.js";

export const registrarUsuario = async (req, res) => {
    try {
        const { username, password, rol } = req.body;
        const id = await UsuarioModelo.create({ username, password, rol });
        res.json({ mensaje: "Usuario registrado", id });
    } catch (error) {
        res.status(500).json({ error: "Error al registrar usuario" });
    }
};

export const loginUsuario = async (req, res) => {
    try {
        const { username, password } = req.body;
        const usuario = await UsuarioModelo.findByUsername(username);

        if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
        if (usuario.password !== password)
            return res.status(401).json({ error: "Contraseña incorrecta" });

        res.json({
            mensaje: "Login exitoso",
            usuario: { id: usuario.id, username: usuario.username, rol: usuario.rol }
        });
    } catch (error) {
        res.status(500).json({ error: "Error al iniciar sesión" });
    }
};

export const getUsuarios = async (req, res) => {
    try {
        const usuarios = await UsuarioModelo.findAll();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener usuarios" });
    }
};

export const getUsuarioById = async (req, res) => {
    try {
        const usuario = await UsuarioModelo.findById(req.params.id);
        if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener usuario" });
    }
};

export const actualizarUsuario = async (req, res) => {
    try {
        const affectedRows = await UsuarioModelo.update(req.params.id, req.body);
        if (affectedRows === 0)
            return res.status(404).json({ error: "Usuario no encontrado" });
        res.json({ mensaje: "Usuario actualizado" });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar usuario" });
    }
};

export const eliminarUsuario = async (req, res) => {
    try {
        const affectedRows = await UsuarioModelo.delete(req.params.id);
        if (affectedRows === 0)
            return res.status(404).json({ error: "Usuario no encontrado" });
        res.json({ mensaje: "Usuario eliminado" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar usuario" });
    }
};
