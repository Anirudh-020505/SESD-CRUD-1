import { AchievementRepository } from '../repositories/achievement.repository';
import { PlayerRepository } from '../repositories/player.repository';
import { AchievementDocument } from '../models/achievement.model';
import { QueryOptions, PaginatedResult } from '../interfaces/common.interface';
import { NotFoundException, ConflictException } from '../errors/http.exception';
import { Types } from 'mongoose';

export class AchievementService {
    private achievementRepo: AchievementRepository;
    private playerRepo: PlayerRepository;

    constructor() {
        this.achievementRepo = new AchievementRepository();
        this.playerRepo = new PlayerRepository();
    }

    async createAchievement(data: {
        name: string;
        description: string;
        icon?: string;
        points: number;
        rarity: 'common' | 'rare' | 'epic' | 'legendary';
        game?: string;
    }): Promise<AchievementDocument> {
        const existing = await this.achievementRepo.findByName(data.name);
        if (existing) {
            throw new ConflictException('Achievement with this name already exists');
        }
        const createData: any = {
            name: data.name,
            description: data.description,
            icon: data.icon,
            points: data.points,
            rarity: data.rarity
        };
        if (data.game) {
            createData.game = new Types.ObjectId(data.game);
        }
        return this.achievementRepo.create(createData);
    }

    async getAchievementById(id: string): Promise<AchievementDocument> {
        const achievement = await this.achievementRepo.findById(id);
        if (!achievement) {
            throw new NotFoundException('Achievement');
        }
        return achievement;
    }

    async getAllAchievements(options: QueryOptions & { rarity?: string; game?: string }): Promise<PaginatedResult<AchievementDocument>> {
        const filter: any = {};

        if (options.rarity) {
            filter.rarity = options.rarity;
        }
        if (options.game) {
            filter.game = options.game;
        }

        return this.achievementRepo.findAll(filter, options);
    }

    async updateAchievement(id: string, data: Partial<AchievementDocument>): Promise<AchievementDocument> {
        const achievement = await this.achievementRepo.update(id, data);
        if (!achievement) {
            throw new NotFoundException('Achievement');
        }
        return achievement;
    }

    async deleteAchievement(id: string): Promise<void> {
        const achievement = await this.achievementRepo.delete(id);
        if (!achievement) {
            throw new NotFoundException('Achievement');
        }
    }

    async unlockAchievement(achievementId: string, playerId: string): Promise<any> {
        const achievement = await this.achievementRepo.findById(achievementId);
        if (!achievement) {
            throw new NotFoundException('Achievement');
        }

        const player = await this.playerRepo.findById(playerId);
        if (!player) {
            throw new NotFoundException('Player');
        }

        const alreadyHas = player.achievements.some(a => a.toString() === achievementId);
        if (alreadyHas) {
            throw new ConflictException('Player already has this achievement');
        }

        await this.playerRepo.addAchievement(playerId, achievementId);

        return {
            player: player.username,
            achievement: achievement.name,
            points: achievement.points,
            unlockedAt: new Date()
        };
    }

    async getAchievementsByRarity(rarity: string): Promise<AchievementDocument[]> {
        return this.achievementRepo.findByRarity(rarity);
    }
}
