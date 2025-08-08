import {OrderModel, Order} from '../models';

export class OrderService{
    async createOrder(orderData: Partial<Order>): Promise<Order>{
        const order = await OrderModel.create(orderData);
        return order;
    }

    async getOrders(): Promise<Order[]>{
        const orders = await OrderModel.find();
        return orders;
    }

    async getOrderById(id: string): Promise<Order | null>{
        const order = await OrderModel.findById(id);
        if(!order) throw new Error('Order not found');
        return order;
    }

    async updateOrder(id: string, orderData: Partial<Order>): Promise<Order | null>{
        const order = await OrderModel.findByIdAndUpdate(id, orderData, {new: true});
        if(!order) throw new Error('Order not found');
        return order;
    }

    async deleteOrder(id: string): Promise<Order | null>{
        const order = await OrderModel.findByIdAndDelete(id);
        if(!order) throw new Error('Order not found');
        return order;
    }
}
