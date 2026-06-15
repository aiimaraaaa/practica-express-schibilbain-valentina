import express from "express";
import { personajesRoutes } from "./src/routes/personajes.routes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/personajes", personajesRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});