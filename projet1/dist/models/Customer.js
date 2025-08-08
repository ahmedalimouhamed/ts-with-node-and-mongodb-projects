"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = exports.CustomerStatus = void 0;
const mongoose_1 = require("mongoose");
var CustomerStatus;
(function (CustomerStatus) {
    CustomerStatus["ACTIVE"] = "active";
    CustomerStatus["INACTIVE"] = "inactive";
    CustomerStatus["LEAD"] = "lead";
})(CustomerStatus || (exports.CustomerStatus = CustomerStatus = {}));
const CustomerSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true },
    status: { type: String, enum: Object.values(CustomerStatus), default: CustomerStatus.LEAD },
    deals: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Deal' }]
});
exports.Customer = (0, mongoose_1.model)('Customer', CustomerSchema);
