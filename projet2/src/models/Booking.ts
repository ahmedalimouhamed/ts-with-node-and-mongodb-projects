import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {User} from './User';
import {Room} from './Room';
import {Document} from 'mongoose';

export enum BookingStatus{
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    CANCELLED = 'cancelled'
}

export class Booking extends Document{
    @prop({ref: () => User, required: true})
    public user!: Ref<User>;

    @prop({ref: () => Room, required: true})
    public room!: Ref<Room>;

    @prop({required: true})
    public dates!: [Date, Date];

    @prop({required: true, default: BookingStatus.PENDING})
    public status!: BookingStatus;

    @prop({required: true})
    public totalPrice!: number;
}

export const BookingModel = getModelForClass(Booking);
