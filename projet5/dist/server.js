"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = __importDefault(require("./routes"));
const dotenv_1 = require("dotenv");
require("reflect-metadata");
const routes_2 = __importDefault(require("./routes"));
(0, dotenv_1.config)();
console.log("MongoDB URI from env file : ", process.env.MONGODB_URI);
console.log("Port from env file : ", process.env.PORT);
const app = (0, express_1.default)();
const PORT = parseInt(process.env.PORT || '5000');
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ts_with_node_and_mongodb_projects_projet5';
app.use((0, cors_1.default)());
app.use(express_1.default.json());
routes_2.default.use('/api', routes_1.default);
app.use(routes_1.default);
mongoose_1.default.connect(MONGO_URI)
    .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
    .catch((error) => {
    console.error('Failed to connect to MongoDB:', error);
});
