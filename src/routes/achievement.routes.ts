import { Router } from 'express';
import { Routes } from '../interfaces/routes.interface';
import { AchievementController } from '../controllers/achievement.controller';
import { createAchievementValidator, updateAchievementValidator } from '../validators/achievement.validator';
import { validate } from '../middlewares/validation.middleware';

class AchievementRoutes implements Routes {
    path = '/api/achievements';
    router = Router();
    private controller = new AchievementController();

    constructor() {
        this.initRoutes();
    }

    private initRoutes() {
        this.router.get(this.path, this.controller.getAll);
        this.router.get(`${this.path}/:id`, this.controller.getById);
        this.router.post(this.path, createAchievementValidator, validate, this.controller.create);
        this.router.put(`${this.path}/:id`, updateAchievementValidator, validate, this.controller.update);
        this.router.delete(`${this.path}/:id`, this.controller.delete);
        this.router.post(`${this.path}/:id/unlock/:playerId`, this.controller.unlock);
    }
}

export default AchievementRoutes;
