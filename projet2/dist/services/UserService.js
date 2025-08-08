"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const models_1 = require("../models");
const BaseService_1 = require("./BaseService");
const Booking_1 = require("../models/Booking");
class UserService extends BaseService_1.BaseService {
    constructor() {
        super(models_1.UserModel);
    }
    async getUserBookings(userId) {
        return Booking_1.BookingModel.find({ user: userId }).populate('room');
    }
    async findByEmail(email) {
        return models_1.UserModel.findOne({ email });
    }
}
exports.UserService = UserService;
