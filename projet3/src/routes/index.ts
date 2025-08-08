import express from 'express';
import bookRoutes from './book.routes';
import memberRoutes from './member.routes';
import loanRoutes from './loan.routes';

const router = express.Router();

router.use('/api/books', bookRoutes);
router.use('/api/members', memberRoutes);
router.use('/api/loans', loanRoutes);

export default router;
