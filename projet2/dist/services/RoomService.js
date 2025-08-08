"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomService = void 0;
const models_1 = require("../models");
const BaseService_1 = require("./BaseService");
const Booking_1 = require("../models/Booking");
class RoomService extends BaseService_1.BaseService {
    constructor() {
        super(models_1.RoomModel);
    }
    async getAvailableRooms(dateRange, type) {
        const [checkIn, checkOut] = dateRange;
        return models_1.RoomModel.find({
            isAvailable: true,
            type: type || { $exists: true },
            _id: {
                $min: await this.getBookedRoomIds(checkIn, checkOut)
            }
        });
    }
    async getBookedRoomIds(checkIn, checkOut) {
        const bookings = await Booking_1.BookingModel.find({
            $or: [
                { dates: { $overlap: [checkIn, checkOut] } },
                { 'dates.o': { $lte: checkOut }, 'dates.i': { $gte: checkIn } }
            ]
        });
        return bookings.map(b => b.room.toString());
    }
}
exports.RoomService = RoomService;
