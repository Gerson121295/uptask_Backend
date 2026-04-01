

import type { Request, Response, NextFunction } from "express";
import Project, { IProject } from "../models/Project";

//Permite reescribir el scoope global desde este modulo
declare global {
    namespace Express {
        //Con Interface permite agregar nuevos atributos sin perder los anteriores
        interface Request { 
            //con Interface se agrega un nuevo atributo project a Request 
            project: IProject //IProject es el tipo de dato de project
        }
    }
}

//Funcion para validar si un project existe o no
export async function validateProjectExists(req: Request, res: Response, next: NextFunction){

    try {
         const { projectId } = req.params
            const project = await Project.findById(projectId)
            //console.log(project);

              if(!project){
                const error = new Error('Proyecto no encontrado.')
                return res.status(404).json({error: error.message});

                /* res.status(400).json({
                    ok: false,
                    msg: 'No existe un proyecto con ese id'
                }) */
            }

            //Reescribir el request de forma global para pasarle el project con el id buscado
            req.project = project  //Luego de haber creado el atributo project al request, se le asigna el project validado

            next(); //Ejecuta la siguiente funcion/CODE
    } catch (error) {
        //console.log(error)
        res.status(500).json({
            error: 'Hubo un error'
        })
    }
}


