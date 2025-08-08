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
exports.ProgressModel = exports.Progress = exports.ProgressType = void 0;
const typegoose_1 = require("@typegoose/typegoose");
const mongoose_1 = require("mongoose");
var ProgressType;
(function (ProgressType) {
    ProgressType["WEIGHT"] = "weight";
    ProgressType["REPETITION"] = "repetition";
    ProgressType["ENDURANCE"] = "endurance";
    ProgressType["FLEXIBILITY"] = "flexibility";
})(ProgressType || (exports.ProgressType = ProgressType = {}));
class Progress extends mongoose_1.Document {
    formatProgress() {
        const unit = this.type === ProgressType.WEIGHT ? 'kg' :
            this.type === ProgressType.ENDURANCE ? 'min' : '';
        return `${this.value} ${unit} (${this.recordedAt[1].toLocaleDateString()})`;
    }
}
exports.Progress = Progress;
__decorate([
    (0, typegoose_1.prop)({ ref: 'User', required: true }),
    __metadata("design:type", Object)
], Progress.prototype, "user", void 0);
__decorate([
    (0, typegoose_1.prop)({ ref: 'Exercice' }),
    __metadata("design:type", Object)
], Progress.prototype, "exercice", void 0);
__decorate([
    (0, typegoose_1.prop)({ enum: ProgressType, required: true }),
    __metadata("design:type", String)
], Progress.prototype, "type", void 0);
__decorate([
    (0, typegoose_1.prop)({ required: true }),
    __metadata("design:type", Number)
], Progress.prototype, "value", void 0);
__decorate([
    (0, typegoose_1.prop)({ type: () => [Number, Date], required: true }),
    __metadata("design:type", Array)
], Progress.prototype, "recordedAt", void 0);
__decorate([
    (0, typegoose_1.prop)(),
    __metadata("design:type", String)
], Progress.prototype, "notes", void 0);
exports.ProgressModel = (0, typegoose_1.getModelForClass)(Progress);
