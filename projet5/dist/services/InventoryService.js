"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryService = void 0;
const models_1 = require("../models");
class InventoryService {
    async getAvailableTicketsByType(eventId) {
        const result = await models_1.TicketModel.aggregate([
            { $match: { event: eventId, status: 'available' } },
            { $group: { _id: '$type', count: { $sum: 1 } } }
        ]);
        return result.map(r => [r._id, r.count]);
    }
}
exports.InventoryService = InventoryService;
