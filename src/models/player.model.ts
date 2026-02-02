import { Schema, model, Document, Types } from 'mongoose';

export interface IPlayer {
    username: string;
    email: string;
    avatar?: string;
    level: number;
    totalScore: number;
    gamesPlayed: number;
    achievements: Types.ObjectId[];
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface PlayerDocument extends IPlayer, Document { }

const playerSchema = new Schema<PlayerDocument>({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 3,
        maxlength: 30
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    avatar: {
        type: String,
        default: ''
    },
    level: {
        type: Number,
        default: 1,
        min: 1
    },
    totalScore: {
        type: Number,
        default: 0
    },
    gamesPlayed: {
        type: Number,
        default: 0
    },
    achievements: [{
        type: Schema.Types.ObjectId,
        ref: 'Achievement'
    }],
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

playerSchema.index({ username: 'text', email: 'text' });
playerSchema.index({ totalScore: -1 });
playerSchema.index({ level: -1 });

export const Player = model<PlayerDocument>('Player', playerSchema);
