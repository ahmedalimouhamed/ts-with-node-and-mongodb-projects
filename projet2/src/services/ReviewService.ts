import {Review, ReviewModel} from '../models';
import {BaseService} from './BaseService';
import {BookingService} from './BookingService';
import {Ref} from '@typegoose/typegoose';
import {User} from '../models/User';
import {Booking} from '../models/Booking';
import {UserService} from './UserService';

export class ReviewService extends BaseService<Review>{
    constructor(
        private bookingService = new BookingService(),
        private userService = new UserService()
    ){
        super(ReviewModel);
    }

    async createReview(
        userId: string,
        bookingId: string,
        rating: number,
        comment?: string
    ):Promise<Review>{
        const booking = await this.bookingService.findById(bookingId);
        const user = await this.userService.findById(userId);

        if(!booking || !user){
            throw new Error('Booking or user not found');
        }

        if(booking?.user.toString() !== userId){
            throw new Error('User is not authorized to create a review for this booking');
        }

        return super.create({
            user: user._id as Ref<User>,
            booking: booking._id as Ref<Booking>,
            rating,
            comment
        });
    }
}