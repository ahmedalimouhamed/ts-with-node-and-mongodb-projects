import express from 'express';
import workoutRoutes from './workout.routes';

const router = express.Router();

router.use('/workouts', workoutRoutes);

export default router;