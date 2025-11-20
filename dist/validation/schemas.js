"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redeemSchema = exports.bestCouponSchema = exports.userContextSchema = exports.cartSchema = exports.couponSchema = exports.eligibilitySchema = void 0;
const zod_1 = require("zod");
exports.eligibilitySchema = zod_1.z
    .object({
    allowedUserTiers: zod_1.z.array(zod_1.z.string()).min(1).optional(),
    minLifetimeSpend: zod_1.z.number().nonnegative().optional(),
    minOrdersPlaced: zod_1.z.number().int().nonnegative().optional(),
    firstOrderOnly: zod_1.z.boolean().optional(),
    allowedCountries: zod_1.z.array(zod_1.z.string()).min(1).optional(),
    minCartValue: zod_1.z.number().nonnegative().optional(),
    applicableCategories: zod_1.z.array(zod_1.z.string()).min(1).optional(),
    excludedCategories: zod_1.z.array(zod_1.z.string()).min(1).optional(),
    minItemsCount: zod_1.z.number().int().nonnegative().optional(),
})
    .strict();
exports.couponSchema = zod_1.z
    .object({
    code: zod_1.z.string().min(1),
    description: zod_1.z.string().min(1),
    discountType: zod_1.z.enum(["FLAT", "PERCENT"]),
    discountValue: zod_1.z.number().positive(),
    maxDiscountAmount: zod_1.z.number().positive().optional(),
    startDate: zod_1.z.string().datetime(),
    endDate: zod_1.z.string().datetime(),
    usageLimitPerUser: zod_1.z.number().int().positive().optional(),
    eligibility: exports.eligibilitySchema.optional(),
})
    .refine((data) => {
    if (data.discountType === "PERCENT" &&
        data.maxDiscountAmount !== undefined) {
        return data.maxDiscountAmount > 0;
    }
    return true;
}, {
    message: "maxDiscountAmount must be greater than 0 when provided.",
    path: ["maxDiscountAmount"],
});
exports.cartSchema = zod_1.z.object({
    items: zod_1.z
        .array(zod_1.z.object({
        productId: zod_1.z.string().min(1),
        category: zod_1.z.string().min(1),
        unitPrice: zod_1.z.number().nonnegative(),
        quantity: zod_1.z.number().int().positive(),
    }))
        .min(1),
});
exports.userContextSchema = zod_1.z.object({
    userId: zod_1.z.string().min(1),
    userTier: zod_1.z.string().min(1),
    country: zod_1.z.string().min(2),
    lifetimeSpend: zod_1.z.number().nonnegative(),
    ordersPlaced: zod_1.z.number().int().nonnegative(),
    isFirstOrder: zod_1.z.boolean().optional(),
});
exports.bestCouponSchema = zod_1.z.object({
    user: exports.userContextSchema,
    cart: exports.cartSchema,
});
exports.redeemSchema = zod_1.z.object({
    user: exports.userContextSchema,
    cart: exports.cartSchema,
});
//# sourceMappingURL=schemas.js.map