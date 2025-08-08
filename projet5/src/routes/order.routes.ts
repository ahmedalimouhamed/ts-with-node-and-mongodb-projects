import express, {Router, Request, Response} from 'express';
import {OrderService} from '../services/OrderService';
import {Order} from '../models';

const router = Router();
const orderService = new OrderService();

router.post('/', async(req: Request, res: Response): Promise<void> => {
    try{
        const order = await orderService.createOrder(req.body);
        res.status(201).json(order);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to create order'});
    }
});

router.get('/', async(req: Request, res: Response): Promise<void> => {
    try{
        const orders = await orderService.getOrders();
        res.json(orders);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to get orders'});
    }
});

router.get('/:id', async(req: Request, res: Response): Promise<void> => {
    try{
        const {id} = req.params;
        const order = await orderService.getOrderById(id);
        res.json(order);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to get order'});
    }
});

router.put('/:id', async(req: Request, res: Response): Promise<void> => {
    try{
        const {id} = req.params;
        const order = await orderService.updateOrder(id, req.body);
        res.json(order);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to update order'});
    }
});

router.delete('/:id', async(req: Request, res: Response): Promise<void> => {
    try{
        const {id} = req.params;
        const order = await orderService.deleteOrder(id);
        res.json(order);
    }catch(error){
        console.error(error);
        res.status(500).json({error: 'Failed to delete order'});
    }
});

export default router;