const requiredEnvVariables = [
    "MONGO_URI",
    "JWT_SECRET",
    "EMAIL_USER",
    "EMAIL_PASS",
    "EMAIL_FROM",
    "FRONTEND_URL"
];

const validateEnv = () => {
    const missingVariables = requiredEnvVariables.filter(
        (variable) => !process.env[variable]?.trim()
    );

    if (missingVariables.length > 0) {
        console.error(
            `Faltan variables de entorno obligatorias: ${missingVariables.join(", ")}`
        );

        process.exit(1);
    }
};

export default validateEnv;