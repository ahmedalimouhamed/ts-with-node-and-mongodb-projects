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
exports.ExerciceModel = exports.CardioExercice = exports.StrengthExercice = exports.Exercice = exports.BaseExercice = exports.MuscleGroup = exports.ExerciceType = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const mongoose_1 = require("mongoose");
var ExerciceType;
(function (ExerciceType) {
    ExerciceType["CARDIO"] = "cardio";
    ExerciceType["STRENGTH"] = "strength";
    ExerciceType["FLEXIBILITY"] = "flexibility";
})(ExerciceType || (exports.ExerciceType = ExerciceType = {}));
var MuscleGroup;
(function (MuscleGroup) {
    MuscleGroup["CHEST"] = "chest";
    MuscleGroup["BACK"] = "back";
    MuscleGroup["LEGS"] = "legs";
    MuscleGroup["ARMS"] = "arms";
    MuscleGroup["CORE"] = "core";
})(MuscleGroup || (exports.MuscleGroup = MuscleGroup = {}));
class BaseExercice extends mongoose_1.Document {
}
exports.BaseExercice = BaseExercice;
__decorate([
    (0, typegoose_1.prop)({ enum: ExerciceType, required: true }),
    __metadata("design:type", String)
], BaseExercice.prototype, "type", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", String)
], BaseExercice.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: 'User' }),
    __metadata("design:type", Object)
], BaseExercice.prototype, "createdBy", void 0);
class Exercice extends BaseExercice {
}
exports.Exercice = Exercice;
class StrengthExercice extends BaseExercice {
}
exports.StrengthExercice = StrengthExercice;
__decorate([
    (0, typegoose_1.prop)({ type: () => [[Number, Number]], required: true }),
    __metadata("design:type", Array)
], StrengthExercice.prototype, "sets", void 0);
__decorate([
    (0, typegoose_1.prop)({ enum: MuscleGroup }),
    __metadata("design:type", String)
], StrengthExercice.prototype, "muscleGroup", void 0);
class CardioExercice extends BaseExercice {
}
exports.CardioExercice = CardioExercice;
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", Number)
], CardioExercice.prototype, "duration", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", Number)
], CardioExercice.prototype, "distance", void 0);
exports.ExerciceModel = (0, typegoose_1.getModelForClass)(Exercice);
exports.ExerciceModel.discriminator("strength", (0, typegoose_1.getModelForClass)(StrengthExercice).schema);
exports.ExerciceModel.discriminator("cardio", (0, typegoose_1.getModelForClass)(CardioExercice).schema);
