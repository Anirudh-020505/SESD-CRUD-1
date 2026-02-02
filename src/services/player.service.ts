import { PlayerRepository } from '../repositories/player.repository';
import { PlayerDocument } from '../models/player.model';
import { QueryOptions, PaginatedResult } from '../interfaces/common.interface';
import { NotFoundException, ConflictException } from '../errors/http.exception';

export class PlayerService {
    private playerRepo: PlayerRepository;

    constructor() {
        this.playerRepo = new PlayerRepository();
    }

    async createPlayer(data: { username: string; email: string; avatar?: string }): Promise<PlayerDocument> {
        const existingUsername = await this.playerRepo.findByUsername(data.username);
        if (existingUsername) {
            throw new ConflictException('Username already taken');
        }

        const existingEmail = await this.playerRepo.findByEmail(data.email);
        if (existingEmail) {
            throw new ConflictException('Email already registered');
        }

        return this.playerRepo.create(data);
    }

    async getPlayerById(id: string): Promise<PlayerDocument> {
        const player = await this.playerRepo.findById(id);
        if (!player) {
            throw new NotFoundException('Player');
        }
        return player;
    }

    async getAllPlayers(options: QueryOptions): Promise<PaginatedResult<PlayerDocument>> {
        const filter: any = { isActive: true };
        return this.playerRepo.findAll(filter, options);
    }

    async updatePlayer(id: string, data: Partial<PlayerDocument>): Promise<PlayerDocument> {
        const player = await this.playerRepo.update(id, data);
        if (!player) {
            throw new NotFoundException('Player');
        }
        return player;
    }

    async deletePlayer(id: string): Promise<void> {
        const player = await this.playerRepo.update(id, { isActive: false });
        if (!player) {
            throw new NotFoundException('Player');
        }
    }

    async getTopPlayers(limit: number = 10): Promise<PlayerDocument[]> {
        return this.playerRepo.getTopPlayers(limit);
    }

    async addAchievementToPlayer(playerId: string, achievementId: string): Promise<PlayerDocument> {
        const player = await this.playerRepo.addAchievement(playerId, achievementId);
        if (!player) {
            throw new NotFoundException('Player');
        }
        return player;
    }

    async getPlayersByLevel(minLevel: number, maxLevel: number): Promise<PlayerDocument[]> {
        return this.playerRepo.findByLevelRange(minLevel, maxLevel);
    }
}
