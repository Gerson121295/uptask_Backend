import type { Request, Response } from "express"
import Task from "../models/Task";

export class TaskController {
    
        //Definir un metodo como static permite que al llamarlo no requiere ser instanciado
        
        static createTask = async (req: Request, res: Response) => {

        
            try {
                //Se instancia Task y se envia la data enviada en el request por el User
                const task = new Task(req.body)
                
                //asigna al campo project del Doc. Task el id del project obtenido del request que fue validado y asignado en validateProjectExists
                task.project = req.project._id 
                req.project.tasks.push(task._id) //asigna al

                //No seguro ejecutar varios await porque alguno puede fallar y dejaria modificada la DB si falla 1
                //await task.save() //-Crear una Tarea al proyect en la DB
                //await req.project.save() //Guarda la tarea creada al project

                //Promise se ejecuta si todos los await se cumplen si no, no se ejecuta ninguno, permitiendo no modificar la DB
                Promise.allSettled([task.save(), req.project.save()])
                
                res.send('Tarea creada correctamente'); //Muesta la respuesta
                
            } catch (error) {
                //console.log(error);
                res.status(500).json({error: 'Hubo un error'})
            }

        }


        //Obtiene las tareas de un proyecto
        static getProjectTasks = async (req: Request, res: Response) => {
            try {
                //Busca el project asignando al campo project del Doc. Task el id del project obtenido del request que fue validado y asignado en validateProjectExists
                //const tasks = await Task.find({project: req.project._id})

                //populate() permite traer los datos del project asociado a cada tarea, en este caso se deja vacio para traer todos los datos del project, pero se puede especificar que campos traer por ejemplo: populate('project', 'name description')
                const tasks = await Task.find({project: req.project._id})
                    .populate('project'); //Trae los datos del project asociado a cada tarea. Campo 'project' Definido en Task.ts  
                res.json(tasks)
            } catch (error) {
                //console.log(error);
                res.status(500).json({error: 'Hubo un error'})
            }
        }

        //F1- Obtener una tarea por Id - Usa la funcion taskExists de task.ts para validar que una tarea existe, Haciendo mas optimizado el metodo
        static getTaskById = async (req: Request, res: Response) => {

            try {
                //Validaciones movida a taskExists y taskBelongsToProject de task.ts 
                // para optimizar el metodo, Llamadas desde projectRoutes.ts: router.param('taskId', taskExists) -> router.param('taskId', taskBelongsToProject)

                //Si la tarea existe la obtiene del request y la muestra en la respuesta
                res.json(req.task)

            } catch (error) {
                res.status(500).json({error: 'Hubo un error'})
            }
        }

        //F2- Obtener una tarea por Id - No usa la funcion taskExists de task.ts para validar que una tarea existe, dentro del metodo realiza la validacion
         static getTaskById2 = async (req: Request, res: Response) => {

            try {
                const { taskId } = req.params //Obtiene el id de la tarea del request validado en projectRoutes.ts
                //Busca la tarea por su id y que el campo project del Doc. Task sea igual al id del project obtenido del request que fue validado y asignado en validateProjectExists
                const task = await Task.findById(taskId)

                //Valida si la tarea no existe
                if(!task) {
                    //return res.status(404).json({error: 'Tarea no encontrada'})
                    const error = new Error('Tarea no encontrada')
                    return res.status(404).json({error: error.message})
                }

                //valida si la tarea definida y encontrada no esta asignada al proyecto
                if(task.project.toString() !== req.project._id.toString()) {
                    //return res.status(404).json({error: 'Tarea no encontrada en este proyecto'})
                    const error = new Error('Acción no valida: Tarea no encontrada en este proyecto')
                    return res.status(404).json({error: error.message})
                }

                //Si la tarea existe la muestra en la respuesta
                res.json(task)

            } catch (error) {
                res.status(500).json({error: 'Hubo un error'})
            }
        }

        
        static updateTaskById = async (req: Request, res: Response) => {

            try {
                //Validaciones movida a taskExists y taskBelongsToProject de task.ts 
                // para optimizar el metodo, Llamadas desde projectRoutes.ts: router.param('taskId', taskExists) -> router.param('taskId', taskBelongsToProject)
/*                
                const { taskId } = req.params //Obtiene el id de la tarea del request validado en projectRoutes.ts
                
                //Busca la tarea por su id y que el campo project del Doc. Task sea igual al id del project obtenido del request que fue validado y asignado en validateProjectExists
                //const task = await Task.findByIdAndUpdate(taskId, req.body) //, {new: true}   -permite que se retorne la tarea actualizada en la respuesta, si no se pone, retorna la tarea antes de ser actualizada
                const task = await Task.findById(taskId)

                //Valida si la tarea no existe
                if(!task) {
                    //return res.status(404).json({error: 'Tarea no encontrada'})
                    const error = new Error('Tarea no encontrada')
                    return res.status(404).json({error: error.message})
                }
*/
                //valida si la tarea definida y encontrada no esta asignada al proyecto
 /*               if(req.task.project.toString() !== req.project._id.toString()) {
                    //return res.status(404).json({error: 'Tarea no encontrada en este proyecto'})
                    const error = new Error('Acción no valida: Tarea no encontrada en este proyecto')
                    return res.status(404).json({error: error.message})
                }
*/
                //Forma de actualizar usando findById
                req.task.name = req.body.name
                req.task.description = req.body.description
                await req.task.save() //Guarda la tarea actualizada en la DB

                //Si la tarea existe la muestra en la respuesta
                res.send('Tarea actualizada correctamente')

            } catch (error) {
                res.status(500).json({error: 'Hubo un error'})
            }
        }


            static deleteTaskById = async (req: Request, res: Response) => {

            try {
                //valida si la tarea definida y encontrada no esta asignada al proyecto
                /*if(task.project.toString() !== req.project._id.toString()) {
                    //return res.status(404).json({error: 'Tarea no encontrada en este proyecto'})
                    const error = new Error('Acción no valida: Tarea no encontrada en este proyecto')
                    return res.status(404).json({error: error.message})
                } */

                //Elimina la tarea del array de tareas del project por su id
                //Filter recorre el array de tasks del project y devuelve un nuevo array sin la tarea eliminada, comparando el id de cada tarea con el id de la tarea eliminada
                req.project.tasks = req.project.tasks.filter(task => task.toString() !== req.task._id.toString()) 
                
                //Elimina la tarea del project por su id - No seguro ejecutar varios await porque alguno puede fallar y dejaria modificada la DB si falla 1
                //await req.task.deleteOne();
                //await req.project.save() //Guarda el project sin la tarea eliminada

                //Promise se ejecuta si todos los await se cumplen si no, no se ejecuta ninguno, permitiendo no modificar la DB si falla 1
                await Promise.allSettled([req.task.deleteOne(), req.project.save()])

                //Si la tarea existe la muestra en la respuesta
                res.send('Tarea eliminada correctamente')

            } catch (error) {
                res.status(500).json({error: 'Hubo un error'})
            }
        }

        
        static updateTaskStatus = async (req: Request, res: Response) => {
        
            try {
                /*const { taskId } = req.params //Obtiene el id de la tarea del request validado en projectRoutes.ts
                //Busca la tarea por su id y que el campo project del Doc. Task sea igual al id del project obtenido del request que fue validado y asignado en validateProjectExists
                const task = await Task.findById(taskId)

                //Valida si la tarea no existe
                if(!task) {
                    //return res.status(404).json({error: 'Tarea no encontrada'})
                    const error = new Error('Tarea no encontrada')
                    return res.status(404).json({error: error.message})
                }*/

                const { status } = req.body //Obtiene el nuevo status de la tarea del request validado en task.validation.ts

                //Actualiza el status de la tarea con el nuevo status obtenido del request
                req.task.status = status
                await req.task.save() //Guarda la tarea actualizada en la DB
                res.send('Status de la tarea actualizado correctamente')

            } catch (error) {
                res.status(500).json({error: 'Hubo un error'})
            }
        }
}

