import { Router } from "express";
import { ProjectController } from "../controllers/ProjectController";
import { handleInputErrors } from "../middleware/validation";
import { createProyectValidation, proyectMongoIdValidation } from "../middleware/project.validation";
import Task from "../models/Task";
import { TaskController } from "../controllers/TaskController";
import { validateProjectExists } from "../middleware/project";
import { createTaskValidation, statusTaskValidation, taskMongoIdValidation } from "../middleware/task.validation";
import { taskBelongsToProject, taskExists } from "../middleware/task";


const router = Router();

router.post('/', 
    createProyectValidation,  //validacion de campos de proyect usando middleware
    handleInputErrors,  //middleware de validacion de errors de campos
    ProjectController.createProject
)

router.get('/', ProjectController.getAllProjects);


//http://localhost:4000/api/projects/69c6b4583d81efe0133a1e1f
router.get('/:id', 
    proyectMongoIdValidation, //valida si el id tiene la estructura de MongoDB
    handleInputErrors,
    ProjectController.getProjectById
);

router.put('/:id', 
    proyectMongoIdValidation, //valida si el id tiene la estructura de MongoDB
    createProyectValidation,  //validacion de campos de proyect usando middleware
    handleInputErrors,
    ProjectController.updateProjectById
);

router.delete('/:id', 
    proyectMongoIdValidation, //valida si el id tiene la estructura de MongoDB
    handleInputErrors,
    ProjectController.deleteProjectById
);

/** Routes for tasks */
//Valida que cuando en la url que tenga como parametro: 'projectId' siempre ejecute la funcion o middleware de validacion
//Al definirlo acá ya no es necesario llamarlo en cada ruta que tenga projectId como parametro, 
// ya que se ejecutara automaticamente cada vez que se llame una ruta con projectId como parametro
//validateProjectExists Valida que el project exista en la DB y asigna el project al request para usarlo en los controllers
router.param('projectId', validateProjectExists)  
 //si en la url se encuentra el parametro taskId, se ejecuta la funcion taskExists para validar que la tarea exista en la DB y asignarla al request para usarla en los controllers
router.param('taskId', taskExists)
router.param('taskId', taskBelongsToProject)


//Crear una tarea a un proyecto: http://localhost:4000/api/projects/69c6b4583d81efe0133a1e1f/tasks
router.post('/:projectId/tasks',
    proyectMongoIdValidation, //valida si el id tiene la estructura de MongoDB
    createTaskValidation,
    handleInputErrors,
    //validateProjectExists, //Llama al middleware que valida que el project exista
    TaskController.createTask
)

//Obtener las tareas de un proyecto: http://localhost:4000/api/projects/69c6b4583d81efe0133a1e1f/tasks
router.get('/:projectId/tasks',
    proyectMongoIdValidation,
    handleInputErrors,
    //validateProjectExists, //Llama al middleware que valida que el project exista
    TaskController.getProjectTasks
)

//Obtener las tareas por id de un proyecto: http://localhost:4000/api/projects/69c6b4583d81efe0133a1e1f/tasks/69c6b4583d81efe0133a1e1f
router.get('/:projectId/tasks/:taskId',
    proyectMongoIdValidation, //valida si el id del proyecto tiene la estructura de MongoDB
    taskMongoIdValidation,
    handleInputErrors,
    //validateProjectExists, //Llama al middleware que valida que el project exista
    TaskController.getTaskById
)


//Actualizar las tareas por id de un proyecto: http://localhost:4000/api/projects/69c6b4583d81efe0133a1e1f/tasks/69c6b4583d81efe0133a1e1f
router.put('/:projectId/tasks/:taskId',
    proyectMongoIdValidation, //valida si el id del proyecto tiene la estructura de MongoDB
    taskMongoIdValidation,
    createTaskValidation,
    handleInputErrors,
    //validateProjectExists, //Llama al middleware que valida que el project exista
    TaskController.updateTaskById
)

//Eliminar las tareas por id de un proyecto: http://localhost:4000/api/projects/69c6b4583d81efe0133a1e1f/tasks/69c6b4583d81efe0133a1e1f
router.delete('/:projectId/tasks/:taskId',
    proyectMongoIdValidation, //valida si el id del proyecto tiene la estructura de MongoDB
    taskMongoIdValidation,
    handleInputErrors,
    //validateProjectExists, //Llama al middleware que valida que el project exista
    TaskController.deleteTaskById
)

//Cambiar el status de la tarea
router.post('/:projectId/tasks/:taskId/status',
    proyectMongoIdValidation, //valida si el id del proyecto tiene la estructura de MongoDB
    taskMongoIdValidation,
    statusTaskValidation,
    handleInputErrors,
    TaskController.updateTaskStatus
)


export default router;


