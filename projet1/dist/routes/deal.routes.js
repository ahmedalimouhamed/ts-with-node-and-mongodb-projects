"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const DealService_1 = require("../services/DealService");
const Customer_1 = require("../models/Customer");
const router = express_1.default.Router();
const dealService = new DealService_1.DealService();
router.get('/', async (req, res) => {
    try {
        const deals = await dealService.findAll();
        res.json(deals);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to get deals', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to get deals', details: error });
    }
});
router.post('/', async (req, res) => {
    try {
        const { title, amount } = req.body;
        if (!title || !amount) {
            return res.status(400).json({ error: 'Title and amount are required' });
        }
        const deal = await dealService.create({ title, amount });
        res.json(deal);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to create deal', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to create deal', details: error });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deal = await dealService.findById(id);
        if (!deal) {
            return res.status(404).json({ error: 'Deal not found' });
        }
        res.json(deal);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to get deal', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to get deal', details: error });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, amount, status, customer } = req.body;
        if (!title || !amount || !status || !customer) {
            return res.status(400).json({ error: 'Title, amount, status and customer are required' });
        }
        const deal = await dealService.update(id, { title, amount, status, customer });
        if (!deal) {
            return res.status(404).json({ error: 'Deal not found' });
        }
        res.json(deal);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to update deal', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to update deal', details: error });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deal = await dealService.delete(id);
        if (!deal) {
            return res.status(404).json({ error: 'Deal not found' });
        }
        res.json(deal);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to delete deal', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to delete deal', details: error });
    }
});
router.put('/:id/customer', async (req, res) => {
    try {
        const { id } = req.params;
        const { customerId } = req.body;
        if (!customerId) {
            return res.status(400).json({ error: 'Customer ID is required' });
        }
        // Fetch the complete customer document
        const customer = await Customer_1.Customer.findById(customerId);
        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        // Update the deal with customer reference
        const deal = await dealService.update(id, { customer: customerId });
        if (!deal) {
            return res.status(404).json({ error: 'Deal not found' });
        }
        // Add deal to customer's deals array
        customer.deals.push(deal._id);
        await customer.save();
        return res.json(deal);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to update deal or customer', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to update deal or customer', details: error });
    }
});
exports.default = router;
