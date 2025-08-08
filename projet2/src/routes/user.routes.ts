import express, {Router, Request, Response, NextFunction} from 'express';
import {UserService} from '../services/UserService';
import {NotFoundError} from '../errors/NotFoundError';

const router: Router = express.Router();
const userService = new UserService();

router.get('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const users = await userService.findAll();
        res.json(users);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.get('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const user = await userService.findById(req.params.id);
        if(!user){
            throw new NotFoundError('User', req.params.id);
        }
        res.json(user);
    }catch(err){
        next(err);
    }
});

router.post('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const newUser = await userService.create(req.body);
        res.status(201).json(newUser);
    }catch(err){
        next(err);
    }
});

router.put('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const updatedUser = await userService.update(req.params.id, req.body);
        if(!updatedUser){
            throw new NotFoundError('User', req.params.id);
        }
        res.json(updatedUser);
    }catch(err){
        next(err);
    }
});

router.delete('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        await userService.delete(req.params.id);
        res.status(204).send();
    }catch(err){
        next(err);
    }
});

export default router;