import {Document, Model} from 'mongoose';
import {NotFoundError} from '../errors/NotFoundError';

export abstract class LibraryService<T extends Document>{
    constructor(protected model: Model<T>){}

    async create(data: Partial<T>): Promise<T>{
        return this.model.create(data);
    }

    async findAll(filter: Partial<T> = {}): Promise<T[]>{
        return this.model.find(filter as Partial<Model<T>>);
    }


    async findById(id: string): Promise<T>{
        const item = await this.model.findById(id);
        if(!item){
            throw new NotFoundError(`${this.model.modelName} not found`);
        }
        return item;
    }

    async update(id: string, data: Partial<T>): Promise<T>{
        const updated = await this.model.findByIdAndUpdate(id, data, {new: true});
        if(!updated) throw new NotFoundError(`${this.model.modelName} not found`)
        
        return updated;
    }

    async delete(id: string): Promise<void>{
        const deleted = await this.model.findByIdAndDelete(id);
        if(!deleted) throw new NotFoundError(`${this.model.modelName} not found`)
    }
}