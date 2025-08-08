import {prop, getModelForClass, Ref} from '@typegoose/typegoose';
import {Document} from 'mongoose';

export enum ProgressType{
    WEIGHT = 'weight',
    REPETITION = 'repetition',
    ENDURANCE = 'endurance',
    FLEXIBILITY = 'flexibility'
}

export class Progress extends Document{
    @prop({ref: 'User', required: true})
    user!: Ref<import('./').User>;

    @prop({ref: 'Exercice'})
    exercice?: Ref<import('./').Exercice>;

    @prop({enum: ProgressType, required: true})
    type!: ProgressType;

    @prop({required: true})
    value!: number;

    @prop({type: () => [Number, Date], required: true})
    recordedAt!: [number, Date];

    @prop()
    notes?: string;

    public formatProgress(): string{
        const unit = this.type === ProgressType.WEIGHT?  'kg':
                    this.type === ProgressType.ENDURANCE ? 'min' : '';
        return `${this.value} ${unit} (${this.recordedAt[1].toLocaleDateString()})`;
    }
}

export const ProgressModel = getModelForClass(Progress);
