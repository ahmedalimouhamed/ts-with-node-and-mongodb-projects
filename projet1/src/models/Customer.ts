import {Schema, model, Document} from "mongoose";

export enum CustomerStatus{
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    LEAD = 'lead'
}

export interface ICustomer extends Document{
    name: string;
    email: string;
    status: CustomerStatus;
    deals: Schema.Types.ObjectId[]
}

const CustomerSchema = new Schema<ICustomer>({
    name: {type: String, required: true},
    email: {type: String, unique: true},
    status: {type: String, enum: Object.values(CustomerStatus), default: CustomerStatus.LEAD},
    deals: [{type: Schema.Types.ObjectId, ref: 'Deal'}]
});

export const Customer = model<ICustomer>('Customer', CustomerSchema);