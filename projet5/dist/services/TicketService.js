"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketService = void 0;
const models_1 = require("../models");
class TicketService {
    async createTicket(eventId, ticketData) {
        const event = await models_1.EventModel.findById(eventId);
        if (!event)
            throw new Error('Event not found');
        const ticket = await models_1.TicketModel.create({
            ...ticketData,
            event: event._id
        });
        await models_1.EventModel.findByIdAndUpdate(event._id, {
            $push: { tickets: ticket._id },
            $inc: { availableSeats: -1 }
        });
        return ticket;
    }
    async reserveTicket(ticketId) {
        const ticket = await models_1.TicketModel.findByIdAndUpdate(ticketId, { status: models_1.TicketStatus.RESERVED }, { new: true });
        if (!ticket)
            throw new Error('Ticket not found');
        return ticket;
    }
}
exports.TicketService = TicketService;
