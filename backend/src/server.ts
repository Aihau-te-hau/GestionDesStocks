import express, {type Express, type Request, type  Response} from "express";
import dotenv from "dotenv";
import { corsOptions } from "./middlewares/cors.js";
import { securityOptions } from "./middlewares/security.js";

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

app.get("/api/health", (req: Request, res: Response) => {    
    res.status(200).json({ status: "ok" });
});

// Gestion des erreurs de routes erronées
app.use((req: Request, res: Response) => {
    res.status(404).json({ 
        status: "error",
        message: "Ressource not found"
    })
})

// Démarrage du serveur HTTP
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});