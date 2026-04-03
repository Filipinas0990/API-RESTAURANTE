import { NextFunction, request, Response } from "express";

class productController {
    async index(request: Request, respone: Response,
        next: NextFunction) {
        try {
            return respone.json({ message: "Hello World!" });
        } catch (error) {
            next(error);
        }

    }
}

export {AppError}