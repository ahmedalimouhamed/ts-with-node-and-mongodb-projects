import express, {Application} from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import routes from './routes';
import {config} from 'dotenv';
import 'reflect-metadata';
import router from './routes';

config();

console.log("MongoDB URI from env file : ",process.env.MONGODB_URI);
console.log("Port from env file : ",process.env.PORT);

const app: Application = express();
const PORT: number = parseInt(process.env.PORT || '5000');
const MONGO_URI: string = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ts_with_node_and_mongodb_projects_projet5';

app.use(cors());
app.use(express.json());
router.use('/api', routes);
app.use(routes);

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Failed to connect to MongoDB:', error);
    });
