import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { UserRepository } from '../repositories/user.repository';
import { UserDocument } from '../models/user.model';
import { UnauthorizedException, ConflictException } from '../errors/http.exception';

export class AuthService {
    private userRepo: UserRepository;

    constructor() {
        this.userRepo = new UserRepository();
    }

    async register(data: { email: string; password: string; name: string }): Promise<{ user: Partial<UserDocument>; token: string }> {
        const existing = await this.userRepo.findByEmail(data.email);
        if (existing) {
            throw new ConflictException('Email already registered');
        }

        const hashedPassword = await bcrypt.hash(data.password, 12);

        const user = await this.userRepo.create({
            ...data,
            password: hashedPassword
        });

        const token = this.generateToken(user);

        return {
            user: {
                _id: user._id,
                email: user.email,
                name: user.name,
                role: user.role
            },
            token
        };
    }

    async login(email: string, password: string): Promise<{ user: Partial<UserDocument>; token: string }> {
        const user = await this.userRepo.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const token = this.generateToken(user);

        return {
            user: {
                _id: user._id,
                email: user.email,
                name: user.name,
                role: user.role
            },
            token
        };
    }

    async getUserById(id: string): Promise<Partial<UserDocument> | null> {
        const user = await this.userRepo.findById(id);
        if (!user) return null;

        return {
            _id: user._id,
            email: user.email,
            name: user.name,
            role: user.role
        };
    }

    private generateToken(user: UserDocument): string {
        const secret = process.env.JWT_SECRET || 'fallback-secret';
        const options: SignOptions = { expiresIn: '7d' };

        return jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            secret,
            options
        );
    }
}
