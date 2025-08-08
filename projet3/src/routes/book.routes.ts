import express, {Router, Request, Response, NextFunction} from 'express';
import {BookService} from '../services/BookService';
import {NotFoundError} from '../errors/NotFoundError';

const router: Router = express.Router();
const bookService: BookService = new BookService();

router.get('/', async(req: Request, res:Response, next: NextFunction) => {
    try{
        const books = await bookService.findAll();
        res.json(books);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.get('/:id', async(req: Request, res:Response, next: NextFunction) => {
    try{
        const book = await bookService.findById(req.params.id);
        if(!book){
            throw new NotFoundError('Book', req.params.id);
        }
        res.json(book);
    }catch(err){
        next(err);
    }
});

router.post('/', async(req: Request, res:Response, next: NextFunction) => {
    try{
        const book = await bookService.create(req.body);
        res.status(201).json(book);
    }catch(err){
        next(err);
    }
});

router.post('/borrow/:id', async(req: Request, res:Response, next: NextFunction) => {
    try{
        const book = await bookService.borrowBook(req.params.id, req.body.memberId);
        res.status(201).json(book);
    }catch(err){
        next(err);
    }
});

router.put('/:id', async(req: Request, res:Response, next: NextFunction) => {
    try{
        const updatedBook = await bookService.update(req.params.id, req.body);
        if(!updatedBook){
            throw new NotFoundError('Book', req.params.id);
        }
        res.json(updatedBook);
    }catch(err){
        next(err);
    }
});

router.delete('/:id', async(req: Request, res:Response, next: NextFunction) => {
    try{
        await bookService.delete(req.params.id);
        res.status(204).json({message: 'Book deleted successfully'});
    }catch(err){
        next(err);
    }
});

export default router;


