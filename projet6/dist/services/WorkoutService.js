"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutService = void 0;
const models_1 = require("../models");
const models_2 = require("../models");
class WorkoutService {
    async createWorkout(userId, exercisesIds, timeSlot) {
        const workout = await models_1.WorkoutModel.create({
            user: userId,
            exercises: exercisesIds,
            timeSlot
        });
        return workout;
    }
    async logStrengthSet(workoutId, exerciceId, set) {
        await models_2.ExerciceModel.findOneAndUpdate({ _id: exerciceId, workout: workoutId }, { $push: { sets: set } });
    }
}
exports.WorkoutService = WorkoutService;
