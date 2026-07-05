import * as studiosRepository from "../repositories/studios.repository.js";


// Son los que van a llamar a los métodos HTTP de la API REST

/* getStudios: se obtienen todos los studios que hay existentes.

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Éxito.
    Código 201: Creado con Éxito.
*/
export async function getStudios (req, res, next){
    try{
        const result = await studiosRepository.getAllStudios();
        res.status(200).json(result); // Se devuelven las respuestas en formato json.
    }catch(error){
        next(error);
    }
}



/* getStudioById: se obtiene un studio concreto mediante su ID.

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Éxito.
*/
export async function getStudioById (req, res, next){

    try{
        const { id } = req.params; // Obtiene los parámetros de la URL.  

        const result = await studiosRepository.getStudioById(id); // Le pasa el campo "id" al service para que haga bien la sentencia para la base de datos.
        res.status(200).json(result); // Se devuelven las respuestas en formato json.
    }catch(error){
        next(error);
    }
}

/* postStudio: se añade un studio concreto mediante su ID.

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 201: Creado con Éxito.
*/
export async function postStudio(req, res, next) {
       
    try{
        const {name} = req.body;  // Recibe en el cuerpo de la petición (body) el parámetro "name".
        console.log("XXXXXXXXXXXXXXXXXXXXX" + name);
        const result = await studiosRepository.postStudio(name);
        res.status(201).send({ message: "Studio creado" }); 
        console.log(req.body);
    }catch(error){
        next(error);
    }
}



/* putStudio: se modifica un studio concreto mediante su ID. Cambiando su contenido, en este caso,
    el nombre del studio.

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Modificado con Éxito.
*/
export async function putStudio(req, res, next) {
       
    try{
        const { id } = req.params; // Obtiene los parámetros de la URL. En este caso, el parámetro "id".  
        const {name} = req.body;  // Recibe en el cuerpo de la petición (body) el parámetro "name".
        console.log("Name: "+ name + ", Id " + id);

        const result = await studiosRepository.putStudio(id,name);
        res.status(200).send({ message: "Studio modificado" }); 
        console.log(req.body);
    }catch(error){
        next(error);
    }
}

/* deleteStudio: se elimina un studio concreto mediante su ID. 

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Eliminado con Éxito.
*/
export async function deleteStudio(req, res, next) {
       
    try{
        const { id } = req.params; // Obtiene los parámetros de la URL. En este caso, el parámetro "id".  
        console.log("Id " + id);
        const result = await studiosRepository.deleteStudio(id);
        res.status(200).send({ message: "Studio eliminado" }); 
        console.log(req.body);
    }catch(error){
        next(error);
    }
}


/* getStudioGames: se obtienen todos los videojuegos de un studio concreto mediante su ID. 

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Obtenido con Éxito.
*/
export async function studioByGames(req, res, next) {
       
    try{
        const { id } = req.params; // Obtiene los parámetros de la URL. En este caso, el parámetro "id".  
        console.log("Id " + id);
        const result = await studiosRepository.studioByGames(id);
        //res.status(200).send({ message: "Studio obtenido" }); 
        res.status(200).json(result); // Se devuelven las respuestas en formato json.
        console.log(req.body);
    }catch(error){
        next(error);
    }
}