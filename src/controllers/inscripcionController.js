import { InscripcionModelo } from "../models/inscripcionModel.js";

export const getInscripciones = async (req, res) => {
    try {
        const data = await InscripcionModelo.getAll();
        res.json(data);
    } catch {
        res.status(500).json({ error: "Error al obtener inscripciones" });
    }
};

export const crearInscripcion = async (req, res) => {
    try {
        const id = await InscripcionModelo.create(req.body);
        res.json({ mensaje: "Inscripción creada", id });
    } catch {
        res.status(500).json({ error: "Error al crear inscripción" });
    }
};

export const actualizarInscripcion = async (req, res) => {
    try {
        await InscripcionModelo.update(req.params.id, req.body);
        res.json({ mensaje: "Inscripción actualizada" });
    } catch {
        res.status(500).json({ error: "Error al actualizar inscripción" });
    }
};

export const eliminarInscripcion = async (req, res) => {
    try {
        await InscripcionModelo.delete(req.params.id);
        res.json({ mensaje: "Inscripción eliminada" });
    } catch {
        res.status(500).json({ error: "Error al eliminar inscripción" });
    }
};
