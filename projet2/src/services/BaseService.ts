import {Document, Model} from 'mongoose';
import {NotFoundError} from '../errors/NotFoundError';

export class BaseService<T extends Document>{
    constructor(protected model: Model<T>){}

    async create(data: Partial<T>): Promise<T>{
        return this.model.create(data);
    }

    async findById(id: string): Promise<T | null>{
        return this.model.findById(id);
    }

    async findAll(filter: Partial<T> = {}): Promise<T[]>{
        return this.model.find(filter as Partial<Model<T>>);
    }

    async update(id: string, data: Partial<T>): Promise<T | null>{
        const updated = await this.model.findByIdAndUpdate(id, data, {new: true});
        if(!updated) throw new NotFoundError(`${this.model.modelName} not found`)
        
        return updated;
    }

    async delete(id: string): Promise<void>{
        const deleted = await this.model.findByIdAndDelete(id);
        if(!deleted) throw new NotFoundError(`${this.model.modelName} not found`)
    }

}