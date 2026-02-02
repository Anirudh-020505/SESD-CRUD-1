import { Schema, model, Document, Types } from 'mongoose';

export interface IAchievement {
    name: string;
    description: string;
    icon: string;
    points: number;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
    game?: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

export interface AchievementDocument extends IAchievement, Document { }

const achievementSchema = new Schema<AchievementDocument>({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        maxlength: 300
    },
    icon: {
        type: String,
        default: '🏆'
    },
    points: {
        type: Number,
        required: true,
        min: 1
    },
    rarity: {
        type: String,
        required: true,
        enum: ['common', 'rare', 'epic', 'legendary'],
        default: 'common'
    },
    game: {
        type: Schema.Types.ObjectId,
        ref: 'Game',
        default: null
    }
}, {
    timestamps: true
});

achievementSchema.index({ rarity: 1 });
achievementSchema.index({ game: 1 });

export const Achievement = model<AchievementDocument>('Achievement', achievementSchema);
