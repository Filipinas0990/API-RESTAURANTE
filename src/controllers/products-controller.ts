import e, { NextFunction, Request, response, Response } from "express";
import { AppError } from "@/utils/AppError";

class ProductController {
    async index(req: Request, res: Response, next: NextFunction) {
        try {

            throw new AppError("Erro personalizado de exemplo", 400);
            return response.json({ message: "ok" });

        } catch (error) {
            next(error);

        }
    }
}


export { ProductController }