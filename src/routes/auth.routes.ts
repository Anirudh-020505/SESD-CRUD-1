import { Router } from 'express';
import { Routes } from '../interfaces/routes.interface';
import { AuthController } from '../controllers/auth.controller';
import { registerValidator, loginValidator } from '../validators/auth.validator';
import { validate } from '../middlewares/validation.middleware';
import { authMiddleware } from '../middlewares/auth.middleware';

class AuthRoutes implements Routes {
    path = '/api/auth';
    router = Router();
    private controller = new AuthController();

    constructor() {
        this.initRoutes();
    }

    private initRoutes() {
        this.router.post(`${this.path}/register`, registerValidator, validate, this.controller.register);
        this.router.post(`${this.path}/login`, loginValidator, validate, this.controller.login);
        this.router.get(`${this.path}/me`, authMiddleware, this.controller.me);
    }
}

export default AuthRoutes;
