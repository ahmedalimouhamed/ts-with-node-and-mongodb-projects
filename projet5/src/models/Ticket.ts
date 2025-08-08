import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Document} from 'mongoose';

export enum TicketType{
    VIP = 'vip',
    STANDARD = 'standard',
    EARLY_BIRD = 'early_bird'
}

export enum TicketStatus{
    AVAILABLE = 'available',
    RESERVED = 'reserved',
    SOLD = 'sold'
}

export class Ticket extends Document{
    @prop({enum: TicketType, required: true, default: TicketType.STANDARD})
    type!: TicketType;

    @prop({enum: TicketStatus, required: true, default: TicketStatus.AVAILABLE})
    status!: TicketStatus;

    @prop({ref: 'Event', required: true})
    event!: Ref<import('./').Event>;

    @prop({type: () => [String, Number, Number]})
    seatPosition?: [string, number, number];

    @prop({min: 0})
    price!: number;
}

export const TicketModel = getModelForClass(Ticket);
