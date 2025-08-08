import express, {Router, Request, Response, NextFunction} from 'express';
import {ReviewService} from '../services/ReviewService';
import {NotFoundError} from '../errors/NotFoundError';

const router: Router = express.Router();
const reviewService = new ReviewService();

router.get('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const reviews = await reviewService.findAll();
        res.json(reviews);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.post('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const newReview = await reviewService.create(req.body);
        res.status(201).json(newReview);
    }catch(err){
        next(err);
    }
});

router.get('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const review = await reviewService.findById(req.params.id);
        if(!review){
            throw new NotFoundError('Review', req.params.id);
        }
        res.json(review);
    }catch(err){
        next(err);
    }
});

router.put('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const updatedReview = await reviewService.update(req.params.id, req.body);
        if(!updatedReview){
            throw new NotFoundError('Review', req.params.id);
        }
        res.json(updatedReview);
    }catch(err){
        next(err);
    }
});

router.delete('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        await reviewService.delete(req.params.id);
        res.status(204).send();
    }catch(err){
        next(err);
    }
});