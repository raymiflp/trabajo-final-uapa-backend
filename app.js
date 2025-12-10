import express from "express";
import { db } from "./src/config/db.js";
import estudianteRoutes from "./src/routes/estudianteRoutes.js";
import cursoRoutes from "./src/routes/cursoRoutes.js";
import profesorRoutes from "./src/routes/profesorRoutes.js";
import inscripcionRoutes from "./src/routes/inscripcionRoutes.js";
import calificacionRoutes from "./src/routes/calificacionRoutes.js";
import usuarioRoutes from "./src/routes/usuarioRoutes.js";

const app = express();

app.use(express.json());

app.use("/estudiantes", estudianteRoutes);
app.use("/cursos", cursoRoutes);
app.use("/profesores", profesorRoutes);
app.use("/inscripciones", inscripcionRoutes);
app.use("/calificaciones", calificacionRoutes);
app.use("/usuarios", usuarioRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando");
});

app.listen(4000, () => {
  console.log("Servidor en puerto 4000");
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await db.query("SELECT 1 + 1 AS result");
    res.json(result[0]);
  } catch (error) {
    res.send("Error al conectar con la base de datos: " + error);
  }
});

