"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const RoomService_1 = require("../services/RoomService");
const NotFoundError_1 = require("../errors/NotFoundError");
const router = express_1.default.Router();
const roomService = new RoomService_1.RoomService();
router.get('/', async (req, res, next) => {
    try {
        const rooms = await roomService.findAll();
        res.json(rooms);
    }
    catch (error) {
        next(error);
    }
});
router.get('/:id', async (req, res, next) => {
    try {
        const room = await roomService.findById(req.params.id);
        if (!room) {
            throw new NotFoundError_1.NotFoundError('Room', req.params.id);
        }
        res.json(room);
    }
    catch (err) {
        next(err);
    }
});
router.post('/', async (req, res, next) => {
    try {
        const newRoom = await roomService.create(req.body);
        res.status(201).json(newRoom);
    }
    catch (err) {
        next(err);
    }
});
router.put('/:id', async (req, res, next) => {
    try {
        const updatedRoom = await roomService.update(req.params.id, req.body);
        if (!updatedRoom) {
            throw new NotFoundError_1.NotFoundError('Room', req.params.id);
        }
        res.json(updatedRoom);
    }
    catch (err) {
        next(err);
    }
});
router.delete('/:id', async (req, res, next) => {
    try {
        await roomService.delete(req.params.id);
        res.status(204).send();
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
