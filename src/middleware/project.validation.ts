import { body, param} from "express-validator";

export const createProyectValidation = [
    body('projectName')
    .notEmpty().withMessage('El Nombre del Proyecto es obligatorio'),

     body('clientName')
    .notEmpty().withMessage('El Nombre del Cliente es obligatorio'),
    
     body('description')
    .notEmpty().withMessage('La descripcion del Proyecto es obligatoria'),
    
]

export const proyectMongoIdValidation = [
    //param('id').isMongoId().withMessage('ID no válido')
     param(['id', 'projectId']).optional().isMongoId().withMessage('ID no válido') //Valida que el id tenga la estructura de MongoDB - Recibe un array con los nombres de los parametros a validar y el mensaje a mostrar si el id no es valido
]

//Valida que el id del proyecto tenga la estructura de MongoDB - Recibe el id y el mensaje a mostrar si el id no es valido
//Llamada en projectRoutes: validateMongoId('id', 'Project ID no válido'),
export const validateMongoId = (field: string, message: string) => [
  param(field).isMongoId().withMessage(message)
];
