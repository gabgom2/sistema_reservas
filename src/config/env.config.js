import dotenv from "dotenv";

dotenv.config();

const rawPort = process.env.PORT;
const rawNodeEnv = process.env.NODE_ENV;

// existencia de valores en variables
if (!rawPort) {
    throw new Error("La variable PORT es requerida");
}

if (!rawNodeEnv) {
    throw new Error("La variable NODE_ENV es requerida");
}

// validación puerto

const port = Number(rawPort.trim());

if (!Number.isInteger(port)) {
  throw new Error("La variable PORT debe ser un valor numérico");
}


if (port < 1 || port > 65535) {
    throw new Error("La variable PORT debe estar entre 1 y 65535");
}

// validación nodeENV

const nodeEnvValidValues = ["development", "production", "test"]

const nodeEnv = rawNodeEnv.trim()

if (!nodeEnvValidValues.includes(nodeEnv)) {
    throw new Error("La variable NODE_ENV debe incluir un valor válido (development, production, test)");
}

export const config = {
  port,
  nodeEnv
};