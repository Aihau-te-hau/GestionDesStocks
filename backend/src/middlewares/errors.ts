import type { NextFunction, Request, Response } from "express";

// Gestion des routes inexistantes (404)
export const notFoundHandler = (
    _req: Request, 
    res: Response
): void => {
    res.status(404).json({ 
        status: "error",
        message: "Ressource not found"
    });
};

// Gestion des erreurs globales
export const errorHandler = (
    err: Error,
    _req: Request, 
    res: Response, 
    _next: NextFunction //Express a besoin des quatre paramètres pour reconnaître un middleware de gestion d'erreurs. Mais comme on n'utilise pas next dans cette fonction, le préfixe _ indique simplement à TypeScript/ESLint que ce paramètre est volontairement inutilisé.
): void => {
    console.error(err);
    res.status(500).json({
        status: "error",
        message: "Something went wrong!"
    });
}