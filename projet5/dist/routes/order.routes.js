"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const OrderService_1 = require("../services/OrderService");
const router = (0, express_1.Router)();
const orderService = new OrderService_1.OrderService();
router.post('/', async (req, res) => {
    try {
        const order = await orderService.createOrder(req.body);
        res.status(201).json(order);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create order' });
    }
});
router.get('/', async (req, res) => {
    try {
        const orders = await orderService.getOrders();
        res.json(orders);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to get orders' });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const order = await orderService.getOrderById(id);
        res.json(order);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to get order' });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const order = await orderService.updateOrder(id, req.body);
        res.json(order);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update order' });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const order = await orderService.deleteOrder(id);
        res.json(order);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete order' });
    }
});
exports.default = router;
