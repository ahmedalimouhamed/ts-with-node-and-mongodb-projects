import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {User} from './User';
import {Booking} from './Booking';
import {Document} from 'mongoose';

export class Review extends Document{
    @prop({ref: () => User, required: true})
    public user!: Ref<User>;

    @prop({ref: () => Booking, required: true})
    public booking!: Ref<Booking>;

    @prop({required: true, min: 1, max: 5})
    public rating!: number;

    @prop({maxlength: 500})
    public comment?:string;
}

export const ReviewModel = getModelForClass(Review);