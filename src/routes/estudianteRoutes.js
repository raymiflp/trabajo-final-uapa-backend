import express from "express";
import { estudianteController } from "../controllers/estudianteController.js";

const router = express.Router();

router.get("/", estudianteController.getAll);
router.get("/:id", estudianteController.getById);
router.post("/", estudianteController.create);
router.put("/:id", estudianteController.update);
router.delete("/:id", estudianteController.delete);

export default router;
