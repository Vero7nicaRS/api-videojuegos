export class AppError extends Error {
    constructor(message, status = 500) {
        super(message);
        this.status = status;
    }
}

export class NotFoundError extends AppError {
    constructor(message = "No encontrado") {
        super(message, 404);
    }
}

export class EmptyDataError extends AppError {
    constructor(message = "No hay disponibles") {
        super(message, 404);
    }
}

/* Al intentar eliminar un estudio con videojuegos asociados, devolver 409 Conflict. */
export class DeleteGamesAsociatedToStudio extends AppError{
    constructor (message = "No se puede eliminar un estudio con videojuegos asociados"){
        super(message, 409)
    }
}