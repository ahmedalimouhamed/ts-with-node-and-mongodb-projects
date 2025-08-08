import {User, UserModel} from '../models';  
import {BaseService} from './BaseService';
import {BookingModel} from '../models/Booking';
import {Booking} from '../models/Booking';

export class UserService extends BaseService<User>{
    constructor(){
        super(UserModel);
    }

    async getUserBookings(userId: string): Promise<Booking[]>{
        return BookingModel.find({user: userId}).populate('room');
    }

    async findByEmail(email: string): Promise<User | null>{
        return UserModel.findOne({email});
    }
}