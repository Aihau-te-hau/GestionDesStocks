import express, {type Express, type Request, type  Response, type NextFunction} from "express";
import dotenv from "dotenv";
import { corsOptions } from "./middlewares/cors.js";
import { securityOptions } from "./middlewares/security.js";
import { notFoundHandler, errorHandler } from "./middlewares/errors.js";

dotenv.config();

const app: Express = express();

const PORT: number = Number(process.env.PORT || "3000");

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error("Invalid port number");
}

// Middlewares globaux
app.use(securityOptions);
app.use(corsOptions);
app.use(express.json());

app.get("/api/health", (_req: Request, res: Response) => {    
    res.status(200).json({ status: "ok" });
});

app.get("/api/test-error", (_req: Request, _res: Response, next: NextFunction) => {
    next(new Error("Test error"));
});

// Gestion des routes inexistantes (404)
app.use(notFoundHandler);

// Gestion des erreurs globales
app.use(errorHandler);

// Démarrage du serveur HTTP
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});