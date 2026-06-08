import { Schema, model } from "mongoose";

const Esqueleto_de_tabla = new Schema({
    Alumno: String,
    Matricula: String,
    Comentarios: String
})

export const Tabla = new model ("Tabla de formulario de calidad", Esqueleto_de_tabla)