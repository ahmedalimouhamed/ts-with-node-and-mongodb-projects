import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Document} from 'mongoose';

export class Quiz extends Document{
    @prop({required: true})
    title!: string;

    @prop({ref: 'QuestionBase'})
    questions!: Ref<import("./Question").QuestionBase>[];
}

export const QuizModel = getModelForClass(Quiz);

