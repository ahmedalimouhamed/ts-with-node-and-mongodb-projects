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
exports.UserModel = exports.User = exports.FitnessLevel = exports.UserRole = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const mongoose_1 = require("mongoose");
var UserRole;
(function (UserRole) {
    UserRole["TRAINEE"] = "trainee";
    UserRole["TRAINER"] = "trainer";
    UserRole["ADMIN"] = "admin";
})(UserRole || (exports.UserRole = UserRole = {}));
var FitnessLevel;
(function (FitnessLevel) {
    FitnessLevel["BEGINNER"] = "beginner";
    FitnessLevel["INTERMEDIATE"] = "intermediate";
    FitnessLevel["ADVANCED"] = "advanced";
})(FitnessLevel || (exports.FitnessLevel = FitnessLevel = {}));
class User extends mongoose_1.Document {
    updateFitnessLevel() {
        const progressCount = this.progressRecords.length;
        this.fitnessLevel = progressCount > 20
            ? FitnessLevel.ADVANCED
            : progressCount > 10
                ? FitnessLevel.INTERMEDIATE
                : FitnessLevel.BEGINNER;
    }
}
exports.User = User;
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true, select: false }),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, typegoose_1.prop)({ enum: UserRole, required: true, default: UserRole.TRAINEE }),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
__decorate([
    (0, typegoose_1.prop)({ enum: FitnessLevel, required: true, default: FitnessLevel.BEGINNER }),
    __metadata("design:type", String)
], User.prototype, "fitnessLevel", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: () => [Number], default: [] }),
    __metadata("design:type", Object)
], User.prototype, "bodyMeasurements", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: 'Progress' }),
    __metadata("design:type", Array)
], User.prototype, "progressRecords", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: 'Workout' }),
    __metadata("design:type", Array)
], User.prototype, "workouts", void 0);
exports.UserModel = (0, typegoose_1.getModelForClass)(User);
