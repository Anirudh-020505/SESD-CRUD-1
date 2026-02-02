import { Request, Response, NextFunction } from 'express';
import { PlayerService } from '../services/player.service';
import { QueryOptions } from '../interfaces/common.interface';

export class PlayerController {
    private playerService: PlayerService;

    constructor() {
        this.playerService = new PlayerService();
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const player = await this.playerService.createPlayer(req.body);
            res.status(201).json({ success: true, data: player });
        } catch (err) {
            next(err);
        }
    };

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const options: QueryOptions = {
                page: parseInt(req.query.page as string) || 1,
                limit: parseInt(req.query.limit as string) || 10,
                sortBy: req.query.sortBy as string || 'createdAt',
                order: (req.query.order as 'asc' | 'desc') || 'desc',
                search: req.query.search as string
            };

            const result = await this.playerService.getAllPlayers(options);
            res.json({ success: true, ...result });
        } catch (err) {
            next(err);
        }
    };

    getById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const player = await this.playerService.getPlayerById(req.params.id);
            res.json({ success: true, data: player });
        } catch (err) {
            next(err);
        }
    };

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const player = await this.playerService.updatePlayer(req.params.id, req.body);
            res.json({ success: true, data: player });
        } catch (err) {
            next(err);
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.playerService.deletePlayer(req.params.id);
            res.json({ success: true, message: 'Player deleted' });
        } catch (err) {
            next(err);
        }
    };

    getTopPlayers = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const limit = parseInt(req.query.limit as string) || 10;
            const players = await this.playerService.getTopPlayers(limit);
            res.json({ success: true, data: players });
        } catch (err) {
            next(err);
        }
    };
}
