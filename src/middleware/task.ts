
import type { Request, Response, NextFunction } from "express";
import Task, { ITask } from "../models/Task";


//Permite reescribir el scoope global desde este modulo
declare global {
    namespace Express {
        //Con Interface permite agregar nuevos atributos sin perder los anteriores
        interface Request { 
            //con Interface se agrega un nuevo atributo task a Request 
            task: ITask //ITask es el tipo de dato de task
        }
    }
}

//Funcion para validar si una tarea existe o no
export async function taskExists(req: Request, res: Response, next: NextFunction){

    try {
         const { taskId } = req.params
            const task = await Task.findById(taskId)

              if(!task){
                const error = new Error('Tarea no encontrada.')
                return res.status(404).json({error: error.message});

                /* res.status(400).json({
                    ok: false,
                    msg: 'No existe una tarea con ese id'
                }) */
            }

            //Reescribir el request de forma global para pasarle la tarea con el id buscado
            req.task = task  //Luego de haber creado el atributo task al request, se le asigna la tarea validada

            next(); //Ejecuta la siguiente funcion/CODE
    } catch (error) {
        //console.log(error)
        res.status(500).json({
            error: 'Hubo un error'
        })
    }
}

//Valida si la tarea no pertenece al projecto
export function taskBelongsToProject(req: Request, res: Response, next: NextFunction){

    //valida si la tarea definida y encontrada no esta asignada al proyecto
    if(req.task.project.toString() !== req.project._id.toString()) { //obtiene la tarea desde el request validado en taskExists de task.ts llamado en projectRoutes.ts
        //return res.status(404).json({error: 'Tarea no encontrada en este proyecto'})
        const error = new Error('Acción no valida: Tarea no encontrada en este proyecto')
        return res.status(404).json({error: error.message})
    }
    next(); //Ejecuta la siguiente funcion/CODE
}
