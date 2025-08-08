"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const models_1 = require("../models");
class OrderService {
    async createOrder(orderData) {
        const order = await models_1.OrderModel.create(orderData);
        return order;
    }
    async getOrders() {
        const orders = await models_1.OrderModel.find();
        return orders;
    }
    async getOrderById(id) {
        const order = await models_1.OrderModel.findById(id);
        if (!order)
            throw new Error('Order not found');
        return order;
    }
    async updateOrder(id, orderData) {
        const order = await models_1.OrderModel.findByIdAndUpdate(id, orderData, { new: true });
        if (!order)
            throw new Error('Order not found');
        return order;
    }
    async deleteOrder(id) {
        const order = await models_1.OrderModel.findByIdAndDelete(id);
        if (!order)
            throw new Error('Order not found');
        return order;
    }
}
exports.OrderService = OrderService;
