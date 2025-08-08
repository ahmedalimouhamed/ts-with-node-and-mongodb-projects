import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Dificulty} from "../types/questionDificulty";
import { Document } from 'mongoose';

export class QuestionBase extends Document{
    @prop({required: true})
    text!: string;

    @prop({enum: Dificulty, required: true})
    dificulty!: Dificulty;

    @prop({ref: 'Quiz'})
    quiz?: Ref<import("./Quiz").Quiz>;
}

export class MultiChoiceQuestion extends QuestionBase{
    @prop({type: () => [String], required: true})
    options!: string[];

    @prop({required: true})
    correctOptionIndex!: number;
}

export class TrueFalseQuestion extends QuestionBase{
    @prop({required: true})
    correctOptionIndex!: number;
}

export const QuestionModel = getModelForClass(QuestionBase);

QuestionModel.discriminator("multipleChoice", getModelForClass(MultiChoiceQuestion).schema);
QuestionModel.discriminator("trueFalse", getModelForClass(TrueFalseQuestion).schema);




