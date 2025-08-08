import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Book} from './Book';
import {Member} from './Member';
import {Document} from 'mongoose';

export class Loan extends Document{
    @prop({ref: () => Book, required: true})
    public book!: Ref<Book>;

    @prop({ref: () => Member, required: true})
    public member!: Ref<Member>;

    @prop({required: true})
    public dueDate!: Date;

    @prop({type: () => [String, Date]})
    public reminders?: [string, Date];
}

export const LoanModel = getModelForClass(Loan);
