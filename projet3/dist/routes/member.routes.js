"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const MemberService_1 = require("../services/MemberService");
const NotFoundError_1 = require("../errors/NotFoundError");
const router = express_1.default.Router();
const memberService = new MemberService_1.MemberService();
router.get('/', async (req, res, next) => {
    try {
        const members = await memberService.findAll();
        res.json(members);
    }
    catch (error) {
        next(error);
    }
});
router.get('/:id', async (req, res, next) => {
    try {
        const member = await memberService.findById(req.params.id);
        if (!member) {
            throw new NotFoundError_1.NotFoundError('Member', req.params.id);
        }
        res.json(member);
    }
    catch (error) {
        next(error);
    }
});
router.post('/', async (req, res, next) => {
    try {
        const newMember = await memberService.create(req.body);
        res.status(201).json(newMember);
    }
    catch (error) {
        next(error);
    }
});
router.put('/:id', async (req, res, next) => {
    try {
        const updatedMember = await memberService.update(req.params.id, req.body);
        if (!updatedMember) {
            throw new NotFoundError_1.NotFoundError('Member', req.params.id);
        }
        res.json(updatedMember);
    }
    catch (error) {
        next(error);
    }
});
router.delete('/:id', async (req, res, next) => {
    try {
        await memberService.delete(req.params.id);
        res.status(204).json({ message: 'Member deleted successfully' });
    }
    catch (error) {
        next(error);
    }
});
exports.default = router;
