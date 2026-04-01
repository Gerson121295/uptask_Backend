
import mongoose from "mongoose";
import colors from "colors";
import { exit } from 'node:process';
import dns from 'node:dns';

//En la parte  mongodb+srv://  se requiere una consulta DNS SRV que resuelve la dirección real del servidor MongoDB.
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

export const connectDB = async () => {
    try {
         console.log('Intentando conectar a:', process.env.DATABASE_URL ? 'URL encontrada' : 'URL NO encontrada')

        //aplicar desestructuracion a connection = { connection } para despues solo escribirlo 1 vez
        const connection = await mongoose.connect(process.env.DATABASE_URL, {
            serverSelectionTimeoutMS: 5000,
        });

        const url = `${connection.connection.host}:${connection.connection.port}`

        console.log(colors.cyan.bold(`MongoDB Conectado en: ${url}`));

    } catch (error) {
        console.log(colors.red.bold('Error al conectar a MongoDB'))
        console.log(error.message)
        //process.exit(1) //1 -el programa fallo pero se termino
        exit(1);
    }
}


