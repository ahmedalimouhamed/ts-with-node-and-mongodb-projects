import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import { Document } from 'mongoose';

export enum ExerciceType{
    CARDIO = 'cardio',
    STRENGTH = 'strength',
    FLEXIBILITY = 'flexibility'
}

export enum MuscleGroup{
    CHEST = 'chest',
    BACK = 'back',
    LEGS = 'legs',
    ARMS = 'arms',
    CORE = 'core'
}

export abstract class BaseExercice extends Document{
    @prop({enum: ExerciceType, required: true})
    type!: ExerciceType;

    @prop({required: true})
    name!: string;

    @prop({ref: 'User'})
    createdBy?: Ref<import('./').User>;
    
}

export class Exercice extends BaseExercice {}


export class StrengthExercice extends BaseExercice{
    @prop({type: () => [[Number, Number]], required: true})
    sets!: [number, number][];

    @prop({enum: MuscleGroup})
    muscleGroup!: MuscleGroup;
}

export class CardioExercice extends BaseExercice{
    @prop()
    duration!: number;

    @prop()
    distance!: number;
}

export const ExerciceModel = getModelForClass(Exercice);

ExerciceModel.discriminator("strength", getModelForClass(StrengthExercice).schema);
ExerciceModel.discriminator("cardio", getModelForClass(CardioExercice).schema);
