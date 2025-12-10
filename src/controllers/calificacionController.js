import { CalificacionModelo } from "../models/calificacionModel.js";

export const getCalificaciones = async (req, res) => {
    try {
        const data = await CalificacionModelo.getAll();
        res.json(data);
    } catch {
        res.status(500).json({ error: "Error al obtener calificaciones" });
    }
};

export const crearCalificacion = async (req, res) => {
    try {
        const id = await CalificacionModelo.create(req.body);
        res.json({ mensaje: "Calificación registrada", id });
    } catch {
        res.status(500).json({ error: "Error al crear calificación" });
    }
};

export const actualizarCalificacion = async (req, res) => {
    try {
        await CalificacionModelo.update(req.params.id, req.body);
        res.json({ mensaje: "Calificación actualizada" });
    } catch {
        res.status(500).json({ error: "Error al actualizar calificación" });
    }
};

export const eliminarCalificacion = async (req, res) => {
    try {
        await CalificacionModelo.delete(req.params.id);
        res.json({ mensaje: "Calificación eliminada" });
    } catch {
        res.status(500).json({ error: "Error al eliminar calificación" });
    }
};
