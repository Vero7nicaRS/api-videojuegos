import  {hashPassword, verifyPassword} from "./password.js";
import {AppError} from "../errors/AppError.js";
import {signAccessToken} from "./token.service.js";
import * as userRepository from "../repositories/user.repository.js";
 //Todo lo que tenga que ver con la escritura-lectura, sin importarnos la base de datos, un array, un fichero...

// Recibe los datos que se obtienen del formulario. Me llegan el texto
export async function register({email, password, username}){
    
    // Verificar si el usuario ya existe
    const existing = await userRepository.findByEmail(email);
    
    
    // Si "existing" es "undefined" significa que el email no existe. En caso contrario, se lanza un mensaje de error.
    if(existing){
        throw new AppError("El email ya está registrado", 409);
        //El middleware se encargará de coger esta excepción.
    }

    // Hashear la contraseña
    const passwordHash = await hashPassword(password);
    const user = await userRepository.createUser({email, passwordHash, username});

    /* 
    (En esta tarea NO hace falta implementar "accessToken", si fuera necesario se haría de la siguiente manera:   
        Se hace un access token. Se le pasa el payload, y ese método creará el chorro de números.
        Lo suyo no es usar el id de la base de datos
        const accessToken = await signAccessToken({sub: user.id});
     )
    */

    // Devuelve 201 sin password_hash.
    return {
        id: user.id, 
        email: user.email,
        username: user.username
    }
};

// El password es en claro, y nosotros la tenemos hasheada, por lo que hay que verificarla.
export async function login({email, password}) {
    const user = await userRepository.findByEmail(email);

    // En la base de datos la contraseña se guarda como "password_h".
    if(!user || !(await verifyPassword(password, user.password_h))){
        throw new AppError("Credenciales invalidas", 401);
    }
    
    const token = await signAccessToken( // Payload { userId, username, email }
        { userId: user.id,
          email: user.email,
          username: user.username
        }
    );

    // Payload: { userId, username, email }. Devuelve { token: "eyJ..." } con JWT que expira en 24h.
    return { token };
}