import { CorsOptions } from "cors";


// Permitir Conexiones habilitando CORS
export const corsConfig : CorsOptions = {
    origin: function(origin, callback){

        //Lista blanca de URL's permitidas para hacer peticiones a la API
        const whiteList = [process.env.FRONTEND_URL]; 

        //console.log(origin);  //verifica el origin de url que hace la peticion

        //Si la peticion se esta realizando desde una URL que esta en la lista blanca, se permite la conexion, de lo contrario se deniega
        if(whiteList.includes(origin)){
            //console.log('Permitir...')
            //callback recibe 2 parametros, el 1ro. por si hay error y el 2do. True Si se quiere permitir la conexion
            callback(null, true ) 
        }else{
            //console.log('Denegar...')
            callback(new Error('Error de CORS'));
        }
    }
}

