import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Document} from 'mongoose';
import {User} from './';
import {Ticket} from './';

export enum OrderStatus{
    PENDING = "pending",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}

export class Order extends Document{
    @prop({ref: 'User', required: true})
    user!: Ref<typeof import('./User').User>;

    @prop({ref: 'Ticket', required: true})
    tickets!: Ref<typeof import('./Ticket').Ticket>[];

    @prop({enum: OrderStatus, required: true, default: OrderStatus.PENDING})
    status!: OrderStatus;

    @prop({default: Date.now})
    createdAt!: Date;
}

export const OrderModel = getModelForClass(Order);