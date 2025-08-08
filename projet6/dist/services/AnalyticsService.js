"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const models_1 = require("../models");
class AnalyticsService {
    async getSeeklyProgress(userId) {
        const result = await models_1.WorkoutModel.aggregate([
            { $match: { user: userId } },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: "$timeSlot.0" } },
                    count: { $sum: 1 }
                }
            }
        ]);
        return result.map((item) => [item._id, item.count]);
    }
}
exports.AnalyticsService = AnalyticsService;
