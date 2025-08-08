import 'reflect-metadata';
import express from 'express';
import mongoose from 'mongoose';
import {config} from 'dotenv';
import routes from './routes';

config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ts_with_node_and_mongodb_projects_projet4')
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(process.env.PORT || 5000, () => {
            console.log('Server is running on port 5000');
        });
    })
    .catch((error) => {
        console.error('Failed to connect to MongoDB:', error);
    });

app.use('/api', routes);

export default app;