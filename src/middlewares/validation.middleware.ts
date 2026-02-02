import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { ValidationException } from '../errors/http.exception';

export function validate(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const formatted = errors.array().map(err => ({
            field: (err as any).path || 'unknown',
            message: err.msg
        }));
        throw new ValidationException(formatted);
    }

    next();
}
