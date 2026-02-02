import { Model, Document, FilterQuery, UpdateQuery } from 'mongoose';
import { QueryOptions, PaginatedResult } from '../interfaces/common.interface';

export abstract class BaseRepository<T extends Document> {
    protected model: Model<T>;

    constructor(model: Model<T>) {
        this.model = model;
    }

    async create(data: Partial<T>): Promise<T> {
        const doc = new this.model(data);
        return doc.save();
    }

    async findById(id: string): Promise<T | null> {
        return this.model.findById(id).exec();
    }

    async findOne(filter: FilterQuery<T>): Promise<T | null> {
        return this.model.findOne(filter).exec();
    }

    async findAll(filter: FilterQuery<T> = {}, options: QueryOptions = {}): Promise<PaginatedResult<T>> {
        const page = options.page || 1;
        const limit = options.limit || 10;
        const skip = (page - 1) * limit;
        const sortField = options.sortBy || 'createdAt';
        const sortOrder = options.order === 'asc' ? 1 : -1;

        let query = this.model.find(filter);

        if (options.search) {
            query = this.model.find({
                ...filter,
                $text: { $search: options.search }
            } as FilterQuery<T>);
        }

        const total = await this.model.countDocuments(filter);
        const data = await query
            .sort({ [sortField]: sortOrder })
            .skip(skip)
            .limit(limit)
            .exec();

        return {
            data,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    async update(id: string, data: UpdateQuery<T>): Promise<T | null> {
        return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true }).exec();
    }

    async delete(id: string): Promise<T | null> {
        return this.model.findByIdAndDelete(id).exec();
    }

    async exists(filter: FilterQuery<T>): Promise<boolean> {
        const count = await this.model.countDocuments(filter);
        return count > 0;
    }
}
