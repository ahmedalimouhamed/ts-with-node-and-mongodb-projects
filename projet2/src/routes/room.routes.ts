import express, {Router, Request, Response, NextFunction} from 'express';
import {RoomService} from '../services/RoomService';
import {NotFoundError} from '../errors/NotFoundError';

const router: Router = express.Router();
const roomService = new RoomService();

router.get('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const rooms = await roomService.findAll();
        res.json(rooms);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.get('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const room = await roomService.findById(req.params.id);
        if(!room){
            throw new NotFoundError('Room', req.params.id);
        }
        res.json(room);
    }catch(err){
        next(err);
    }
});

router.post('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const newRoom = await roomService.create(req.body);
        res.status(201).json(newRoom);
    }catch(err){
        next(err);
    }
});

router.put('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const updatedRoom = await roomService.update(req.params.id, req.body);
        if(!updatedRoom){
            throw new NotFoundError('Room', req.params.id);
        }
        res.json(updatedRoom);
    }catch(err){
        next(err);
    }
});

router.delete('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        await roomService.delete(req.params.id);
        res.status(204).send();
    }catch(err){
        next(err);
    }
});

export default router;