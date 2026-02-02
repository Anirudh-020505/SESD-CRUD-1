import { Request, Response, NextFunction } from 'express';
import { GameService } from '../services/game.service';

export class GameController {
    private gameService: GameService;

    constructor() {
        this.gameService = new GameService();
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const game = await this.gameService.createGame(req.body);
            res.status(201).json({ success: true, data: game });
        } catch (err) {
            next(err);
        }
    };

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const options = {
                page: parseInt(req.query.page as string) || 1,
                limit: parseInt(req.query.limit as string) || 10,
                sortBy: req.query.sortBy as string || 'name',
                order: (req.query.order as 'asc' | 'desc') || 'asc',
                search: req.query.search as string,
                genre: req.query.genre as string,
                difficulty: req.query.difficulty as string
            };

            const result = await this.gameService.getAllGames(options);
            res.json({ success: true, ...result });
        } catch (err) {
            next(err);
        }
    };

    getById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const game = await this.gameService.getGameById(req.params.id);
            res.json({ success: true, data: game });
        } catch (err) {
            next(err);
        }
    };

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const game = await this.gameService.updateGame(req.params.id, req.body);
            res.json({ success: true, data: game });
        } catch (err) {
            next(err);
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.gameService.deleteGame(req.params.id);
            res.json({ success: true, message: 'Game deleted' });
        } catch (err) {
            next(err);
        }
    };
}
