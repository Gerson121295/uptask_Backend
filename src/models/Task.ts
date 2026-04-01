

import mongoose, { Document, Schema, Types } from "mongoose";

const taskStatus = {
    PENDING: 'pending',
    ON_HOLD: 'onHold',
    IN_PROGRESS: 'inProgress',
    UNDER_REVIEW: 'underReview',
    COMPLETED: 'completed'
} as const  //agregar: as const  define que los campos de taskStatus no se pueden modificar.

//Define el type TaskStatus y que sea asigna el type taskStatus y se define que solo pueda tener los valores definidos en taskStatus
export type TaskStatus = typeof taskStatus[keyof typeof taskStatus]

//Relacion - 1 Proyecto puede tener Muchas tareas, pero 1 tarea solo puede estar en 1 proyecto
// Relacion: Proyecto 1:N Tareas    -> Tarea 1:1 Proyecto

//Type del modelo: Type/Interface 
//Document Hereda todo su tipado y permite definir la forma del type
//export type TaskType = Document & { //Tipado usando Type- Se agrega Type
export interface ITask extends Document { //Tipado usando Interface - Se agrega I
    name: string
    description: string

    //ID-Relacion: Agregando el id del proyecto donde esta asignada la tarea - Ya que cada tarea tiene/esta un projecto
    project: Types.ObjectId  //Tipo de dato de project es ObjectId que es un campo de ID de Proyect generado por mongo.
    
    status: TaskStatus //El campo status solo puede tener los valores definidos en TaskStatus
}

//Schema del Modelo y su tipo de dato que tendra en la DB Mongo
export const TaskSchema : Schema = new Schema({
    name: {
        type : String,  //Tipo de dato que tendra projectName en la DB Mongo
        trim: true, //Corta o elimina los espacios escrito por el usuario en projectName
        required: true,
        //unique: true //El dato del projectName debe ser unico
    },
    description: {
        type : String,  //Tipo de dato que tendra projectName en la DB Mongo
        trim: true, //Corta o elimina los espacios escrito por el usuario en projectName
        required: true,
    },

    //ID-Relacion: 1 tarea solo puede estar en 1 proyecto(Tarea 1:1 Proyecto)
    //Por eso en Task se definio project que almacenará el id del proyecto donde la tarea fue asignada. Tarea 1:1 Proyecto en task solo almacena el id del proyecto
    //Crea el campo project(id del Proyecto donde esta asignada la tarea) en el Documento Task de la DB Mongo. - Ya que cada tarea tiene/esta un projecto
    project: {
        type: Types.ObjectId, //Tipo de dato de project es ObjectId que es un campo de ID de Proyect generado por mongo.
        ref: 'Project' //Project (Es el nombre del Documento a relacionar con Task)Donde encontrará la informacion id para asignarlo al campo project
    },
    status: {
        type: String,
        enum: Object.values(taskStatus), //con enum, status solo acepta 1 de las opciones definidas en taskStatus
        default: taskStatus.PENDING
    }
}
,{timestamps: true} //agregar: ,{timestamps: true}  genera los campos createdAt y updatedAt en el documento
)


//Se crea y registra el Modelo Project a la instancia o DB de Mongo Creando el Documento Task y se define ProjectSchema el Schema o estructura(tipo dato, unico, etc.) a tener en la DB
//Y se agrega el tipado(typeScript) ProjectType/IProject para que cuando se llame Project tenga ese tipado de dato de ProjectType. Y pueda dar el autocompletado de codigo

//const Task = mongoose.model<TaskType>('Task', ProjectSchema); //F-Aplicar typado con type
const Task = mongoose.model<ITask>('Task', TaskSchema); //F-Aplicar typado con Interface
export default Task;


// Formato del Documento Proyect almacenado en mongo DB
/*
{
  _id: ObjectId('69cbff0d6844803d59a91b64')     //"_id": "69cbff0d6844803d59a91b64",
  name: "Definir framework CSS"
  description: "Buscar el mejor framework de CSS para este projecto"
  status: "pending"
  project: 69c7fd16d8512ff0d4e7bc59
  createdAt: 2026-03-31T17:06:21.528+00:00
  updatedAt: 2026-03-31T17:06:21.528+00:00
  __v: 0
}
  */

