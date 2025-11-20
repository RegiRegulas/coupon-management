"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = void 0;
const express_1 = __importDefault(require("express"));
const couponRoutes_1 = __importDefault(require("./routes/couponRoutes"));
const bestCouponRoutes_1 = __importDefault(require("./routes/bestCouponRoutes"));
const initSeeds_1 = require("./seed/initSeeds");
const AppError_1 = require("./errors/AppError");
const createApp = () => {
    const app = (0, express_1.default)();
    app.use(express_1.default.json());
    (0, initSeeds_1.initSeeds)();
    app.get("/health", (_req, res) => {
        res.json({ status: "ok", assignment: "Coupon Management" });
    });
    app.use("/api/coupons", couponRoutes_1.default);
    app.use("/api/best-coupon", bestCouponRoutes_1.default);
    app.use((err, _req, res, _next) => {
        if (err instanceof AppError_1.AppError) {
            return res.status(err.statusCode).json({ message: err.message });
        }
        console.error(err);
        res.status(500).json({ message: err.message || "Unexpected error" });
    });
    return app;
};
exports.createApp = createApp;
//# sourceMappingURL=app.js.map