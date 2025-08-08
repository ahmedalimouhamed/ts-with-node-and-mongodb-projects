"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityService = void 0;
const Activity_1 = require("../models/Activity");
const BaseService_1 = require("./BaseService");
class ActivityService extends BaseService_1.BaseService {
    constructor() {
        super(Activity_1.Activity);
    }
}
exports.ActivityService = ActivityService;
