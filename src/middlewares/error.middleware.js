
// ¿Qué hará este middleware?
// - Recibirá los errores que se produzcan en la API.
// - Registrará los detalles del error en la terminal.
// - Devolverá una respuesta JSON uniforme.
// - Evitará mostrar detalles internos del servidor al cliente.


const errorHandler = (err, req, res, next) => {
    console.error("Error:", err);

    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.statusCode || 500;

    let message;

    if (err.type === "entity.too.large") {
        message = "El cuerpo de la solicitud supera el tamaño permitido";
    } else if (statusCode >= 500) {
        message = "Error interno del servidor";
    } else {
        message = err.message;
    }

    res.status(statusCode).json({
        message
    });
};

export default errorHandler;
