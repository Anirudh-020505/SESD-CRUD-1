import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { AuthRequest } from '../middlewares/auth.middleware';

export class AuthController {
    private authService: AuthService;

    constructor() {
        this.authService = new AuthService();
    }

    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.authService.register(req.body);
            res.status(201).json({ success: true, data: result });
        } catch (err) {
            next(err);
        }
    };

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email, password } = req.body;
            const result = await this.authService.login(email, password);
            res.json({ success: true, data: result });
        } catch (err) {
            next(err);
        }
    };

    me = async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const user = await this.authService.getUserById(req.user!.userId);
            res.json({ success: true, data: user });
        } catch (err) {
            next(err);
        }
    };
}
