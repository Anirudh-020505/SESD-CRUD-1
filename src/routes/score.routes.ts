import { Router } from 'express';
import { Routes } from '../interfaces/routes.interface';
import { ScoreController } from '../controllers/score.controller';
import { createScoreValidator, updateScoreValidator } from '../validators/score.validator';
import { validate } from '../middlewares/validation.middleware';

class ScoreRoutes implements Routes {
    path = '/api/scores';
    router = Router();
    private controller = new ScoreController();

    constructor() {
        this.initRoutes();
    }

    private initRoutes() {
        this.router.get(this.path, this.controller.getAll);
        this.router.get(`${this.path}/leaderboard`, this.controller.getGlobalLeaderboard);
        this.router.get(`${this.path}/leaderboard/:gameId`, this.controller.getGameLeaderboard);
        this.router.get(`${this.path}/player/:playerId`, this.controller.getPlayerScores);
        this.router.get(`${this.path}/:id`, this.controller.getById);
        this.router.post(this.path, createScoreValidator, validate, this.controller.create);
        this.router.put(`${this.path}/:id`, updateScoreValidator, validate, this.controller.update);
        this.router.delete(`${this.path}/:id`, this.controller.delete);
    }
}

export default ScoreRoutes;
