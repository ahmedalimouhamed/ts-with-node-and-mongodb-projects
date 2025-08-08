import {Booking, BookingModel, BookingStatus} from '../models/Booking';
import {BaseService} from './BaseService';
import {RoomService} from './RoomService';
import {UserService} from './UserService';
import {Ref} from '@typegoose/typegoose';
import {User} from '../models/User';
import {Room} from '../models/Room';

export class BookingService extends BaseService<Booking>{
    constructor(
        private userService = new UserService(),
        private roomService = new RoomService()
    ){
        super(BookingModel);
    }
/*
    async createBooking(
        userId: string,
        roomId: string,
        dates: [Date, Date],
        status?: BookingStatus
    ): Promise<Booking>{
        const [user, room] = await Promise.all([
            this.userService.findById(userId),
            this.roomService.findById(roomId)
        ]);

        if(!user || !room) throw new Error('User or room not found');

        const nights = Math.ceil((dates[1].getTime() - dates[0].getTime()) / (1000 * 60 * 60 * 24));
        const totalPrice = room.pricePerNight * nights;

        return super.create({ 
            user: user._id as Ref<User>,
            room: room._id as Ref<Room>,
            dates,
            status: status || BookingStatus.PENDING,
            totalPrice
        });
    }
*/
    async cancelBooking(id: string): Promise<void>{
        await this.update(id, {status: BookingStatus.CANCELLED});
    }
}