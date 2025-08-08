"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseService = void 0;
const NotFoundError_1 = require("../errors/NotFoundError");
class BaseService {
    constructor(model) {
        this.model = model;
    }
    async create(data) {
        return this.model.create(data);
    }
    async findById(id) {
        return this.model.findById(id);
    }
    async findAll(filter = {}) {
        return this.model.find(filter);
    }
    async update(id, data) {
        const updated = await this.model.findByIdAndUpdate(id, data, { new: true });
        if (!updated)
            throw new NotFoundError_1.NotFoundError(`${this.model.modelName} not found`);
        return updated;
    }
    async delete(id) {
        const deleted = await this.model.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError_1.NotFoundError(`${this.model.modelName} not found`);
    }
}
exports.BaseService = BaseService;
