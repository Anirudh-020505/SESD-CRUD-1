import { Schema, model, Document } from 'mongoose';

export interface IGame {
    name: string;
    description: string;
    genre: string;
    difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
    maxScore: number;
    isActive: boolean;
    releaseDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface GameDocument extends IGame, Document { }

const gameSchema = new Schema<GameDocument>({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        maxlength: 500
    },
    genre: {
        type: String,
        required: true,
        enum: ['action', 'adventure', 'puzzle', 'rpg', 'sports', 'strategy', 'racing', 'shooter']
    },
    difficulty: {
        type: String,
        required: true,
        enum: ['easy', 'medium', 'hard', 'extreme'],
        default: 'medium'
    },
    maxScore: {
        type: Number,
        required: true,
        min: 1
    },
    isActive: {
        type: Boolean,
        default: true
    },
    releaseDate: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

gameSchema.index({ name: 'text', description: 'text' });
gameSchema.index({ genre: 1, difficulty: 1 });

export const Game = model<GameDocument>('Game', gameSchema);
