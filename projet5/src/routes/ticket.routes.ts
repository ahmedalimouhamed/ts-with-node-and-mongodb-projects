import express, {Router, Request, Response} from 'express';
import {TicketService} from '../services/TicketService';
import {InventoryService} from '../services/InventoryService';

const router = Router();
const ticketService = new TicketService();
const inventoryService = new InventoryService();

router.post('/', async(req: Request, res: Response) : Promise<void> => {
    try{
        const {eventId, type, price, seatPosition} = req.body;
        const ticket = await ticketService.createTicket(eventId, {type, price, seatPosition});
        res.status(201).json(ticket);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to create ticket'});
    }
});

router.get('/availability/:eventId', async(req: Request, res: Response): Promise<void> => {
    try{
        const availability = await inventoryService.getAvailableTicketsByType(req.params.eventId);
        res.json(Object.fromEntries(availability))
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to get ticket availability'});
    }
});

export default router;



