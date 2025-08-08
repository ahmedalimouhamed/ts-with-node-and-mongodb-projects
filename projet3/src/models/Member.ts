import {prop, getModelForClass} from '@typegoose/typegoose';
import { Document } from 'mongoose';

export enum MemberType{
    STUDENT = 'student',
    FACULTY = 'faculty',
    GUEST = 'guest'
}

export class Member extends Document{
    @prop({required: true})
    public name!: string;

    @prop({required: true, unique: true})
    public email!:string;

    @prop({enum: MemberType, default: MemberType.STUDENT})
    public type!: MemberType;

    @prop({default: 0})
    public outstandingFines!: number;

}

export const MemberModel = getModelForClass(Member);

