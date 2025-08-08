import {Customer, ICustomer} from '../models/Customer';
import {BaseService} from './BaseService';

export class CustomerService extends BaseService<ICustomer>{
    constructor(){
        super(Customer);
    }

    async findByEmail(email: string): Promise<ICustomer | null>{
        return this.model.findOne({email}).exec();
    }
}