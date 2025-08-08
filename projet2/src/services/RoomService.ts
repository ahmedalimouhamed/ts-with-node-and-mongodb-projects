import {Room, RoomModel, RoomType} from '../models';
import {BaseService} from './BaseService';
import {DateRange} from '../types';
import {BookingModel} from '../models/Booking';

export class RoomService extends BaseService<Room>{
    constructor(){
        super(RoomModel);
    }

    async getAvailableRooms(dateRange: DateRange, type?: RoomType): Promise<Room[]>{
        const [checkIn, checkOut] = dateRange;
        return RoomModel.find({
            isAvailable: true,
            type: type || {$exists: true},

            _id: {
                $min: await this.getBookedRoomIds(checkIn, checkOut)
            }

        })
    }

    private async getBookedRoomIds(checkIn: Date, checkOut: Date): Promise<String[]>{
        const bookings = await BookingModel.find({
            $or: [
                {dates: {$overlap: [checkIn, checkOut]}},
                {'dates.o': {$lte: checkOut}, 'dates.i': {$gte: checkIn}}
            ]
        });
        return bookings.map(b => b.room.toString());
    }
}
