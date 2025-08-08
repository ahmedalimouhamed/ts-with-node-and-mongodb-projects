import {prop, getModelForClass} from '@typegoose/typegoose';
import {Document} from 'mongoose';

export enum RoomType{
    SINGLE = 'single',
    DOUBLE = 'double',
    SUITE = 'suite'
}

export class Room extends Document{
    @prop({required: true})
    public number!: string;

    @prop({enum: RoomType, required: true})
    public type!: RoomType;

    @prop({required: true, min: 0})
    public pricePerNight!: number;

    @prop({default: true})
    public isAvailable?: boolean;
}

export const RoomModel = getModelForClass(Room);
