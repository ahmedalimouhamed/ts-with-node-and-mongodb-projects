import express, {Router, Request, Response, NextFunction} from 'express';
import {BookingService} from '../services/BookingService';
import {NotFoundError} from '../errors/NotFoundError';

const router: Router = express.Router();
const bookingService = new BookingService();

router.get('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const bookings = await bookingService.findAll();
        res.json(bookings);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.get('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const booking = await bookingService.findById(req.params.id);
        if(!booking){
            throw new NotFoundError('Booking', req.params.id);
        }
        res.json(booking);
    }catch(err){
        next(err);
    }
});

router.post('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const newBooking = await bookingService.create(req.body);
        res.status(201).json(newBooking);
    }catch(err){
        next(err);
    }
});

router.put('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const updatedBooking = await bookingService.update(req.params.id, req.body);
        if(!updatedBooking){
            throw new NotFoundError('Booking', req.params.id);
        }
        res.json(updatedBooking);
    }catch(err){
        next(err);
    }
});

router.delete('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        await bookingService.delete(req.params.id);
        res.status(204).send();
    }catch(err){
        next(err);
    }
});

export default router;