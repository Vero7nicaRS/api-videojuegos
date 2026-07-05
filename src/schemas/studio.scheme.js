import { z } from 'zod';

/* SCHEME:
 - Se encarga de comprobar que los datos introducidos en la URL son correctos.
 - Se encarga de comprobar que los datos introducidos para crear un studio son los correctos.
 */

// Creación Studio
export const StudioSchema = z.object({
    nombre: z
        .string()
        .min(3, "El nombre debe tener al menos 3 caracteres")
        .max(100, 'El nombre debe tener entre 3 y 100 caracteres'),
    precio: z.number().min(0, 'El precio debe ser un número positivo'),
    categoria: z.number().min(1, 'La categoría debe ser un número entero positivo')
});

// Parámetros Studio
export const IdParamsSchema = z.object({
    id: z.coerce // El parámetro ":id" recibido en la URL debe ser:
        .number("El id debe ser un numero")
        .int("El Id no puede ser un numero decimal")
        .positive("El Id deber positivo")
        .optional()
});

// Filtrado Studio
export const FiltroSchema = z.object({
    categoria: z.coerce.number().positive().optional(),
    precioMax: z.coerce.number().positive().optional(),
})

export default StudioSchema;