import express, {Router, Request, Response, NextFunction} from 'express';
import {LoanService} from '../services/LoanService';
import {NotFoundError} from '../errors/NotFoundError';

const router: Router = express.Router();
const loanService: LoanService = new LoanService();

router.get('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const loans = await loanService.findAll();
        res.json(loans);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.get('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const loan = await loanService.findById(req.params.id);
        if(!loan){
            throw new NotFoundError('Loan', req.params.id);
        }
        res.json(loan);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.post('/', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const newLoan = await loanService.create(req.body);
        res.status(201).json(newLoan);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.put('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        const updatedLoan = await loanService.update(req.params.id, req.body);
        if(!updatedLoan){
            throw new NotFoundError('Loan', req.params.id);
        }
        res.json(updatedLoan);
    }catch(error: Error | unknown){
        next(error);
    }
});

router.delete('/:id', async(req: Request, res: Response, next: NextFunction) => {
    try{
        await loanService.delete(req.params.id);
        res.status(204).json({message: 'Loan deleted successfully'});
    }catch(error: Error | unknown){
        next(error);
    }
});

export default router;

