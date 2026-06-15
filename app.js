import express from "express";

import { personajes } from "./src/data/personajes.js";

const app = express();

app.use(express.json());

app.use("/api", personajeRouter);

app.listen(3003, () => {
    console.log("Servidor corriendo en el puerto 3003");
});