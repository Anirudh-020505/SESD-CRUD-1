import { Request, Response, NextFunction } from 'express';
import { AchievementService } from '../services/achievement.service';

export class AchievementController {
    private achievementService: AchievementService;

    constructor() {
        this.achievementService = new AchievementService();
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const achievement = await this.achievementService.createAchievement(req.body);
            res.status(201).json({ success: true, data: achievement });
        } catch (err) {
            next(err);
        }
    };

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const options = {
                page: parseInt(req.query.page as string) || 1,
                limit: parseInt(req.query.limit as string) || 10,
                sortBy: req.query.sortBy as string || 'points',
                order: (req.query.order as 'asc' | 'desc') || 'desc',
                rarity: req.query.rarity as string,
                game: req.query.game as string
            };

            const result = await this.achievementService.getAllAchievements(options);
            res.json({ success: true, ...result });
        } catch (err) {
            next(err);
        }
    };

    getById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const achievement = await this.achievementService.getAchievementById(req.params.id);
            res.json({ success: true, data: achievement });
        } catch (err) {
            next(err);
        }
    };

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const achievement = await this.achievementService.updateAchievement(req.params.id, req.body);
            res.json({ success: true, data: achievement });
        } catch (err) {
            next(err);
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.achievementService.deleteAchievement(req.params.id);
            res.json({ success: true, message: 'Achievement deleted' });
        } catch (err) {
            next(err);
        }
    };

    unlock = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.achievementService.unlockAchievement(
                req.params.id,
                req.params.playerId
            );
            res.json({ success: true, data: result });
        } catch (err) {
            next(err);
        }
    };
}
