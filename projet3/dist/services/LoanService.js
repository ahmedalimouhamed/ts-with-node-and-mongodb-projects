"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanService = void 0;
const models_1 = require("../models");
const LibrarySerice_1 = require("./LibrarySerice");
class LoanService extends LibrarySerice_1.LibraryService {
    constructor() {
        super(models_1.LoanModel);
    }
}
exports.LoanService = LoanService;
