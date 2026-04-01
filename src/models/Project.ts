
import mongoose, { Document, PopulatedDoc, Schema, Types } from "mongoose";
import { ITask } from "./Task";

//Relacion - 1 Proyecto puede tener Muchas tareas, pero 1 tarea solo puede estar en 1 proyecto
// Relacion: Proyecto 1:N Tareas    -> Tarea 1:1 Proyecto

//Type/Interface del modelo: Define la forma (estructura) de los datos del proyecto.
//Document Hereda todo su tipado y permite definir la forma del type
//export type ProjectType = Document & { //Tipado usando Type- Se agrega Type
export interface IProject extends Document { //Tipado usando Interface - Se agrega I
    projectName: string
    clientName: string
    description: string

    //Campo-Relacion: Se agrega el campo tasks que hace relacion del proyecto con la tarea y que contendra la tarea
    //definida por el User Ya que cada tarea tiene/esta un projecto
    tasks: PopulatedDoc<ITask & Document>[] //PopulatedDoc permite traer la tarea y asignarla en tasks(array) y se tipea con <ITask & Document> 
    
}

//Schema del Modelo y su tipo de dato que tendra en la DB Mongo
const ProjectSchema : Schema = new Schema({
    projectName: { 
        type : String,  //Tipo de dato que tendra projectName en la DB Mongo
        required: true,
        trim: true, //Corta o elimina los espacios escrito por el usuario en projectName
        //unique: true //El dato del projectName debe ser unico
    },
    clientName: { 
        type : String,
        required: true,
        trim: true,
    },
    description: { 
        type : String,
        required: true,
        trim: true,
    },

    //Relacion: 1 Proyecto puede tener Muchas tareas(Proyecto 1:N Tareas) Por eso en Proyecto se definio tasks como array para que almacenes las tareas que seran Muchas
     //Campo-Relacion: Se agrega el campo tasks que hace relacion del proyecto con la tarea y que contendra las tarea en el Documento Project
    //Ya que cada tarea tiene/esta un projecto
    tasks: [ //Tasks sera de tipo Array que contendra las tareas del proyecto
        {
            type: Types.ObjectId,  //mongoose.Schema.Types.ObjectId
            ref: 'Task' //Task (Es el nombre del Documento a relacionar con Project)Donde encontrará la informacion de la tarea para asignarlo al campo tasks
        }
    ]

},{timestamps: true} //agregar: ,{timestamps: true}  genera los campos createdAt y updatedAt en el documento
) 

//Se crea y registra el Modelo Project a la instancia o DB de Mongo y se define ProjectSchema el Schema o estructura (tipo dato, unico, etc.) a tener en la DB
//Y se agrega el tipado(typeScript) ProjectType/IProject para que cuando se llame Project tenga ese tipado de dato de ProjectType. Y pueda dar el autocompletado de codigo

//const Project = mongoose.model<ProjectType>('Project', ProjectSchema); //F-Aplicar typado con type
const Project = mongoose.model<IProject>('Project', ProjectSchema); //F-Aplicar typado con Interface
export default Project;

// Formato del Documento Proyect almacenado en mongo DB
/*
{
  _id: ObjectId('69c7fd16d8512ff0d4e7bc59')     //"_id": "69c7fd16d8512ff0d4e7bc59", //Forma en que se muestra el id del documento en mongoDB
  projectName: "Point of sale",
  clientName: "Codigo con Juan",
  description: "Proyecto Point of sale 01 con Next y Mern",
  createdAt: 2026-03-28T16:53:40.383+00:00
  updatedAt: 2026-03-28T16:53:40.383+00:00
  __v: 0
}
*/


