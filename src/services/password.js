//Esto es IMPRESCINDIBLE, independientemente de si usamos tokens o sesiones (bcrypt para hashear).
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;
// Se pasa la contraseña en plano/claro.
export async function hashPassword(plainPassword) { 
    return await bcrypt.hash(plainPassword, SALT_ROUNDS);
}

export async function verifyPassword (plainPassword, hash) {
    return await bcrypt.compare(plainPassword, hash);
}