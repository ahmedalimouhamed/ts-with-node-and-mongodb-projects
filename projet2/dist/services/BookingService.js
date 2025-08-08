"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingService = void 0;
const Booking_1 = require("../models/Booking");
const BaseService_1 = require("./BaseService");
const RoomService_1 = require("./RoomService");
const UserService_1 = require("./UserService");
class BookingService extends BaseService_1.BaseService {
    constructor(userService = new UserService_1.UserService(), roomService = new RoomService_1.RoomService()) {
        super(Booking_1.BookingModel);
        this.userService = userService;
        this.roomService = roomService;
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
    async cancelBooking(id) {
        await this.update(id, { status: Booking_1.BookingStatus.CANCELLED });
    }
}
exports.BookingService = BookingService;
