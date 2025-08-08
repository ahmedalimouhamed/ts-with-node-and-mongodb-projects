"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Deal = exports.DealStatus = void 0;
const mongoose_1 = require("mongoose");
var DealStatus;
(function (DealStatus) {
    DealStatus["OPEN"] = "open";
    DealStatus["WON"] = "won";
    DealStatus["LOST"] = "lost";
})(DealStatus || (exports.DealStatus = DealStatus = {}));
const DealSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    amount: { type: Number, min: 0 },
    status: { type: String, enum: Object.values(DealStatus), default: DealStatus.OPEN },
    customer: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Customer' },
});
exports.Deal = (0, mongoose_1.model)('Deal', DealSchema);
