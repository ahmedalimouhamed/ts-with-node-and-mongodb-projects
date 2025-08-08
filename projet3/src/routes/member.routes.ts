import express, {Router, Request, Response, NextFunction} from 'express';
import {MemberService} from '../services/MemberService';
import {NotFoundError} from '../errors/NotFoundError';

const router: Router = express.Router();
const memberService: MemberService = new MemberService();

router.get('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const members = await memberService.findAll();
        res.json(members);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.get('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const member = await memberService.findById(req.params.id);
        if(!member){
            throw new NotFoundError('Member', req.params.id);
        }
        res.json(member);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.post('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const newMember = await memberService.create(req.body);
        res.status(201).json(newMember);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.put('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const updatedMember = await memberService.update(req.params.id, req.body);
        if(!updatedMember){
            throw new NotFoundError('Member', req.params.id);
        }
        res.json(updatedMember);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.delete('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        await memberService.delete(req.params.id);
        res.status(204).json({message: 'Member deleted successfully'});
    }catch(error: Error | unknown){
        next(error);
    }
});

export default router;

