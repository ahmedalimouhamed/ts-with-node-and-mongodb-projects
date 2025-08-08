import {prop, getModelForClass, Ref} from "@typegoose/typegoose";

export class Event{
    @prop({required: true})
    name!: string;

    @prop({required: true})
    date!: Date;

    @prop({ref: 'Ticket'})
    tickets!: Ref<import('./').Ticket>[]

    @prop({default: 0})
    availableSeats!: number;
}

export const EventModel = getModelForClass(Event);
