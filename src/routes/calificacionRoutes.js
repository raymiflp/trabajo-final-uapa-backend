import express from "express";
import {
    getCalificaciones,
    crearCalificacion,
    actualizarCalificacion,
    eliminarCalificacion
} from "../controllers/calificacionController.js";

const router = express.Router();

router.get("/", getCalificaciones);
router.post("/", crearCalificacion);
router.put("/:id", actualizarCalificacion);
router.delete("/:id", eliminarCalificacion);

export default router;
