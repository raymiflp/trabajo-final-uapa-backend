import express from "express";
import {
    getInscripciones,
    crearInscripcion,
    actualizarInscripcion,
    eliminarInscripcion
} from "../controllers/inscripcionController.js";

const router = express.Router();

router.get("/", getInscripciones);
router.post("/", crearInscripcion);
router.put("/:id", actualizarInscripcion);
router.delete("/:id", eliminarInscripcion);

export default router;