import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Member} from './Member';
import {Document} from 'mongoose';

export enum BookStatus{
    AVAILABLE = 'available',
    BORROWED = 'borrowed',
    RESERVED = 'reserved'
}

export class Book extends Document{
    @prop({required: true})
    public title!: string;

    @prop({required: true})
    public author!: string;

    @prop({enum: BookStatus, default: BookStatus.AVAILABLE})
    public status!: BookStatus;

    @prop({ref: () => Member})
    public borrowedBy?: Ref<Member>;

    @prop({type: () => [String]})
    public reservations: string[] = [];

}

export const BookModel = getModelForClass(Book);
