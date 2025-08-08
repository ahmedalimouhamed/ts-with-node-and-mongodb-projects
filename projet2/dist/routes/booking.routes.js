"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const BookingService_1 = require("../services/BookingService");
const NotFoundError_1 = require("../errors/NotFoundError");
const router = express_1.default.Router();
const bookingService = new BookingService_1.BookingService();
router.get('/', async (req, res, next) => {
    try {
        const bookings = await bookingService.findAll();
        res.json(bookings);
    }
    catch (error) {
        next(error);
    }
});
router.get('/:id', async (req, res, next) => {
    try {
        const booking = await bookingService.findById(req.params.id);
        if (!booking) {
            throw new NotFoundError_1.NotFoundError('Booking', req.params.id);
        }
        res.json(booking);
    }
    catch (err) {
        next(err);
    }
});
router.post('/', async (req, res, next) => {
    try {
        const newBooking = await bookingService.create(req.body);
        res.status(201).json(newBooking);
    }
    catch (err) {
        next(err);
    }
});
router.put('/:id', async (req, res, next) => {
    try {
        const updatedBooking = await bookingService.update(req.params.id, req.body);
        if (!updatedBooking) {
            throw new NotFoundError_1.NotFoundError('Booking', req.params.id);
        }
        res.json(updatedBooking);
    }
    catch (err) {
        next(err);
    }
});
router.delete('/:id', async (req, res, next) => {
    try {
        await bookingService.delete(req.params.id);
        res.status(204).send();
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
