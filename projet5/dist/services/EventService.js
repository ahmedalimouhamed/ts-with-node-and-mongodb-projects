"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const models_1 = require("../models");
class EventService {
    async createEvent(eventData) {
        const event = await models_1.EventModel.create(eventData);
        return event;
    }
    async getEvents(filter) {
        if (!filter)
            return await models_1.EventModel.find();
        const events = await models_1.EventModel.find(filter);
        return events;
    }
    async getEventById(id) {
        const event = await models_1.EventModel.findById(id);
        return event;
    }
    async updateEvent(id, eventData) {
        const event = await models_1.EventModel.findByIdAndUpdate(id, eventData, { new: true });
        return event;
    }
    async deleteEvent(id) {
        const event = await models_1.EventModel.findByIdAndDelete(id);
        return event;
    }
}
exports.EventService = EventService;
