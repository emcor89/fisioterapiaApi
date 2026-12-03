import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/database.js";
import validateEnv from "./config/env.js";

const PORT = process.env.PORT || 3000;

// Validar variables de entorno
validateEnv();

// Conectar a MongoDB
await connectDB();

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});