import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

// Récuparation de l'URL de connexion à PostgreSQL depuis le fichier .env
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is not defined");
}

// Création de l'adapteur PostgreSQL
const adapter = new PrismaPg({ connectionString});

// Création du client Prisma
export const prisma = new PrismaClient({ adapter });