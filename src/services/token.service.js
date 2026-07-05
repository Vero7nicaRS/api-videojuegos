import jwt from 'jsonwebtoken';
import dotenv from "dotenv";
dotenv.config();

const {JWT_SECRET , JWT_EXPIRATION} = process.env ;

if(!JWT_SECRET){
    throw new Error ("JWT_SECRET is not defined");
}

export function signAccessToken(payload){
    return jwt.sign(payload, JWT_SECRET, {expiresIn: JWT_EXPIRATION || '24h'});
}


export function verifyAccesToken(token){
    try{
        return jwt.verify(token, JWT_SECRET);
    }catch(err){
        throw new Error("Invalid token");
    }
}