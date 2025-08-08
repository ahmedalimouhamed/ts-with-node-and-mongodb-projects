"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const BookService_1 = require("../services/BookService");
const NotFoundError_1 = require("../errors/NotFoundError");
const router = express_1.default.Router();
const bookService = new BookService_1.BookService();
router.get('/', async (req, res, next) => {
    try {
        const books = await bookService.findAll();
        res.json(books);
    }
    catch (error) {
        next(error);
    }
});
router.get('/:id', async (req, res, next) => {
    try {
        const book = await bookService.findById(req.params.id);
        if (!book) {
            throw new NotFoundError_1.NotFoundError('Book', req.params.id);
        }
        res.json(book);
    }
    catch (err) {
        next(err);
    }
});
router.post('/', async (req, res, next) => {
    try {
        const book = await bookService.create(req.body);
        res.status(201).json(book);
    }
    catch (err) {
        next(err);
    }
});
router.post('/borrow/:id', async (req, res, next) => {
    try {
        const book = await bookService.borrowBook(req.params.id, req.body.memberId);
        res.status(201).json(book);
    }
    catch (err) {
        next(err);
    }
});
router.put('/:id', async (req, res, next) => {
    try {
        const updatedBook = await bookService.update(req.params.id, req.body);
        if (!updatedBook) {
            throw new NotFoundError_1.NotFoundError('Book', req.params.id);
        }
        res.json(updatedBook);
    }
    catch (err) {
        next(err);
    }
});
router.delete('/:id', async (req, res, next) => {
    try {
        await bookService.delete(req.params.id);
        res.status(204).json({ message: 'Book deleted successfully' });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
