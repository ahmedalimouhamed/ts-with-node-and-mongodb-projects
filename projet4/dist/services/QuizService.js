"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizService = void 0;
const models_1 = require("../models");
class QuizService {
    async createQuiz(title, questionIds) {
        const quiz = await models_1.QuizModel.create({ title, questions: questionIds });
        return quiz;
    }
    async getQuizWithQuestions(quizId) {
        return models_1.QuizModel.findById(quizId).populate('questions');
    }
}
exports.QuizService = QuizService;
