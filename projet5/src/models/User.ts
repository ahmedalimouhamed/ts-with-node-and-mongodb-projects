import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Document} from 'mongoose';

export enum UserRole{
    ADMIN = "admin",
    USER = "user"
}

export class User extends Document{
    @prop({required: true})
    name!: string;

    @prop({required: true})
    email!: string;

    @prop({required: true})
    password!: string;

    @prop({enum: UserRole, required: true, default: UserRole.USER})
    role!: UserRole;
}

export const UserModel = getModelForClass(User);
