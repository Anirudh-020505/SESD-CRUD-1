import { Schema, model, Document } from 'mongoose';

export interface IUser {
    email: string;
    password: string;
    name: string;
    role: 'admin' | 'moderator' | 'user';
    createdAt: Date;
    updatedAt: Date;
}

export interface UserDocument extends IUser, Document { }

const userSchema = new Schema<UserDocument>({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        enum: ['admin', 'moderator', 'user'],
        default: 'user'
    }
}, {
    timestamps: true
});

export const User = model<UserDocument>('User', userSchema);
