"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScoringService = void 0;
class ScoringService {
    calculateScore(answers, questions) {
        const total = questions.length;
        let score = 0;
        questions.forEach(q => {
            if (q.__t == 'multipleChoice' && answers[q._id] === q.options[q.correctOptionIndex]) {
                score++;
            }
            else if (q.__t === 'trueFalse' && answers[q._id] === q.correctAnswers) {
                score++;
            }
        });
        return [score, total, Math.round((score / total) * 100)];
    }
}
exports.ScoringService = ScoringService;
