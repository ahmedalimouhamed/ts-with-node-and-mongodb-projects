import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Document} from 'mongoose';

export enum UserRole{
    TRAINEE = "trainee",
    TRAINER = 'trainer',
    ADMIN = 'admin'
}

export enum FitnessLevel{
    BEGINNER = 'beginner',
    INTERMEDIATE = 'intermediate',
    ADVANCED = 'advanced'
}

export class User extends Document{
    @prop({required: true})
    name!: string;

    @prop({required: true, unique: true})
    email!: string;

    @prop({required: true, select: false})
    password!: string;

    @prop({enum: UserRole, required: true, default: UserRole.TRAINEE})
    role!: UserRole;

    @prop({enum: FitnessLevel, required: true, default: FitnessLevel.BEGINNER})
    public fitnessLevel!: FitnessLevel;

    @prop({type: () => [Number], default: []})
    public bodyMeasurements!: {
        height?: number;
        weight?: number;
        bodyFat?: number;
    }

    @prop({ref: 'Progress'})
    public progressRecords!: Ref<import('./').Progress>[];

    @prop({ref: 'Workout'})
    public workouts!: Ref<import('./').Workout>[];

    public updateFitnessLevel(){
        const progressCount = this.progressRecords.length;
        this.fitnessLevel = progressCount > 20
            ? FitnessLevel.ADVANCED
            : progressCount > 10
                ? FitnessLevel.INTERMEDIATE
                : FitnessLevel.BEGINNER;
    }
}

export const UserModel = getModelForClass(User);
