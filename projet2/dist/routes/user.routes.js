"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const UserService_1 = require("../services/UserService");
const NotFoundError_1 = require("../errors/NotFoundError");
const router = express_1.default.Router();
const userService = new UserService_1.UserService();
router.get('/', async (req, res, next) => {
    try {
        const users = await userService.findAll();
        res.json(users);
    }
    catch (error) {
        next(error);
    }
});
router.get('/:id', async (req, res, next) => {
    try {
        const user = await userService.findById(req.params.id);
        if (!user) {
            throw new NotFoundError_1.NotFoundError('User', req.params.id);
        }
        res.json(user);
    }
    catch (err) {
        next(err);
    }
});
router.post('/', async (req, res, next) => {
    try {
        const newUser = await userService.create(req.body);
        res.status(201).json(newUser);
    }
    catch (err) {
        next(err);
    }
});
router.put('/:id', async (req, res, next) => {
    try {
        const updatedUser = await userService.update(req.params.id, req.body);
        if (!updatedUser) {
            throw new NotFoundError_1.NotFoundError('User', req.params.id);
        }
        res.json(updatedUser);
    }
    catch (err) {
        next(err);
    }
});
router.delete('/:id', async (req, res, next) => {
    try {
        await userService.delete(req.params.id);
        res.status(204).send();
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
