import express, {Router, Request, Response} from 'express';
import {QuizService} from '../services/QuizService';
import {ScoringService} from '../services/ScoringService';

const router = Router();
const quizService = new QuizService();
const scoringService = new ScoringService();

router.post('/', async(req: Request, res: Response) => {
    try{
        const {title, questionIds} = req.body;
        const quiz = await quizService.createQuiz(title, questionIds);
        res.status(201).json(quiz);
    }catch(error){
        if(error instanceof Error){
            return res.status(400).json({error: error.message});
        }
        res.status(500).json({error});
    }
});

router.post('/:id/submit', async(req: Request, res: Response) => {
    try{
        const quiz = await quizService.getQuizWithQuestions(req.params.id);
        if(!quiz){
            return res.status(404).json({error: 'Quiz not found'});
        }

        const [score, total, percentage] = scoringService.calculateScore(
            req.body.answers, 
            quiz.questions
        );
        res.status(200).json({score, total, percentage});
    }catch(error){
        if(error instanceof Error){
            return res.status(400).json({error: error.message});
        }
        res.status(500).json({error});
    }
})

export default router;
