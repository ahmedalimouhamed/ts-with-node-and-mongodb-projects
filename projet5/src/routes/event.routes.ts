import express, {Router, Request, Response} from 'express';
import {EventService} from '../services/EventService';
import {Event} from '../models';

const router = Router();
const eventService = new EventService();

router.post('/', async(req: Request, res: Response) : Promise<void> => {
    try{
        const event = await eventService.createEvent(req.body);
        res.status(201).json(event);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to create event'});
    }
});

router.get('/', async(req: Request, res: Response): Promise<void> => {
    try{
        const {filter} = req.query;
        const events = await eventService.getEvents(filter as Partial<Event>);
        res.json(events);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to get events'});
    }
});

router.get('/:id', async(req: Request, res: Response): Promise<void> => {
    try{
        const {id} = req.params;
        const event = await eventService.getEventById(id);
        res.json(event);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to get event'});
    }
});

router.put('/:id', async(req: Request, res: Response): Promise<void> => {
    try{
        const {id} = req.params;
        const event = await eventService.updateEvent(id, req.body);
        res.json(event);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to update event'});
    }
});

router.delete('/:id', async(req: Request, res: Response): Promise<void> => {
    try{
        const {id} = req.params;
        const event = await eventService.deleteEvent(id);
        res.json(event);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to delete event'});
    }
});

export default router;
