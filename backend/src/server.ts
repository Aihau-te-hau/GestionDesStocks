import { prisma } from "./lib/prisma.js";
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

// Test de connexion à la base de données
prisma.$connect()
    .then(() => {
        console.log("PostgreSQL database connection established successfully");
    })
    .catch((error: Error) => {
        console.error("Error connecting to PostgreSQL database:", error);
    });

/*prisma.warehouse.create({
    data: {
        name: "Entrepôt de test",
        address: "Adresse temporaire"
    }
})
.then((warehouse) => {
    console.log("Entrepôt créé :", warehouse);
})
.catch((error) => {
    console.error("Erreur lors de la création :", error);
});*/
/*prisma.warehouse.findMany()
    .then((warehouses) => {
        console.log("Liste des entrepôts :", warehouses);
    })
    .catch((error) => {
        console.error("Erreur lors de la lecture :", error);
    });*/
/*prisma.warehouse.findUnique({
    where: {
        id: 1
    }
})
.then((warehouse) => {
    console.log("Entrepôt trouvé :", warehouse);
})
.catch((error) => {
    console.error("Erreur :", error);
});*/


// Démarrage du serveur HTTP
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});