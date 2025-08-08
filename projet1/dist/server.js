"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const customer_routes_1 = __importDefault(require("./routes/customer.routes"));
const deal_routes_1 = __importDefault(require("./routes/deal.routes"));
const activity_routes_1 = __importDefault(require("./routes/activity.routes"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const app = (0, express_1.default)();
const PORT = parseInt(process.env.PORT || '5000');
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ts_with_node_and_mongodb_projects_projet1';
app.use((0, cors_1.default)());
app.use(express_1.default.json());
const connectDB = async () => {
    try {
        await mongoose_1.default.connect(MONGO_URI);
        console.log("MongoDB connected");
    }
    catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};
app.use('/api/customers', customer_routes_1.default);
app.use('/api/deals', deal_routes_1.default);
app.use('/api/activities', activity_routes_1.default);
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});
const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on http://127.0.0.1:${PORT}`);
    });
};
startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});
