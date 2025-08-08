import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Exercice} from './Exercice';
import {User} from './';
import {Document} from 'mongoose';

export class Workout extends Document{
    @prop({ref: 'User', required: true})
    user!: Ref<import('./').User>;

    @prop({ref: 'Exercice', required: true})
    exercises!: Ref<import('./').Exercice>[];

    @prop({type: () => [Date, Date]})
    timeSlot?: [Date, Date];

    @prop({default: Date.now})
    createdAt!: Date;
}

export const WorkoutModel = getModelForClass(Workout);
