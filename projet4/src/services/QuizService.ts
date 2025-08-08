import {Quiz, QuizModel} from "../models";
import {QuestionModel} from "../models";

export class QuizService<T extends Quiz>{
    async createQuiz(title: string, questionIds: string[]): Promise<T>{
        const quiz = await QuizModel.create({title, questions: questionIds});
        return quiz as T;
    }

    async getQuizWithQuestions(quizId: string): Promise<T | null>{
        return QuizModel.findById(quizId).populate('questions') as unknown as T;
    }
}