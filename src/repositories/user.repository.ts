import { BaseRepository } from './base.repository';
import { User, UserDocument } from '../models/user.model';

export class UserRepository extends BaseRepository<UserDocument> {
    constructor() {
        super(User);
    }

    async findByEmail(email: string): Promise<UserDocument | null> {
        return this.model.findOne({ email }).exec();
    }
}
