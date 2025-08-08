"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerService = void 0;
const Customer_1 = require("../models/Customer");
const BaseService_1 = require("./BaseService");
class CustomerService extends BaseService_1.BaseService {
    constructor() {
        super(Customer_1.Customer);
    }
    async findByEmail(email) {
        return this.model.findOne({ email }).exec();
    }
}
exports.CustomerService = CustomerService;
