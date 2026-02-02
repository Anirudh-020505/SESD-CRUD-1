import { BaseRepository } from './base.repository';
import { Game, GameDocument } from '../models/game.model';

export class GameRepository extends BaseRepository<GameDocument> {
    constructor() {
        super(Game);
    }

    async findByName(name: string): Promise<GameDocument | null> {
        return this.model.findOne({ name }).exec();
    }

    async findByGenre(genre: string): Promise<GameDocument[]> {
        return this.model.find({ genre, isActive: true }).exec();
    }

    async findByDifficulty(difficulty: string): Promise<GameDocument[]> {
        return this.model.find({ difficulty, isActive: true }).exec();
    }

    async findActiveGames(): Promise<GameDocument[]> {
        return this.model.find({ isActive: true }).sort({ name: 1 }).exec();
    }

    async findByGenreAndDifficulty(genre: string, difficulty: string): Promise<GameDocument[]> {
        return this.model.find({ genre, difficulty, isActive: true }).exec();
    }
}
