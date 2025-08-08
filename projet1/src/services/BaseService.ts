import {Model, Document} from 'mongoose';
import { CustomerStatus } from '../models/Customer';

export class BaseService<T extends Document>{
    constructor(protected model: Model<T>){}

    async create(data: Partial<T>): Promise<T>{
        return this.model.create(data);
    }

    async findById(id: string) : Promise<T | null>{
        return this.model.findById(id).exec();
    }

    async findAll(filter?: CustomerStatus): Promise<T[]>{
        if(!filter){
            return this.model.find().exec();
        }
        return this.model.find({status: filter}).exec();
    }

    async update(id: string, data: Partial<T>): Promise<T | null>{
        return this.model.findByIdAndUpdate(id, data, {new: true}).exec();
    }

    async delete(id: string): Promise<boolean>{
        const result = await this.model.findByIdAndDelete(id).exec();
        return !!result;
    }
}