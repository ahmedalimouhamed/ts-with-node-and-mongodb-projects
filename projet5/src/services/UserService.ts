import {UserModel, User} from '../models';

export class UserService{
    async createUser(userData: Partial<User>): Promise<User>{
        const user = await UserModel.create(userData);
        return user;
    }

    async getUsers(): Promise<User[]>{
        const users = await UserModel.find();
        return users;
    }

    async getUserById(id: string): Promise<User | null>{
        const user = await UserModel.findById(id);
        if(!user) throw new Error('User not found');
        return user;
    }

    async getUserByEmail(email: string): Promise<User | null>{
        const user = await UserModel.findOne({email});
        if(!user) throw new Error('User not found');
        return user;
    }

    async updateUser(id: string, userData: Partial<User>): Promise<User | null>{
        const user = await UserModel.findByIdAndUpdate(id, userData, {new: true});
        if(!user) throw new Error('User not found');
        return user;
    }

    async deleteUser(id: string): Promise<User | null>{
        const user = await UserModel.findByIdAndDelete(id);
        if(!user) throw new Error('User not found');
        return user;
    }
}