import { app } from "./app.js";
import { config } from "./config/env.config.js";



console.log("Aplicación inicializada correctamente");
console.log(app);

console.log(`---------------\nVariables de entorno\nPuerto: ${config.port}`);
console.log(`NODE_ENV: ${config.nodeEnv}\n---------------`);
