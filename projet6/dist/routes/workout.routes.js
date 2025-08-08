"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const WorkoutService_1 = require("../services/WorkoutService");
const AnalyticsService_1 = require("../services/AnalyticsService");
const router = (0, express_1.Router)();
const workoutService = new WorkoutService_1.WorkoutService();
const analyticsService = new AnalyticsService_1.AnalyticsService();
router.post('/', async (req, res) => {
    try {
        const { userId, exercisesIds, startTime, endTime } = req.body;
        const timeSlot = [new Date(startTime), new Date(endTime)];
        const workout = await workoutService.createWorkout(userId, exercisesIds, timeSlot);
        res.status(201).json(workout);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create workout' });
    }
});
router.get('/progress/:userId', async (req, res) => {
    try {
        const progress = await analyticsService.getSeeklyProgress(req.params.userId);
        res.status(200).json(progress);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to get progress' });
    }
});
exports.default = router;
