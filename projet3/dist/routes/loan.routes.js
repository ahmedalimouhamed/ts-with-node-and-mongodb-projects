"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const LoanService_1 = require("../services/LoanService");
const NotFoundError_1 = require("../errors/NotFoundError");
const router = express_1.default.Router();
const loanService = new LoanService_1.LoanService();
router.get('/', async (req, res, next) => {
    try {
        const loans = await loanService.findAll();
        res.json(loans);
    }
    catch (error) {
        next(error);
    }
});
router.get('/:id', async (req, res, next) => {
    try {
        const loan = await loanService.findById(req.params.id);
        if (!loan) {
            throw new NotFoundError_1.NotFoundError('Loan', req.params.id);
        }
        res.json(loan);
    }
    catch (error) {
        next(error);
    }
});
router.post('/', async (req, res, next) => {
    try {
        const newLoan = await loanService.create(req.body);
        res.status(201).json(newLoan);
    }
    catch (error) {
        next(error);
    }
});
router.put('/:id', async (req, res, next) => {
    try {
        const updatedLoan = await loanService.update(req.params.id, req.body);
        if (!updatedLoan) {
            throw new NotFoundError_1.NotFoundError('Loan', req.params.id);
        }
        res.json(updatedLoan);
    }
    catch (error) {
        next(error);
    }
});
router.delete('/:id', async (req, res, next) => {
    try {
        await loanService.delete(req.params.id);
        res.status(204).json({ message: 'Loan deleted successfully' });
    }
    catch (error) {
        next(error);
    }
});
exports.default = router;
