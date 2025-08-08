import {WorkoutModel, Workout} from '../models';
import {ExerciceModel} from '../models';

export class WorkoutService <T extends Workout>{
    async createWorkout(
        userId: string,
        exercisesIds: string[],
        timeSlot?: [Date, Date]
    ): Promise<T>{
        const workout = await WorkoutModel.create({
            user: userId,
            exercises: exercisesIds,
            timeSlot
        });
        return workout as T;
    }

    async logStrengthSet(
        workoutId: string,
        exerciceId: string,
        set: [number, number]
    ){
        await ExerciceModel.findOneAndUpdate(
            { _id: exerciceId, workout: workoutId},
            { $push: { sets: set } }
        );
    }
}