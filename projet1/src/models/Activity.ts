import {Schema, model, Document} from 'mongoose';

type ActivityAction = [string, Date];

export interface IActivity extends Document{
    action: ActivityAction;
    userId: Schema.Types.ObjectId;
}

const ActivitySchema = new Schema<IActivity>({
    action: {type: [String, Date], required: true},
    userId: {type: Schema.Types.ObjectId, ref: 'User'},
});

export const Activity = model<IActivity>('Activity', ActivitySchema);

