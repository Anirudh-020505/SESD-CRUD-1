import { Router } from 'express';
import { Routes } from '../interfaces/routes.interface';
import { GameController } from '../controllers/game.controller';
import { createGameValidator, updateGameValidator } from '../validators/game.validator';
import { validate } from '../middlewares/validation.middleware';

class GameRoutes implements Routes {
    path = '/api/games';
    router = Router();
    private controller = new GameController();

    constructor() {
        this.initRoutes();
    }

    private initRoutes() {
        this.router.get(this.path, this.controller.getAll);
        this.router.get(`${this.path}/:id`, this.controller.getById);
        this.router.post(this.path, createGameValidator, validate, this.controller.create);
        this.router.put(`${this.path}/:id`, updateGameValidator, validate, this.controller.update);
        this.router.delete(`${this.path}/:id`, this.controller.delete);
    }
}

export default GameRoutes;
