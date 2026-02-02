import { Router } from 'express';
import { Routes } from '../interfaces/routes.interface';
import { PlayerController } from '../controllers/player.controller';
import { createPlayerValidator, updatePlayerValidator } from '../validators/player.validator';
import { validate } from '../middlewares/validation.middleware';

class PlayerRoutes implements Routes {
    path = '/api/players';
    router = Router();
    private controller = new PlayerController();

    constructor() {
        this.initRoutes();
    }

    private initRoutes() {
        this.router.get(this.path, this.controller.getAll);
        this.router.get(`${this.path}/top`, this.controller.getTopPlayers);
        this.router.get(`${this.path}/:id`, this.controller.getById);
        this.router.post(this.path, createPlayerValidator, validate, this.controller.create);
        this.router.put(`${this.path}/:id`, updatePlayerValidator, validate, this.controller.update);
        this.router.delete(`${this.path}/:id`, this.controller.delete);
    }
}

export default PlayerRoutes;
