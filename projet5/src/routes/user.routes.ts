import express, {Router, Request, Response} from 'express';
import {UserService} from '../services/UserService';
import {User} from '../models';

const router = Router();
const userService = new UserService();

router.post('/', async(req: Request, res: Response) : Promise<void> => {
    try{
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to create user'});
    }
});

router.get('/', async(req: Request, res: Response) : Promise<void> => {
    try{
        const users = await userService.getUsers();
        res.json(users);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to get users'});
    }
});

router.get('/:id', async(req: Request, res: Response) : Promise<void> => {
    try{
        const {id} = req.params;
        const user = await userService.getUserById(id);
        res.json(user);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to get user'});
    }
});

router.put('/:id', async(req: Request, res: Response) : Promise<void> => {
    try{
        const {id} = req.params;
        const user = await userService.updateUser(id, req.body);
        res.json(user);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to update user'});
    }
});

router.delete('/:id', async(req: Request, res: Response) : Promise<void> => {
    try{
        const {id} = req.params;
        const user = await userService.deleteUser(id);
        res.json(user);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to delete user'});
    }
});

export default router;
