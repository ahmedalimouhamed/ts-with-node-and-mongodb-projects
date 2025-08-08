"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_routes_1 = __importDefault(require("./user.routes"));
const room_routes_1 = __importDefault(require("./room.routes"));
const booking_routes_1 = __importDefault(require("./booking.routes"));
const router = express_1.default.Router();
router.use('/api/users', user_routes_1.default);
router.use('/api/rooms', room_routes_1.default);
router.use('/api/bookings', booking_routes_1.default);
exports.default = router;
