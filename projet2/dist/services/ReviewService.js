"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewService = void 0;
const models_1 = require("../models");
const BaseService_1 = require("./BaseService");
const BookingService_1 = require("./BookingService");
const UserService_1 = require("./UserService");
class ReviewService extends BaseService_1.BaseService {
    constructor(bookingService = new BookingService_1.BookingService(), userService = new UserService_1.UserService()) {
        super(models_1.ReviewModel);
        this.bookingService = bookingService;
        this.userService = userService;
    }
    async createReview(userId, bookingId, rating, comment) {
        const booking = await this.bookingService.findById(bookingId);
        const user = await this.userService.findById(userId);
        if (!booking || !user) {
            throw new Error('Booking or user not found');
        }
        if (booking?.user.toString() !== userId) {
            throw new Error('User is not authorized to create a review for this booking');
        }
        return super.create({
            user: user._id,
            booking: booking._id,
            rating,
            comment
        });
    }
}
exports.ReviewService = ReviewService;
