import {WorkoutModel, ExerciceModel, ExerciceType} from '../models';

export class AnalyticsService{
    async getSeeklyProgress(userId: string): Promise<[string, number][]>{
        const result = await WorkoutModel.aggregate([
            {$match: {user: userId}},
            {
                $group: {
                    _id: {$dateToString: {format: '%Y-%m-%d', date: "$timeSlot.0"}},
                    count: {$sum: 1}
                }
            }
        ]);
        return result.map((item) => [item._id, item.count]);
    }
}