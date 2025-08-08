"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const TicketService_1 = require("../services/TicketService");
const InventoryService_1 = require("../services/InventoryService");
const router = (0, express_1.Router)();
const ticketService = new TicketService_1.TicketService();
const inventoryService = new InventoryService_1.InventoryService();
router.post('/', async (req, res) => {
    try {
        const { eventId, type, price, seatPosition } = req.body;
        const ticket = await ticketService.createTicket(eventId, { type, price, seatPosition });
        res.status(201).json(ticket);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create ticket' });
    }
});
router.get('/availability/:eventId', async (req, res) => {
    try {
        const availability = await inventoryService.getAvailableTicketsByType(req.params.eventId);
        res.json(Object.fromEntries(availability));
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to get ticket availability' });
    }
});
exports.default = router;
