import client from  "../db/bd_mysql.js"; // Se obtiene la base de datos


/* createUser: crear un nuevo usuario en la base de datos de MySQL */
export async function createUser ({username, email, passwordHash}) {

  let syntaxSQL = "INSERT INTO users (username, email, password_h) VALUES (?, ?, ?)";
  let [result] = await client.execute( syntaxSQL, [username, email, passwordHash] ); 
  
  console.log("Resultado:", result);

  return {
    id: result.insertId,
    username,
    email
  };
};

/* findByEmail: encontrar a un usuario en la base de datos de MySQL */
export async function findByEmail (email) {

  console.log("Email:", email);

  let syntaxSQL = "SELECT * FROM users WHERE email = ?";
  let [rows] = await client.execute( syntaxSQL, [email] );

  console.log("FindByEmail: ", rows[0]);
  // Si devuelve "undefined" significa que no hay usuarios con ese email.
  return rows[0]; // Se devuelve el usuario que coincida con ese email. 
};