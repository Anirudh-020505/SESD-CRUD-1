import { BaseRepository } from './base.repository';
import { Achievement, AchievementDocument } from '../models/achievement.model';

export class AchievementRepository extends BaseRepository<AchievementDocument> {
    constructor() {
        super(Achievement);
    }

    async findByName(name: string): Promise<AchievementDocument | null> {
        return this.model.findOne({ name }).exec();
    }

    async findByRarity(rarity: string): Promise<AchievementDocument[]> {
        return this.model.find({ rarity }).sort({ points: -1 }).exec();
    }

    async findByGame(gameId: string): Promise<AchievementDocument[]> {
        return this.model.find({ game: gameId }).exec();
    }

    async findGlobalAchievements(): Promise<AchievementDocument[]> {
        return this.model.find({ game: null }).exec();
    }
}
