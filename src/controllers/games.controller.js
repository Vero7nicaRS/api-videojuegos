import * as gamesRepository from "../repositories/games.repository.js";


// Son los que van a llamar a los métodos HTTP de la API REST

/* getGames: se obtienen todos los games que hay existentes.

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Éxito.
*/
export async function getGames (req, res, next){
    try{
        const result = await gamesRepository.getAllGames();
        res.status(200).json(result); // Se devuelven las respuestas en formato json.
    }catch(error){
        next(error);
    }
}



/* getGameById: se obtiene un game concreto mediante su ID.

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Éxito.
*/
export async function getGameById (req, res, next){

    try{
        const { id } = req.params; // Obtiene los parámetros de la URL.  

        const result = await gamesRepository.getGameById(id); // Le pasa el campo "id" al service para que haga bien la sentencia para la base de datos.
        res.status(200).json(result); // Se devuelven las respuestas en formato json.
    }catch(error){
        next(error);
    }
}

/* postGame: se añade un game concreto mediante su ID.

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 201: Creado con Éxito.
*/
export async function postGame(req, res, next) {
       
    try{
        const {name, release_date, studio_id} = req.body;  // Recibe en el cuerpo de la petición (body) el parámetro "name" y "studio_id".
        const result = await gamesRepository.postGame(name, release_date, studio_id);
        res.status(201).send({ message: "Game creado" }); 
        console.log(req.body);
    }catch(error){
        next(error);
    }
}


/* putStudio: se modifica un game concreto mediante su ID. Cambiando su contenido, en este caso,
    el nombre del videojuego y el identificador de su estudio.

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Modificado con Éxito.
*/
export async function putGame(req, res, next) {
       
    try{
        const { id } = req.params; // Obtiene los parámetros de la URL. En este caso, el parámetro "id".  
        const {name, release_date, studio_id} = req.body;  // Recibe en el cuerpo de la petición (body) el parámetro "name".
        console.log("Name: "+ name + ", Id " + id);

        const result = await gamesRepository.putGame(id,name, release_date, studio_id);
        res.status(200).send({ message: "Game modificado" }); 
        console.log(req.body);
    }catch(error){
        next(error);
    }
}

/* deleteGame: se elimina un game concreto mediante su ID. 

    Se usa "async" porque se usa un "await". Esto se debe a que se espera a que se espera que la función
    devuelva algo, y esta misma función también espera información que procede de la base de datos MySQL.

    Código 200: Eliminado con Éxito.
*/
export async function deleteGame(req, res, next) {
       
    try{
        const { id } = req.params; // Obtiene los parámetros de la URL. En este caso, el parámetro "id".  
        console.log("Id " + id);
        const result = await gamesRepository.deleteGame(id);
        res.status(200).send({ message: "Game eliminado" }); 
        console.log(req.body);
    }catch(error){
        next(error);
    }
}
