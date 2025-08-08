"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const ReviewService_1 = require("../services/ReviewService");
const NotFoundError_1 = require("../errors/NotFoundError");
const router = express_1.default.Router();
const reviewService = new ReviewService_1.ReviewService();
router.get('/', async (req, res, next) => {
    try {
        const reviews = await reviewService.findAll();
        res.json(reviews);
    }
    catch (error) {
        next(error);
    }
});
router.post('/', async (req, res, next) => {
    try {
        const newReview = await reviewService.create(req.body);
        res.status(201).json(newReview);
    }
    catch (err) {
        next(err);
    }
});
router.get('/:id', async (req, res, next) => {
    try {
        const review = await reviewService.findById(req.params.id);
        if (!review) {
            throw new NotFoundError_1.NotFoundError('Review', req.params.id);
        }
        res.json(review);
    }
    catch (err) {
        next(err);
    }
});
router.put('/:id', async (req, res, next) => {
    try {
        const updatedReview = await reviewService.update(req.params.id, req.body);
        if (!updatedReview) {
            throw new NotFoundError_1.NotFoundError('Review', req.params.id);
        }
        res.json(updatedReview);
    }
    catch (err) {
        next(err);
    }
});
router.delete('/:id', async (req, res, next) => {
    try {
        await reviewService.delete(req.params.id);
        res.status(204).send();
    }
    catch (err) {
        next(err);
    }
});
