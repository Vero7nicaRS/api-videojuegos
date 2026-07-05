// Son los que van a llamar a los métodos HTTP de la API REST

// Esto está más liago a Express, está más liago a la aplicación final.



import * as authService from "../services/auth.service.js"
export async function register (req, res, next){
    try{
        const result = await authService.register(req.body);
        res.status(201).json(result);
    }catch(error){
        next(error);
    }
}

export async function login (req, res, next){
    try{
        const result = await authService.login(req.body);
        res.status(200).json(result);
    }catch(error){
        next(error);
    }
}