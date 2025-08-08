import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Document} from 'mongoose';

export class User extends Document{
    @prop({required: true})
    public name!: string;

    @prop({required: true, unique: true})
    public email!: string;

    @prop({required: true})
    public isAdmin?: boolean;

    @prop({ref: 'Booking'})
    public bookings!: Ref<any>[];
}

export const UserModel = getModelForClass(User);