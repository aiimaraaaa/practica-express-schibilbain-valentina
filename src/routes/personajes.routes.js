import { Router } from "express";
import {
  obtenerPersonajes,
  obtenerPersonajePorId,
  agregarPersonaje,
  modificarPersonaje,
  eliminarPersonaje,
} from "../controllers/personajes.controllers.js";

const personajesRoutes = Router();

personajesRoutes.get("/", obtenerPersonajes);
personajesRoutes.get("/:id", obtenerPersonajePorId);
personajesRoutes.post("/", agregarPersonaje);
personajesRoutes.put("/:id", modificarPersonaje);
personajesRoutes.delete("/:id", eliminarPersonaje);

export { personajesRoutes };