"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealService = void 0;
const Deal_1 = require("../models/Deal");
const BaseService_1 = require("./BaseService");
class DealService extends BaseService_1.BaseService {
    constructor() {
        super(Deal_1.Deal);
    }
}
exports.DealService = DealService;
