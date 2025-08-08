import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Document} from 'mongoose';
import {Quiz} from "./Quiz";

export class User extends Document{
    @prop({required: true})
    name!: string;

    @prop({required: true, unique: true})
    email!: string;

    @prop({required: true})
    password!: string;

    @prop({ref: () => Quiz})
    quizzes!: Ref<Quiz>[];
}

export const UserModel = getModelForClass(User);

