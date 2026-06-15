import { personajes } from "../data/personajes.js";

export const obtenerPersonajes = (req, res) => {
  res.status(200).json(personajes);
};

export const obtenerPersonajePorId = (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
  }
  const personaje = personajes.find((p) => p.id === id);
  if (!personaje) {
    return res.status(404).json({ mensaje: "Personaje no encontrado" });
  }
  res.status(200).json(personaje);
};

export const agregarPersonaje = (req, res) => {
  const { nombre, imagen } = req.body;
  if (!nombre || nombre.trim() === "" || !imagen || imagen.trim() === "") {
    return res.status(400).json({ mensaje: "Los campos nombre e imagen son obligatorios" });
  }
  const nuevoId = personajes.length > 0 ? personajes[personajes.length - 1].id + 1 : 1;
  const nuevoPersonaje = { id: nuevoId, nombre, imagen };
  personajes.push(nuevoPersonaje);
  res.status(201).json(nuevoPersonaje);
};

export const modificarPersonaje = (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
  }
  const body = req.body;
  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({ mensaje: "El cuerpo no puede estar vacío" });
  }
  for (const campo in body) {
    if (body[campo] === "" || body[campo] === null) {
      return res.status(400).json({ mensaje: `El campo ${campo} no puede estar vacío` });
    }
  }
  const index = personajes.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ mensaje: "Personaje no encontrado" });
  }
  personajes[index] = { ...personajes[index], ...body };
  res.status(200).json(personajes[index]);
};

export const eliminarPersonaje = (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
  }
  const index = personajes.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ mensaje: "Personaje no encontrado" });
  }
  personajes.splice(index, 1);
  res.status(200).json({ mensaje: "Personaje eliminado correctamente" });
};
