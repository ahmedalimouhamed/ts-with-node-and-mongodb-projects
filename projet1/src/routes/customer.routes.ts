import express from 'express';
import {CustomerService} from '../services/CustomerService';
import {CustomerStatus} from '../models/Customer';

const router = express.Router();
const customerService = new CustomerService();

router.get('/', async (req, res) => {
    try {
        const {status} = req.query;
        const filter = status ? status as CustomerStatus : undefined;
        const customers = await customerService.findAll(filter);
        res.json(customers);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to get customers', details: error.message});
        }
        return res.status(500).json({error: 'Failed to get customers', details: error});
    }
});

router.post('/', async(req, res) => {
    try {
        const {name, email} = req.body;
        if(!name || !email){
            return res.status(400).json({error: 'Name and email are required'})
        }
        const customer = await customerService.create({name, email});
        res.json(customer);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to create customer', details: error.message});
        }
        return res.status(500).json({error: 'Failed to create customer', details: error});
    }
})

router.get('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const customer = await customerService.findById(id);
        if(!customer){
            return res.status(404).json({error: 'Customer not found'})
        }
        res.json(customer);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to get customer', details: error.message});
        }
        return res.status(500).json({error: 'Failed to get customer', details: error});
    }
})

router.put('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const {name, email} = req.body;
        if(!name || !email){
            return res.status(400).json({error: 'Name and email are required'})
        }
        const customer = await customerService.update(id, {name, email});
        if(!customer){
            return res.status(404).json({error: 'Customer not found'})
        }
        res.json(customer);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to update customer', details: error.message});
        }
        return res.status(500).json({error: 'Failed to update customer', details: error});
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const customer = await customerService.delete(id);
        if(!customer){
            return res.status(404).json({error: 'Customer not found'})
        }
        res.json(customer);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to delete customer', details: error.message});
        }
        return res.status(500).json({error: 'Failed to delete customer', details: error});
    }
})

export default router;