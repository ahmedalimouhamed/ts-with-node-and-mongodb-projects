"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingModel = exports.Booking = exports.BookingStatus = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const User_1 = require("./User");
const Room_1 = require("./Room");
const mongoose_1 = require("mongoose");
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["PENDING"] = "pending";
    BookingStatus["CONFIRMED"] = "confirmed";
    BookingStatus["CANCELLED"] = "cancelled";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
class Booking extends mongoose_1.Document {
}
exports.Booking = Booking;
__decorate([
    (0, typegoose_1.prop)({ ref: () => User_1.User, required: true }),
    __metadata("design:type", Object)
], Booking.prototype, "user", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => Room_1.Room, required: true }),
    __metadata("design:type", Object)
], Booking.prototype, "room", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", Array)
], Booking.prototype, "dates", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, default: BookingStatus.PENDING }),
    __metadata("design:type", String)
], Booking.prototype, "status", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", Number)
], Booking.prototype, "totalPrice", void 0);
exports.BookingModel = (0, typegoose_1.getModelForClass)(Booking);
