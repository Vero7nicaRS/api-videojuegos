// Traemos zod para validar.

import {z} from 'zod'

/*

•
Registro: POST /api/auth/register recibe { username, email, password }. Zod valida:
    o username alfanumérico 3-50 chars,
    o email válido
    o password ≥8 chars con mayúscula y número.
    o bcrypt para hashear.
    o Devuelve 201 sin password_hash.
*/

// Te pide: usuario, contraseña, verificar usuario...
export const registerSchema = z.object({
    email: z.string().email("El email no es válido"),
    password: z.string()
                .min(8, "La contraseña debe tener al menos 8 caracteres")
                .regex(/[A-Z]/, "El password debe contener al menos una letra mayúscula")
                .regex(/[0-9]/, "El password debe contener al menos un número"),
    username: z.string()
                .min(3, "El username debe tener al menos 3 caracteres").max(50, 'El username debe tener entre 3 y 50 caracteres')
                .regex(/^[a-zA-Z0-9]+$/, "El username debe ser alfanumérico (numeros y letras")
})



/*
•
Login: POST /api/auth/login recibe { email, password }.
    o Verifica credenciales, devuelve { token: "eyJ..." } con JWT que expira en 24h.
    o Payload: { userId, username, email }.
*/

// login: usuario y contraseña
export const loginSchema = z.object({
    email: z.string().email("El email no es válido"),
    password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres")
})