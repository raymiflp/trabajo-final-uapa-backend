import { Profesor } from "../models/profesorModel.js";

export const profesorController = {

    getAll: async (req, res) => {
        try {
            const profesores = await Profesor.getAll();
            res.json(profesores);
        } catch (error) {
            res.status(500).json({ error: "Error al obtener profesores" });
        }
    },

    getById: async (req, res) => {
        try {
            const profesor = await Profesor.getById(req.params.id);

            if (!profesor) {
                return res.status(404).json({ error: "Profesor no encontrado" });
            }

            res.json(profesor);
        } catch (error) {
            res.status(500).json({ error: "Error al obtener el profesor" });
        }
    },

    create: async (req, res) => {
        try {
            const id = await Profesor.create(req.body);
            res.json({ message: "Profesor creado", id });
        } catch (error) {
            res.status(500).json({ error: "Error al crear profesor" });
        }
    },

    update: async (req, res) => {
        try {
            const filas = await Profesor.update(req.params.id, req.body);

            if (filas === 0) {
                return res.status(404).json({ error: "Profesor no encontrado" });
            }

            res.json({ message: "Profesor actualizado" });
        } catch (error) {
            res.status(500).json({ error: "Error al actualizar profesor" });
        }
    },

    delete: async (req, res) => {
        try {
            const filas = await Profesor.delete(req.params.id);

            if (filas === 0) {
                return res.status(404).json({ error: "Profesor no encontrado" });
            }

            res.json({ message: "Profesor eliminado" });
        } catch (error) {
            res.status(500).json({ error: "Error al eliminar profesor" });
        }
    }
};
