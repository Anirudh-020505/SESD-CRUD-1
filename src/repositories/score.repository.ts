import { BaseRepository } from './base.repository';
import { Score, ScoreDocument } from '../models/score.model';

export class ScoreRepository extends BaseRepository<ScoreDocument> {
    constructor() {
        super(Score);
    }

    async findByPlayer(playerId: string): Promise<ScoreDocument[]> {
        return this.model
            .find({ player: playerId })
            .populate('game', 'name genre')
            .sort({ achievedAt: -1 })
            .exec();
    }

    async findByGame(gameId: string): Promise<ScoreDocument[]> {
        return this.model
            .find({ game: gameId })
            .populate('player', 'username avatar')
            .sort({ score: -1 })
            .exec();
    }

    async getLeaderboard(gameId: string, limit: number = 10): Promise<ScoreDocument[]> {
        return this.model
            .find({ game: gameId })
            .populate('player', 'username avatar level')
            .sort({ score: -1 })
            .limit(limit)
            .exec();
    }

    async getPlayerBestScore(playerId: string, gameId: string): Promise<ScoreDocument | null> {
        return this.model
            .findOne({ player: playerId, game: gameId })
            .sort({ score: -1 })
            .exec();
    }

    async findByDateRange(startDate: Date, endDate: Date): Promise<ScoreDocument[]> {
        return this.model
            .find({
                achievedAt: { $gte: startDate, $lte: endDate }
            })
            .populate('player', 'username')
            .populate('game', 'name')
            .sort({ achievedAt: -1 })
            .exec();
    }

    async getGlobalLeaderboard(limit: number = 100): Promise<any[]> {
        return this.model.aggregate([
            {
                $group: {
                    _id: '$player',
                    totalScore: { $sum: '$score' },
                    gamesCount: { $sum: 1 }
                }
            },
            { $sort: { totalScore: -1 } },
            { $limit: limit },
            {
                $lookup: {
                    from: 'players',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'playerInfo'
                }
            },
            { $unwind: '$playerInfo' },
            {
                $project: {
                    playerId: '$_id',
                    username: '$playerInfo.username',
                    avatar: '$playerInfo.avatar',
                    totalScore: 1,
                    gamesCount: 1
                }
            }
        ]);
    }
}
