import { GameRepository } from '../repositories/game.repository';
import { GameDocument } from '../models/game.model';
import { QueryOptions, PaginatedResult } from '../interfaces/common.interface';
import { NotFoundException, ConflictException } from '../errors/http.exception';

export class GameService {
    private gameRepo: GameRepository;

    constructor() {
        this.gameRepo = new GameRepository();
    }

    async createGame(data: {
        name: string;
        description: string;
        genre: string;
        difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
        maxScore: number;
    }): Promise<GameDocument> {
        const existing = await this.gameRepo.findByName(data.name);
        if (existing) {
            throw new ConflictException('Game with this name already exists');
        }
        return this.gameRepo.create(data);
    }

    async getGameById(id: string): Promise<GameDocument> {
        const game = await this.gameRepo.findById(id);
        if (!game) {
            throw new NotFoundException('Game');
        }
        return game;
    }

    async getAllGames(options: QueryOptions & { genre?: string; difficulty?: string }): Promise<PaginatedResult<GameDocument>> {
        const filter: any = { isActive: true };

        if (options.genre) {
            filter.genre = options.genre;
        }
        if (options.difficulty) {
            filter.difficulty = options.difficulty;
        }

        return this.gameRepo.findAll(filter, options);
    }

    async updateGame(id: string, data: Partial<GameDocument>): Promise<GameDocument> {
        const game = await this.gameRepo.update(id, data);
        if (!game) {
            throw new NotFoundException('Game');
        }
        return game;
    }

    async deleteGame(id: string): Promise<void> {
        const game = await this.gameRepo.update(id, { isActive: false });
        if (!game) {
            throw new NotFoundException('Game');
        }
    }

    async getGamesByGenre(genre: string): Promise<GameDocument[]> {
        return this.gameRepo.findByGenre(genre);
    }

    async getActiveGames(): Promise<GameDocument[]> {
        return this.gameRepo.findActiveGames();
    }
}
