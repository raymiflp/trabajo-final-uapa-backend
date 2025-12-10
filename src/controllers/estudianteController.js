import { Estudiante } from "../models/estudianteModel.js";

export const estudianteController = {
    
    getAll: async (req, res) => {
        try {
            const estudiantes = await Estudiante.getAll();
            res.json(estudiantes);
        } catch (error) {
            res.status(500).json({ error: "Error al obtener estudiantes" });
        }
    },

    getById: async (req, res) => {
        try {
            const id = req.params.id;
            const estudiante = await Estudiante.getById(id);

            if (!estudiante) {
                return res.status(404).json({ error: "Estudiante no encontrado" });
            }

            res.json(estudiante);
        } catch (error) {
            res.status(500).json({ error: "Error al obtener el estudiante" });
        }
    },

    create: async (req, res) => {
        try {
            const id = await Estudiante.create(req.body);
            res.json({ message: "Estudiante creado", id });
        } catch (error) {
            res.status(500).json({ error: "Error al crear estudiante" });
        }
    },

    update: async (req, res) => {
        try {
            const id = req.params.id;
            const filas = await Estudiante.update(id, req.body);

            if (filas === 0) {
                return res.status(404).json({ error: "Estudiante no encontrado" });
            }

            res.json({ message: "Estudiante actualizado" });
        } catch (error) {
            res.status(500).json({ error: "Error al actualizar estudiante" });
        }
    },

    delete: async (req, res) => {
        try {
            const id = req.params.id;
            const filas = await Estudiante.delete(id);

            if (filas === 0) {
                return res.status(404).json({ error: "Estudiante no encontrado" });
            }

            res.json({ message: "Estudiante eliminado" });
        } catch (error) {
            res.status(500).json({ error: "Error al eliminar estudiante" });
        }
    }
};
