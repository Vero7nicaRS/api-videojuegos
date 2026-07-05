import { NotFoundError, EmptyDataError } from "../errors/AppError.js";
import client from  "../db/bd_mysql.js"; // Se obtiene la base de datos
import { getStudioById, studioByGames } from "./studios.repository.js";

/* SERVICE:
- Consulta a la base de datos MySQL.
- Aplica la lógica e negocio.
- Devuelve los datos.
 */
/* Cuando hacemos una petición a mysql2, obtenemos como información:
[rows, fields]. "Rows" son las filas que tienen nuestros datos mientras que
fields son los metadatos. Por tanto, hay que quedarse con el primer elemento que es
"rows".
Ej:
[
    [   <--------------------------------------- ROWS
        {
            "id": 1,
            "name": "J_1",
            "release_date": "2012-04-22T22:00:00.000Z",
            "studio_id": 1
        },
    [   <--------------------------------------- FIELDS
        {
            "_buf": {
                "type": "Buffer",
                "data": [
                    1,
*/

// getAllGames:  Se obtienen todos los games
export async function getAllGames(){
    let sintaxSQL = `SELECT
                        g.id,
                        g.name AS game_name,
                        g.release_date,
                        g.studio_id,
                        s.name AS studio_name
                    FROM games g
                    JOIN studios s
                        ON g.studio_id = s.id`; // Se consulta a la base de datos
    let [rows] = await client.execute( sintaxSQL );
    return rows; // Se devuelven todos los videojuegos que hay registrados.
}


/* getGameById: Se obtiene un game concreto mediante su ID 
   Observación: GET /api/games y GET /api/games/:id deben devolver el nombre del estudio 
                junto con los datos del videojuego (JOIN).
*/
export async function getGameById(id){

    // Para obtener los datos del videojuego y el nombre del estudio
    let sintaxSQL = `SELECT
                        g.id,
                        g.name AS game_name,
                        g.release_date,
                        g.studio_id,
                        s.name AS studio_name
                    FROM games g
                    JOIN studios s
                        ON g.studio_id = s.id
                    WHERE g.id = ?`; // Se consulta a la base de datos
    let [rows] = await client.execute( sintaxSQL, [id] );

    if (rows.length === 0) {
        throw new NotFoundError();
    }

    return rows;
}


// postGame: Se agrega un game nuevo.
export async function postGame(name, release_date, studio_id){
    
    
    if (!name || !release_date || !studio_id ) { // Si no está el "nombre" o "studio_id" en el cuerpo de la petición, se envía un mensaje de error.
        const error = new Error("Faltan campos obligatorios");
        error.status = 400;
        throw error;
    }

    /* Comprueba que existe el identificador del Studio.
       En caso de que no existiera, lanzaría el error 404. */
    await getStudioById(studio_id);
    
    /* Se crea el nuevo Studio.
       INSERT INTO [table] (campos) VALUES (valores); */
    let sintaxSQL = "INSERT INTO games (name, release_date, studio_id) VALUES (?, ?, ?)";
    let [resultInsert] = await client.execute( sintaxSQL, [name, release_date, studio_id] );

    return resultInsert;
}


// putGame: Se modifica un videojuego existente.
export async function putGame(id,name, release_date, studio_id){
    
    if (!name || !release_date || !studio_id) { // Si no está el "nombre" o "release_date" o "studio_id" en el cuerpo de la petición, se envía un mensaje de error.
        const error = new Error("Faltan campos obligatorios");
        error.status = 400;
        throw error;
    }
    /* Comprueba que existe el identificador del Game.
       En caso de que no existiera, lanzaría el error 404. */
    await getGameById(id);

    /* Comprueba que existe el identificador del Studio.
       En caso de que no existiera, lanzaría el error 404. */
    await getStudioById(id);

    /* Se crea el nuevo Game.
       UPDATE [table] SET (campos = ?) WHERE (valores = ?); */
    let sintaxSQL = "UPDATE games SET name = ?, release_date = ?, studio_id = ? WHERE id = ?";
    let [resultUpdate] = await client.execute( sintaxSQL, [name, release_date, studio_id, id] );

    let updatedStudio = await getGameById(id);
    return updatedStudio;
}


// deleteGame: Se elimina un videojuego existente.
export async function deleteGame(id){

    /* Comprueba que existe el identificador del Game.
       En caso de que no existiera, lanzaría el error 404. */
    await getGameById(id);
  
    /* Se elimina el Game existente.
       DELETE FROM [table] WHERE (valores = ?); */
    let sintaxSQL = "DELETE FROM games WHERE id = ?";
    let [resultDelete] = await client.execute( sintaxSQL, [id] );

//    let deleteStudio = await getGameById(id);
    return resultDelete;
}