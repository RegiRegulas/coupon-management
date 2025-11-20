"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const schemas_1 = require("../validation/schemas");
const couponService_1 = require("../services/couponService");
const zod_1 = require("zod");
const router = (0, express_1.Router)();
router.post("/", (req, res, next) => {
    try {
        const parsed = schemas_1.bestCouponSchema.parse(req.body);
        const result = (0, couponService_1.findBestCoupon)(parsed.user, parsed.cart);
        if (!result) {
            return res.json({ coupon: null, discountAmount: 0 });
        }
        res.json({
            coupon: {
                ...result.coupon,
                startDate: result.coupon.startDate.toISOString(),
                endDate: result.coupon.endDate.toISOString(),
            },
            discountAmount: result.discount,
        });
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return res
                .status(400)
                .json({ message: "Invalid request payload", issues: error.issues });
        }
        next(error);
    }
});
exports.default = router;
//# sourceMappingURL=bestCouponRoutes.js.map