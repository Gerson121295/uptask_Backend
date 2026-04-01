import express from 'express';
import dotenv from 'dotenv'
import { connectDB } from './config/db';
import router from './routes/projectRoutes';
//import projectRoutes from './routes/projectRoutes';

//Para que tome las variables de entorno
dotenv.config();

//Conectarse a la DB
connectDB();

//Instancia de Express - Servidor
const app = express();

//habilita en express lectura json de datos enviados en el request 
app.use(express.json());

//Routes
app.use('/api/projects', router) //projectRoutes) //projectRoutes

export default app;