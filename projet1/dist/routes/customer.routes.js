"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const CustomerService_1 = require("../services/CustomerService");
const router = express_1.default.Router();
const customerService = new CustomerService_1.CustomerService();
router.get('/', async (req, res) => {
    try {
        const { status } = req.query;
        const filter = status ? status : undefined;
        const customers = await customerService.findAll(filter);
        res.json(customers);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to get customers', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to get customers', details: error });
    }
});
router.post('/', async (req, res) => {
    try {
        const { name, email } = req.body;
        if (!name || !email) {
            return res.status(400).json({ error: 'Name and email are required' });
        }
        const customer = await customerService.create({ name, email });
        res.json(customer);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to create customer', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to create customer', details: error });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const customer = await customerService.findById(id);
        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json(customer);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to get customer', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to get customer', details: error });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        if (!name || !email) {
            return res.status(400).json({ error: 'Name and email are required' });
        }
        const customer = await customerService.update(id, { name, email });
        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json(customer);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to update customer', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to update customer', details: error });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const customer = await customerService.delete(id);
        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json(customer);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(500).json({ error: 'Failed to delete customer', details: error.message });
        }
        return res.status(500).json({ error: 'Failed to delete customer', details: error });
    }
});
exports.default = router;
