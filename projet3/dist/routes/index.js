"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const book_routes_1 = __importDefault(require("./book.routes"));
const member_routes_1 = __importDefault(require("./member.routes"));
const loan_routes_1 = __importDefault(require("./loan.routes"));
const router = express_1.default.Router();
router.use('/api/books', book_routes_1.default);
router.use('/api/members', member_routes_1.default);
router.use('/api/loans', loan_routes_1.default);
exports.default = router;
