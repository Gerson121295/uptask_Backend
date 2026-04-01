import { request, type Request, type Response } from "express"
import Project from "../models/Project"

export class ProjectController {

    //Definir un metodo como static permite que al llamarlo no requiere ser instanciado
    
    static createProject = async (req: Request, res: Response) => {

        //Se instancia Project y se envia la data enviada en el request por el User
        const project = new Project(req.body);  //F1-Crear un proyect en la DB

        try {
            await project.save()  //F1-Crear un proyect en la DB
            //await Project.create(req.body)  //F2 -Crear un proyect en la DB
            res.send('Proyecto creado correctamente.')
        } catch (error) {
            console.log(error)
        }

    }

     static getAllProjects = async (req: Request, res: Response) => {
        try {
            const projects = await Project.find({})
        
            //se responde al cliente con un json que contiene los proyectos encontrados en la DB
            res.status(201).json(projects);  //res.json(projects);
            /* res.status(201).json({
                ok: true,
                data: projects
            }); */

        } catch (error) {
            console.log(error);
            res.status(500).json({
                ok: false,
                msg: 'Error al obtener los proyectos'
            })
        }
    }


    static getProjectById = async (req: Request, res: Response) => {

        //console.log(req.params);
        //mediante params obtiene el id ingresado en la URL
        const { id } = req.params //desestructuracion del id que el cliente envio en la peticion

        try {
            //populate('tasks') permite traer la data de tareas asociadas al proyecto, 
            //ya que en Project.ts se definio el campo 'tasks' con el id de las tareas asociadas al proyecto. 
            const project = await Project.findById(id).populate('tasks'); 

            if(!project){
                const error = new Error('Proyecto no encontrado.')
                return res.status(404).json({error: error.message});

                /* res.status(400).json({
                    ok: false,
                    msg: 'No existe un proyecto con ese id'
                }) */
            }
        
            //se responde al cliente con un json que contiene los proyectos encontrados en la DB
            res.status(201).json(project);  //res.json(projects);
            /* res.status(201).json({
                ok: true,
                data: project
            }); */

        } catch (error) {
            console.log(error);
            res.status(500).json({
                ok: false,
                msg: 'Error al obtener los proyectos'
            })
        }
    }

    
    static updateProjectById = async (req: Request, res: Response) => {

        //console.log(req.params);
        //mediante params obtiene el id ingresado en la URL
        const { id } = req.params //desestructuracion del id que el cliente envio en la peticion

        try {
            //F1- Actualizar un proyecto por id
            //const project = await Project.findByIdAndUpdate(id, req.body); //recibe id y la data a actualizar
            //F2- Actualizar un proyecto por id
            const project = await Project.findById(id); //Busca el proyecto por su id
            
           if(!project){
                const error = new Error('Proyecto no encontrado.')
                return res.status(404).json({error: error.message});

                /* res.status(400).json({
                    ok: false,
                    msg: 'No existe un proyecto con ese id'
                }) */
            }

            //F1-Actualiza el proyecto con la data enviada en el request
            project.clientName = req.body.clientName   //|| project.clientName; //Si no se envia un nuevo clientName en el request, se mantiene el clientName actual del proyecto
            project.projectName = req.body.projectName  //|| project.projectName; //Si no se envia un nuevo projectName en el request, se mantiene el projectName actual del proyecto
            project.description = req.body.description 

            await project.save() //Para F1 y F2 se debe guardar el proyecto actualizado en la DB
            res.send('Proyecto Actualizado');

            //se responde al cliente con un json que contiene los proyectos encontrados en la DB
            //res.status(201).json(project);  //res.json(projects);
            /* res.status(201).json({
                ok: true,
                data: project
            }); */

        } catch (error) {
            console.log(error);
            res.status(500).json({
                ok: false,
                msg: 'Error al obtener los proyectos'
            })
        }
    }


    static deleteProjectById = async (req: Request, res: Response) => {

        //console.log(req.params);
        //mediante params obtiene el id ingresado en la URL
        const { id } = req.params //desestructuracion del id que el cliente envio en la peticion

        try {
           //const project = await Project.findByIdAndDelete(id); //F1 de eliminar un proyecto
           
           const project = await Project.findById(id); //F2 de eliminar un proyecto
           await project.deleteOne();
            
           if(!project){
                const error = new Error('Proyecto no encontrado.')
                return res.status(404).json({error: error.message});

                /* res.status(400).json({
                    ok: false,
                    msg: 'No existe un proyecto con ese id'
                }) */
            }

            res.send('Proyecto Eliminado');

        } catch (error) {
            console.log(error);
            res.status(500).json({
                ok: false,
                msg: 'Error al obtener los proyectos'
            })
        }
    }


}

