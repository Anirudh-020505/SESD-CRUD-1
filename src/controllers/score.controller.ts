import { Request, Response, NextFunction } from 'express';
import { ScoreService } from '../services/score.service';

export class ScoreController {
    private scoreService: ScoreService;

    constructor() {
        this.scoreService = new ScoreService();
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const score = await this.scoreService.submitScore(req.body);
            res.status(201).json({ success: true, data: score });
        } catch (err) {
            next(err);
        }
    };

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const options = {
                page: parseInt(req.query.page as string) || 1,
                limit: parseInt(req.query.limit as string) || 10,
                sortBy: req.query.sortBy as string || 'achievedAt',
                order: (req.query.order as 'asc' | 'desc') || 'desc',
                player: req.query.player as string,
                game: req.query.game as string,
                startDate: req.query.startDate as string,
                endDate: req.query.endDate as string
            };

            const result = await this.scoreService.getAllScores(options);
            res.json({ success: true, ...result });
        } catch (err) {
            next(err);
        }
    };

    getById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const score = await this.scoreService.getScoreById(req.params.id);
            res.json({ success: true, data: score });
        } catch (err) {
            next(err);
        }
    };

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const score = await this.scoreService.updateScore(req.params.id, req.body);
            res.json({ success: true, data: score });
        } catch (err) {
            next(err);
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.scoreService.deleteScore(req.params.id);
            res.json({ success: true, message: 'Score deleted' });
        } catch (err) {
            next(err);
        }
    };

    getGameLeaderboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const limit = parseInt(req.query.limit as string) || 10;
            const leaderboard = await this.scoreService.getGameLeaderboard(req.params.gameId, limit);
            res.json({ success: true, data: leaderboard });
        } catch (err) {
            next(err);
        }
    };

    getGlobalLeaderboard = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const limit = parseInt(req.query.limit as string) || 100;
            const leaderboard = await this.scoreService.getGlobalLeaderboard(limit);
            res.json({ success: true, data: leaderboard });
        } catch (err) {
            next(err);
        }
    };

    getPlayerScores = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const scores = await this.scoreService.getPlayerScores(req.params.playerId);
            res.json({ success: true, data: scores });
        } catch (err) {
            next(err);
        }
    };
}
