export type Question = {
    type: 'multiplechoice',
    text: string,
    options: string[],
    correctOptionIndex: number
} | {
    type: 'truefalse',
    text: string,
    correctOptionIndex: number
}

export type QuizResult = [number, number, number];