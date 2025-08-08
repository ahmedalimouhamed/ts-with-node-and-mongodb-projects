import express, {Router, Request, Response} from 'express';
import {WorkoutService} from '../services/WorkoutService';
import { AnalyticsService } from '../services/AnalyticsService';

const router = Router();
const workoutService = new WorkoutService();
const analyticsService = new AnalyticsService();

router.post('/', async(req: Request, res: Response) => {
    try {
        const {userId, exercisesIds, startTime, endTime} = req.body;
        const timeSlot: [Date, Date] = [new Date(startTime), new Date(endTime)];
        const workout = await workoutService.createWorkout(userId, exercisesIds, timeSlot);
        res.status(201).json(workout);
    } catch (error) {
        res.status(500).json({error: 'Failed to create workout'});
    }
});

router.get('/progress/:userId', async(req: Request, res: Response) => {
    try {
        const progress = await analyticsService.getSeeklyProgress(req.params.userId);
        res.status(200).json(progress);
    } catch (error) {
        res.status(500).json({error: 'Failed to get progress'});
    }
});

export default router;
