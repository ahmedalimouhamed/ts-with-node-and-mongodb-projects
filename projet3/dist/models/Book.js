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
exports.BookModel = exports.Book = exports.BookStatus = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const Member_1 = require("./Member");
const mongoose_1 = require("mongoose");
var BookStatus;
(function (BookStatus) {
    BookStatus["AVAILABLE"] = "available";
    BookStatus["BORROWED"] = "borrowed";
    BookStatus["RESERVED"] = "reserved";
})(BookStatus || (exports.BookStatus = BookStatus = {}));
class Book extends mongoose_1.Document {
    constructor() {
        super(...arguments);
        this.reservations = [];
    }
}
exports.Book = Book;
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", String)
], Book.prototype, "title", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", String)
], Book.prototype, "author", void 0);
__decorate([
    (0, typegoose_1.prop)({ enum: BookStatus, default: BookStatus.AVAILABLE }),
    __metadata("design:type", String)
], Book.prototype, "status", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: () => Member_1.Member }),
    __metadata("design:type", Object)
], Book.prototype, "borrowedBy", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: () => [String] }),
    __metadata("design:type", Array)
], Book.prototype, "reservations", void 0);
exports.BookModel = (0, typegoose_1.getModelForClass)(Book);
