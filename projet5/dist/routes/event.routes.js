"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const EventService_1 = require("../services/EventService");
const router = (0, express_1.Router)();
const eventService = new EventService_1.EventService();
router.post('/', async (req, res) => {
    try {
        const event = await eventService.createEvent(req.body);
        res.status(201).json(event);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create event' });
    }
});
router.get('/', async (req, res) => {
    try {
        const { filter } = req.query;
        const events = await eventService.getEvents(filter);
        res.json(events);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to get events' });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const event = await eventService.getEventById(id);
        res.json(event);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to get event' });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const event = await eventService.updateEvent(id, req.body);
        res.json(event);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update event' });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const event = await eventService.deleteEvent(id);
        res.json(event);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete event' });
    }
});
exports.default = router;
