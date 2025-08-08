"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemberService = void 0;
const models_1 = require("../models");
const LibrarySerice_1 = require("./LibrarySerice");
class MemberService extends LibrarySerice_1.LibraryService {
    constructor() {
        super(models_1.MemberModel);
    }
}
exports.MemberService = MemberService;
