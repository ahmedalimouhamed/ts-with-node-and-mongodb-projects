export class ScoringService{
    calculateScore(
        answers: Record<string, string | boolean>,
        questions: any[]
    ): [number, number, number]{
        const total = questions.length;
        let score = 0;
        
        questions.forEach(q => {
            if(q.__t == 'multipleChoice' && answers[q._id] === q.options[q.correctOptionIndex]){
                score++;
            }else if(q.__t === 'trueFalse' && answers[q._id] === q.correctAnswers){
                score++;
            }
        });

        return [score, total, Math.round((score / total) * 100)];
    }
}