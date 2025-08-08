import {Router} from 'express';
import eventRouter from './event.routes';
import ticketRouter from './ticket.routes';
import orderRouter from './order.routes';
import userRouter from './user.routes';

const router = Router();
router.use('/events', eventRouter);
router.use('/tickets', ticketRouter);
router.use('/orders', orderRouter);
router.use('/users', userRouter);

export default router;
