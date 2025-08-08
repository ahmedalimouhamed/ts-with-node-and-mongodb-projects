"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const QuizService_1 = require("../services/QuizService");
const ScoringService_1 = require("../services/ScoringService");
const router = (0, express_1.Router)();
const quizService = new QuizService_1.QuizService();
const scoringService = new ScoringService_1.ScoringService();
router.post('/', async (req, res) => {
    try {
        const { title, questionIds } = req.body;
        const quiz = await quizService.createQuiz(title, questionIds);
        res.status(201).json(quiz);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error });
    }
});
router.post('/:id/submit', async (req, res) => {
    try {
        const quiz = await quizService.getQuizWithQuestions(req.params.id);
        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }
        const [score, total, percentage] = scoringService.calculateScore(req.body.answers, quiz.questions);
        res.status(200).json({ score, total, percentage });
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error });
    }
});
exports.default = router;
