import express, {Router} from 'express';

import quizRoutes from './quiz.routes';

const router: Router = express.Router();

router.use('/quizzes', quizRoutes);

export default router;