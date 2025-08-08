import {Activity, IActivity} from '../models/Activity';
import {BaseService} from './BaseService';

export class ActivityService extends BaseService<IActivity>{
    constructor(){
        super(Activity);
    }
}