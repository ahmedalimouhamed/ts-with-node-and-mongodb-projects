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
exports.LoanModel = exports.Loan = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const Book_1 = require("./Book");
const Member_1 = require("./Member");
const mongoose_1 = require("mongoose");
class Loan extends mongoose_1.Document {
}
exports.Loan = Loan;
__decorate([
    (0, typegoose_1.prop)({ ref: () => Book_1.Book, required: true }),
    __metadata("design:type", Object)
], Loan.prototype, "book", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => Member_1.Member, required: true }),
    __metadata("design:type", Object)
], Loan.prototype, "member", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", Date)
], Loan.prototype, "dueDate", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: () => [String, Date] }),
    __metadata("design:type", Array)
], Loan.prototype, "reminders", void 0);
exports.LoanModel = (0, typegoose_1.getModelForClass)(Loan);
