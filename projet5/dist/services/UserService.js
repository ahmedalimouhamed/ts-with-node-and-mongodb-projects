"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const models_1 = require("../models");
class UserService {
    async createUser(userData) {
        const user = await models_1.UserModel.create(userData);
        return user;
    }
    async getUsers() {
        const users = await models_1.UserModel.find();
        return users;
    }
    async getUserById(id) {
        const user = await models_1.UserModel.findById(id);
        if (!user)
            throw new Error('User not found');
        return user;
    }
    async getUserByEmail(email) {
        const user = await models_1.UserModel.findOne({ email });
        if (!user)
            throw new Error('User not found');
        return user;
    }
    async updateUser(id, userData) {
        const user = await models_1.UserModel.findByIdAndUpdate(id, userData, { new: true });
        if (!user)
            throw new Error('User not found');
        return user;
    }
    async deleteUser(id) {
        const user = await models_1.UserModel.findByIdAndDelete(id);
        if (!user)
            throw new Error('User not found');
        return user;
    }
}
exports.UserService = UserService;
