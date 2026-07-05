import { NotFoundError, EmptyDataError , DeleteGamesAsociatedToStudio } from "../errors/AppError.js";
import client from  "../db/bd_mysql.js"; // Se obtiene la base de datos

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
            "name": "EMP_A"
        },
        {
            "id": 2,
            "name": "EMP_B"
        }
    ],
    [   <--------------------------------------- FIELDS
        {
            "_buf": {
                "type": "Buffer",
                "data": [
                    1,
*/

// getAllStudios:  Se obtienen todos los studios
export async function getAllStudios(){
    let sintaxSQL = "SELECT * FROM studios"; // Se consulta a la base de dato
    let [rows] = await client.execute( sintaxSQL );
    return rows; // Se devuelven todos los estudios que hay registrados.
}


// getStudioById: Se obtiene un studio concreto mediante su ID.
export async function getStudioById(id){

    let sintaxSQL = "SELECT * FROM studios WHERE id = ?";
    let [rows] = await client.execute( sintaxSQL, [id] );

    if (rows.length === 0) {
        throw new NotFoundError();
    }

    return rows;

}


// postStudio: Se agrega un studio nuevo.
export async function postStudio(name){
    
    if (!name) { // Si no está el "nombre" en el cuerpo de la petición, se envía un mensaje de error.
        const error = new Error("Faltan campos obligatorios");
        error.status = 400;
        throw error;
    }
    
    /* Se crea el nuevo Studio.
       INSERT INTO [table] (campos) VALUES (valores); */
    let sintaxSQL = "INSERT INTO studios (name) VALUES (?)";
    let [resultInsert] = await client.execute( sintaxSQL, [name] );

    return resultInsert;
}


// putStudio: Se modifica un estudio existente.
export async function putStudio(id,name){
    
    if (!name) { // Si no está el "nombre" en el cuerpo de la petición, se envía un mensaje de error.
        const error = new Error("Faltan campos obligatorios");
        error.status = 400;
        throw error;
    }
    /* Comprueba que existe el identificador del Studio.
       En caso de que no existiera, lanzaría el error 404. */
    await getStudioById(id);

    /* Se crea el nuevo Studio.
       UPDATE [table] SET (campos = ?) WHERE (valores = ?); */
    let sintaxSQL = "UPDATE studios SET name = ? WHERE id = ?";
    let [resultUpdate] = await client.execute( sintaxSQL, [name, id] );

    let updatedStudio = await getStudioById(id);
    return updatedStudio;
}


// deleteStudio: Se elimina un estudio existente.
export async function deleteStudio(id){

    /* Comprueba que existe el identificador del Studio.
       En caso de que no existiera, lanzaría el error 404. */
    await getStudioById(id);

    /* Comprueba que no haya videojuegos asociados al Studio.
       En caso de que haya, se lanzaría el error 409 indicando al usuario
       que no se puede eliminar un Studio que tenga asociados videojuegos.  */
    let [res] = await studioByGames(id);
    console.log(res);
    if (res.length !== 0) {
        throw new DeleteGamesAsociatedToStudio();
    }

    /* Se elimina el Studio existente.
       DELETE FROM [table] WHERE (valores = ?); */
    let sintaxSQL = "DELETE FROM studios WHERE id = ?";
    let [resultDelete] = await client.execute( sintaxSQL, [id] );

//    let deleteStudio = await getStudioById(id);
    return resultDelete;
}

/* studioByGames: Se obtienen todos los videojuegos de un estudio existente.
    GET /api/studios/:id/games debe devolver los datos del estudio y la lista de sus videojuegos.

*/
export async function studioByGames(id){

    /* Comprueba que existe el identificador del Studio.
       En caso de que no existiera, lanzaría el error 404. */
    await getStudioById(id);

    /* Se obtienen todos los videojuegos de un determinado Studio.
       SELECT * FROM [table] WHERE (valores = ?); */
    let sintaxSQL = `SELECT g.id, 
                            g.name AS game_name, 
                            g.release_date, 
                            g.studio_id, 
                            s.name AS studio_name
                     FROM studios AS s JOIN games AS g ON (s.id = g.studio_id) 
                     WHERE s.id = ?
                    `;

    let [rows] = await client.execute( sintaxSQL, [id] );

//    let deleteStudio = await getStudioById(id);
    return rows;
}