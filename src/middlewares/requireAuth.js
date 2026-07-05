import { verifyAccesToken } from "../services/token.service.js";
import { AppError } from "../errors/AppError.js";

export function requireAuth(req, res, next){
    const header = req.headers.authorization;

    if(!header || !header.startsWith('Bearer')){
        return next(new AppError('Token no proporcionado', 401));
    }

    //   0        1
    // [Bearer, token]
    const token = header.split(' ')[1];

    try{
        // Payload: es la información que hay metida dentro del Token para hacer el login del usuario.
        const payload = verifyAccesToken(token);
        req.user = {id: payload.userId, username: payload.username , email:payload.email};
        next();
    }catch(error){
        if(error.name === 'TokenExpiredError'){
            return next(new AppError('Token expirado', 401));
        }
        return next (new AppError('Token inválido', 401));
    }
}