import { Schema, model, Document, Types } from 'mongoose';

export interface IScore {
    player: Types.ObjectId;
    game: Types.ObjectId;
    score: number;
    playTime: number;
    metadata: Record<string, any>;
    achievedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface ScoreDocument extends IScore, Document { }

const scoreSchema = new Schema<ScoreDocument>({
    player: {
        type: Schema.Types.ObjectId,
        ref: 'Player',
        required: true
    },
    game: {
        type: Schema.Types.ObjectId,
        ref: 'Game',
        required: true
    },
    score: {
        type: Number,
        required: true,
        min: 0
    },
    playTime: {
        type: Number,
        required: true,
        min: 0
    },
    metadata: {
        type: Schema.Types.Mixed,
        default: {}
    },
    achievedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

scoreSchema.index({ game: 1, score: -1 });
scoreSchema.index({ player: 1, achievedAt: -1 });
scoreSchema.index({ achievedAt: -1 });

export const Score = model<ScoreDocument>('Score', scoreSchema);
