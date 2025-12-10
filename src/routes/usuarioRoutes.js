import express from "express";
import {
    registrarUsuario,
    loginUsuario,
    getUsuarios,
    getUsuarioById,
    actualizarUsuario,
    eliminarUsuario
} from "../controllers/usuarioController.js";

const router = express.Router();

router.post("/register", registrarUsuario);
router.post("/login", loginUsuario);
router.get("/", getUsuarios);
router.get("/:id", getUsuarioById);
router.put("/:id", actualizarUsuario);
router.delete("/:id", eliminarUsuario);

export default router;
