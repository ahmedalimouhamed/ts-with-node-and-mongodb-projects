import express, {Application, Request, Response} from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import customerRoutes from './routes/customer.routes';
import dealRoutes from './routes/deal.routes';
import activityRoutes from './routes/activity.routes';
import {config} from 'dotenv';

config();

const app: Application = express();
const PORT: number = parseInt(process.env.PORT || '5000');
const MONGO_URI: string = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ts_with_node_and_mongodb_projects_projet1';

app.use(cors());
app.use(express.json());

const connectDB = async(): Promise<void> => {
    try{
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected");
    }catch(error){
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
}

app.use('/api/customers', customerRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/activities', activityRoutes);

app.get('/api/health', (req: Request, res: Response) => {
    res.json({status: 'OK', timestamp: new Date()})
});

const startServer = async(): Promise<void> => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on http://127.0.0.1:${PORT}`);
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});
