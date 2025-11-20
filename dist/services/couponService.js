"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redeemCoupon = exports.findBestCoupon = exports.createCoupon = exports.listCoupons = void 0;
const couponStore_1 = require("../store/couponStore");
const eligibilityService_1 = require("./eligibilityService");
const AppError_1 = require("../errors/AppError");
const listCoupons = () => couponStore_1.couponStore.list();
exports.listCoupons = listCoupons;
const createCoupon = (input) => {
    return couponStore_1.couponStore.upsert(input);
};
exports.createCoupon = createCoupon;
const findBestCoupon = (user, cart) => {
    const result = (0, eligibilityService_1.selectBestCoupon)(couponStore_1.couponStore.list(), user, cart, (code, userId) => couponStore_1.couponStore.getUsageCount(code, userId));
    if (!result) {
        return null;
    }
    return result;
};
exports.findBestCoupon = findBestCoupon;
const redeemCoupon = (code, user, cart) => {
    const coupon = couponStore_1.couponStore.get(code);
    if (!coupon) {
        throw new AppError_1.AppError(404, `Coupon ${code} not found`);
    }
    couponStore_1.couponStore.recordUsage(code, user);
    const discountAmount = (0, eligibilityService_1.calculateDiscountAmount)(coupon, cart);
    return { coupon, discountAmount, cartValue: (0, eligibilityService_1.computeCartValue)(cart) };
};
exports.redeemCoupon = redeemCoupon;
//# sourceMappingURL=couponService.js.map