import { BaseRepository } from './base.repository';
import { Player, PlayerDocument } from '../models/player.model';
import { Types } from 'mongoose';

export class PlayerRepository extends BaseRepository<PlayerDocument> {
    constructor() {
        super(Player);
    }

    async findByUsername(username: string): Promise<PlayerDocument | null> {
        return this.model.findOne({ username }).exec();
    }

    async findByEmail(email: string): Promise<PlayerDocument | null> {
        return this.model.findOne({ email }).exec();
    }

    async getTopPlayers(limit: number = 10): Promise<PlayerDocument[]> {
        return this.model
            .find({ isActive: true })
            .sort({ totalScore: -1 })
            .limit(limit)
            .exec();
    }

    async updateScore(playerId: string, scoreToAdd: number): Promise<PlayerDocument | null> {
        return this.model.findByIdAndUpdate(
            playerId,
            {
                $inc: { totalScore: scoreToAdd, gamesPlayed: 1 }
            },
            { new: true }
        ).exec();
    }

    async addAchievement(playerId: string, achievementId: string): Promise<PlayerDocument | null> {
        return this.model.findByIdAndUpdate(
            playerId,
            {
                $addToSet: { achievements: new Types.ObjectId(achievementId) }
            },
            { new: true }
        ).exec();
    }

    async findByLevelRange(minLevel: number, maxLevel: number): Promise<PlayerDocument[]> {
        return this.model
            .find({
                level: { $gte: minLevel, $lte: maxLevel },
                isActive: true
            })
            .sort({ level: -1 })
            .exec();
    }
}
