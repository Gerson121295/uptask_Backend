

import { body, param} from "express-validator";

export const createTaskValidation = [
    body('name')
    .notEmpty().withMessage('El Nombre de la tarea es obligatorio'),

     body('description')
    .notEmpty().withMessage('La descripcion de la tarea es obligatoria'),
    
]

export const statusTaskValidation = [
    body('status')
    .notEmpty().withMessage('El status de la tarea es obligatorio')
    .isIn(['pending', 'onHold', 'inProgress', 'underReview', 'completed'])
    .withMessage('Status no válido')
]

export const taskMongoIdValidation = [
    param('taskId').isMongoId().withMessage('ID no válido')
]


