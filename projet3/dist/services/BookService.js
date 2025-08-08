"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookService = void 0;
const models_1 = require("../models");
const LibrarySerice_1 = require("./LibrarySerice");
const NotFoundError_1 = require("../errors/NotFoundError");
class BookService extends LibrarySerice_1.LibraryService {
    constructor() {
        super(models_1.BookModel);
    }
    async borrowBook(bookId, memberId) {
        const book = await this.model.findByIdAndUpdate(bookId, {
            status: models_1.BookStatus.BORROWED,
            borrowedBy: memberId
        }, { new: true });
        if (!book)
            throw new NotFoundError_1.NotFoundError('Book not found');
        return book;
    }
    async reserveBook(bookId, memberId) {
        const book = await this.model.findByIdAndUpdate(bookId, { $push: { reservations: memberId } }, { new: true });
        if (!book)
            throw new NotFoundError_1.NotFoundError('book', bookId);
        return book;
    }
}
exports.BookService = BookService;
