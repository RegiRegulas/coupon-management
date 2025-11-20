"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const schemas_1 = require("../validation/schemas");
const couponService_1 = require("../services/couponService");
const zod_1 = require("zod");
const router = (0, express_1.Router)();
router.get("/", (_req, res) => {
    res.json((0, couponService_1.listCoupons)().map((coupon) => ({
        ...coupon,
        startDate: coupon.startDate.toISOString(),
        endDate: coupon.endDate.toISOString(),
    })));
});
router.post("/", (req, res, next) => {
    try {
        const parsed = schemas_1.couponSchema.parse(req.body);
        const created = (0, couponService_1.createCoupon)(parsed);
        res.status(201).json({
            ...created,
            startDate: created.startDate.toISOString(),
            endDate: created.endDate.toISOString(),
        });
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                message: "Invalid coupon payload",
                issues: error.issues,
            });
        }
        next(error);
    }
});
router.post("/:code/redeem", (req, res, next) => {
    try {
        const { code } = req.params;
        const parsed = schemas_1.redeemSchema.parse(req.body);
        const result = (0, couponService_1.redeemCoupon)(code, parsed.user, parsed.cart);
        res.json({
            coupon: {
                ...result.coupon,
                startDate: result.coupon.startDate.toISOString(),
                endDate: result.coupon.endDate.toISOString(),
            },
            discountAmount: result.discountAmount,
            cartValue: result.cartValue,
        });
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                message: "Invalid redeem payload",
                issues: error.issues,
            });
        }
        next(error);
    }
});
exports.default = router;
//# sourceMappingURL=couponRoutes.js.map