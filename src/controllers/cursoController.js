import { Curso } from "../models/cursoModel.js";

export const cursoController = {

    getAll: async (req, res) => {
        try {
            const cursos = await Curso.getAll();
            res.json(cursos);
        } catch (error) {
            res.status(500).json({ error: "Error al obtener cursos" });
        }
    },

    getById: async (req, res) => {
        try {
            const curso = await Curso.getById(req.params.id);

            if (!curso) {
                return res.status(404).json({ error: "Curso no encontrado" });
            }

            res.json(curso);
        } catch (error) {
            res.status(500).json({ error: "Error al obtener el curso" });
        }
    },

    create: async (req, res) => {
        try {
            const id = await Curso.create(req.body);
            res.json({ message: "Curso creado", id });
        } catch (error) {
            res.status(500).json({ error: "Error al crear curso" });
        }
    },

    update: async (req, res) => {
        try {
            const filas = await Curso.update(req.params.id, req.body);

            if (filas === 0) {
                return res.status(404).json({ error: "Curso no encontrado" });
            }

            res.json({ message: "Curso actualizado" });
        } catch (error) {
            res.status(500).json({ error: "Error al actualizar curso" });
        }
    },

    delete: async (req, res) => {
        try {
            const filas = await Curso.delete(req.params.id);

            if (filas === 0) {
                return res.status(404).json({ error: "Curso no encontrado" });
            }

            res.json({ message: "Curso eliminado" });
        } catch (error) {
            res.status(500).json({ error: "Error al eliminar curso" });
        }
    }
};
