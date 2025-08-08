import express from 'express';
import {ActivityService} from '../services/ActivityService';

const router = express.Router();
const activityService = new ActivityService();

router.get('/', async (req, res) => {
    try {
        const activities = await activityService.findAll();
        res.json(activities);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to get activities', details: error.message});
        }
        return res.status(500).json({error: 'Failed to get activities', details: error});
    }
});

router.post('/', async(req, res) => {
    try {
        const {action, userId} = req.body;
        if(!action || !userId){
            return res.status(400).json({error: 'Action and user_id are required'})
        }
        const activity = await activityService.create({action, userId});
        res.json(activity);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to create activity', details: error.message});
        }
        return res.status(500).json({error: 'Failed to create activity', details: error});
    }
})

router.get('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const activity = await activityService.findById(id);
        if(!activity){
            return res.status(404).json({error: 'Activity not found'})
        }
        res.json(activity);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to get activity', details: error.message});
        }
        return res.status(500).json({error: 'Failed to get activity', details: error});
    }
})

router.put('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const {action, userId} = req.body;
        if(!action || !userId){
            return res.status(400).json({error: 'Action and user_id are required'})
        }
        const activity = await activityService.update(id, {action, userId});
        if(!activity){
            return res.status(404).json({error: 'Activity not found'})
        }
        res.json(activity);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to update activity', details: error.message});
        }
        return res.status(500).json({error: 'Failed to update activity', details: error});
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const activity = await activityService.delete(id);
        if(!activity){
            return res.status(404).json({error: 'Activity not found'})
        }
        res.json(activity);
    } catch (error: Error | unknown) {
        if(error instanceof Error){
            return res.status(500).json({error: 'Failed to delete activity', details: error.message});
        }
        return res.status(500).json({error: 'Failed to delete activity', details: error});
    }
})

export default router;