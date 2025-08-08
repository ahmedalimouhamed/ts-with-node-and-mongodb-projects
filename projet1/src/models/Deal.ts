import {Schema, model, Document} from 'mongoose';

export enum DealStatus{
    OPEN = 'open',
    WON = 'won',
    LOST = 'lost'
}

export interface IDeal extends Document{
    title: string;
    amount: number;
    status: DealStatus;
    customer: Schema.Types.ObjectId;
}

const DealSchema = new Schema<IDeal>({
    title: {type: String, required: true},
    amount: {type: Number, min: 0},
    status: {type: String, enum: Object.values(DealStatus), default: DealStatus.OPEN},
    customer: {type: Schema.Types.ObjectId, ref: 'Customer'},
});

export const Deal = model<IDeal>('Deal', DealSchema);