import { ScoreRepository } from '../repositories/score.repository';
import { PlayerRepository } from '../repositories/player.repository';
import { GameRepository } from '../repositories/game.repository';
import { ScoreDocument } from '../models/score.model';
import { QueryOptions, PaginatedResult } from '../interfaces/common.interface';
import { NotFoundException, BadRequestException } from '../errors/http.exception';
import { Types } from 'mongoose';

export class ScoreService {
    private scoreRepo: ScoreRepository;
    private playerRepo: PlayerRepository;
    private gameRepo: GameRepository;

    constructor() {
        this.scoreRepo = new ScoreRepository();
        this.playerRepo = new PlayerRepository();
        this.gameRepo = new GameRepository();
    }

    async submitScore(data: {
        player: string;
        game: string;
        score: number;
        playTime: number;
        metadata?: Record<string, any>;
    }): Promise<ScoreDocument> {
        const playerExists = await this.playerRepo.findById(data.player);
        if (!playerExists) {
            throw new NotFoundException('Player');
        }

        const game = await this.gameRepo.findById(data.game);
        if (!game) {
            throw new NotFoundException('Game');
        }

        if (data.score > game.maxScore) {
            throw new BadRequestException(`Score cannot exceed max score of ${game.maxScore}`);
        }

        const score = await this.scoreRepo.create({
            player: new Types.ObjectId(data.player),
            game: new Types.ObjectId(data.game),
            score: data.score,
            playTime: data.playTime,
            metadata: data.metadata || {},
            achievedAt: new Date()
        } as any);

        await this.playerRepo.updateScore(data.player, data.score);

        return score;
    }

    async getScoreById(id: string): Promise<ScoreDocument> {
        const score = await this.scoreRepo.findById(id);
        if (!score) {
            throw new NotFoundException('Score');
        }
        return score;
    }

    async getAllScores(options: QueryOptions & { player?: string; game?: string; startDate?: string; endDate?: string }): Promise<PaginatedResult<ScoreDocument>> {
        const filter: any = {};

        if (options.player) {
            filter.player = options.player;
        }
        if (options.game) {
            filter.game = options.game;
        }
        if (options.startDate && options.endDate) {
            filter.achievedAt = {
                $gte: new Date(options.startDate),
                $lte: new Date(options.endDate)
            };
        }

        return this.scoreRepo.findAll(filter, options);
    }

    async updateScore(id: string, data: Partial<ScoreDocument>): Promise<ScoreDocument> {
        const score = await this.scoreRepo.update(id, data);
        if (!score) {
            throw new NotFoundException('Score');
        }
        return score;
    }

    async deleteScore(id: string): Promise<void> {
        const score = await this.scoreRepo.delete(id);
        if (!score) {
            throw new NotFoundException('Score');
        }
    }

    async getGameLeaderboard(gameId: string, limit: number = 10): Promise<ScoreDocument[]> {
        const game = await this.gameRepo.findById(gameId);
        if (!game) {
            throw new NotFoundException('Game');
        }
        return this.scoreRepo.getLeaderboard(gameId, limit);
    }

    async getGlobalLeaderboard(limit: number = 100): Promise<any[]> {
        return this.scoreRepo.getGlobalLeaderboard(limit);
    }

    async getPlayerScores(playerId: string): Promise<ScoreDocument[]> {
        const player = await this.playerRepo.findById(playerId);
        if (!player) {
            throw new NotFoundException('Player');
        }
        return this.scoreRepo.findByPlayer(playerId);
    }
}
