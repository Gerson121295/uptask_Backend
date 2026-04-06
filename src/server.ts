import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors';
import { corsConfig } from './config/cors';
import { connectDB } from './config/db';
import router from './routes/projectRoutes';
//import projectRoutes from './routes/projectRoutes';

//Para que tome las variables de entorno
dotenv.config();

//Conectarse a la DB
connectDB();

//Instancia de Express - Servidor
const app = express();

//Configuracion de cors se le envia las opciones definidas
app.use(cors(corsConfig));


// Leer datos de formulario. Use es un middleware que se ejecuta antes de llegar a las rutas, 
// y permite leer los datos que se envian desde el cliente y express.json() 
// es un middleware que se encarga de convertir los datos que se envian desde el cliente en 
// formato JSON, para que puedan ser leidos por el servidor y utilizados en las rutas. 
//habilita en express lectura json de datos enviados en el request 
app.use(express.json());

//Routes
app.use('/api/projects', router) //projectRoutes) //projectRoutes

export default app;