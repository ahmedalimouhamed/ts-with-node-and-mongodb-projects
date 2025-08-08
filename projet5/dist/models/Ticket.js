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
exports.TicketModel = exports.Ticket = exports.TicketStatus = exports.TicketType = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const mongoose_1 = require("mongoose");
var TicketType;
(function (TicketType) {
    TicketType["VIP"] = "vip";
    TicketType["STANDARD"] = "standard";
    TicketType["EARLY_BIRD"] = "early_bird";
})(TicketType || (exports.TicketType = TicketType = {}));
var TicketStatus;
(function (TicketStatus) {
    TicketStatus["AVAILABLE"] = "available";
    TicketStatus["RESERVED"] = "reserved";
    TicketStatus["SOLD"] = "sold";
})(TicketStatus || (exports.TicketStatus = TicketStatus = {}));
class Ticket extends mongoose_1.Document {
}
exports.Ticket = Ticket;
__decorate([
    (0, typegoose_1.prop)({ enum: TicketType, required: true, default: TicketType.STANDARD }),
    __metadata("design:type", String)
], Ticket.prototype, "type", void 0);
__decorate([
    (0, typegoose_1.prop)({ enum: TicketStatus, required: true, default: TicketStatus.AVAILABLE }),
    __metadata("design:type", String)
], Ticket.prototype, "status", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: 'Event', required: true }),
    __metadata("design:type", Object)
], Ticket.prototype, "event", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: () => [String, Number, Number] }),
    __metadata("design:type", Array)
], Ticket.prototype, "seatPosition", void 0);
__decorate([
    (0, typegoose_1.prop)({ min: 0 }),
    __metadata("design:type", Number)
], Ticket.prototype, "price", void 0);
exports.TicketModel = (0, typegoose_1.getModelForClass)(Ticket);
