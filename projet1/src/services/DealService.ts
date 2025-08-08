import {Deal, IDeal} from '../models/Deal';
import {BaseService} from './BaseService';

export class DealService extends BaseService<IDeal>{
    constructor(){
        super(Deal);
    }
}