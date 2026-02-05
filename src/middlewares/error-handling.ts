import { AppError } from '@/utils/AppError';
import { NextFunction, Request, Response } from 'express';

export function errorHandling(
    error: any,
    request: Request,
    response: Response,
    next: NextFunction
): Response {
    if (error instanceof AppError) {
        return response.status(error.statusCode).json({
            mensagem: error.message,
        });
    }

    return response.status(500).json({
        mensagem: error.message || 'Erro interno do servidor',
    });
}
