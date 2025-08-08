"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionModel = exports.TrueFalseQuestion = exports.MultiChoiceQuestion = exports.QuestionBase = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const questionDificulty_1 = require("../types/questionDificulty");
const mongoose_1 = require("mongoose");
class QuestionBase extends mongoose_1.Document {
}
exports.QuestionBase = QuestionBase;
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", String)
], QuestionBase.prototype, "text", void 0);
__decorate([
    (0, typegoose_1.prop)({ enum: questionDificulty_1.Dificulty, required: true }),
    __metadata("design:type", String)
], QuestionBase.prototype, "dificulty", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: 'Quiz' }),
    __metadata("design:type", Object)
], QuestionBase.prototype, "quiz", void 0);
class MultiChoiceQuestion extends QuestionBase {
}
exports.MultiChoiceQuestion = MultiChoiceQuestion;
__decorate([
    (0, typegoose_1.prop)({ type: () => [String], required: true }),
    __metadata("design:type", Array)
], MultiChoiceQuestion.prototype, "options", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", Number)
], MultiChoiceQuestion.prototype, "correctOptionIndex", void 0);
class TrueFalseQuestion extends QuestionBase {
}
exports.TrueFalseQuestion = TrueFalseQuestion;
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", Number)
], TrueFalseQuestion.prototype, "correctOptionIndex", void 0);
exports.QuestionModel = (0, typegoose_1.getModelForClass)(QuestionBase);
exports.QuestionModel.discriminator("multipleChoice", (0, typegoose_1.getModelForClass)(MultiChoiceQuestion).schema);
exports.QuestionModel.discriminator("trueFalse", (0, typegoose_1.getModelForClass)(TrueFalseQuestion).schema);
