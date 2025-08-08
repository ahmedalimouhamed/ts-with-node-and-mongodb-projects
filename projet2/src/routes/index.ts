import express, {Router} from 'express';
import userRoutes from './user.routes';
import roomRoutes from './room.routes';
import bookingRoutes from './booking.routes';

const router: Router = express.Router();

router.use('/api/users', userRoutes);
router.use('/api/rooms', roomRoutes);
router.use('/api/bookings', bookingRoutes);

export default router;