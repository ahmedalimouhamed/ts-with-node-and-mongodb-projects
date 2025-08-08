export type Set = [number, number];

export interface CreateWorkoutDto{
    userId: string;
    exercisesIds: string[];
    startTime: Date;
    endTime: Date;
}