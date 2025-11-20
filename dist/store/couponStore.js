"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.couponStore = exports.CouponStore = void 0;
const AppError_1 = require("../errors/AppError");
const parseDate = (value) => new Date(value);
class CouponStore {
    coupons = new Map();
    usagePerCoupon = new Map();
    upsert(couponInput) {
        const coupon = {
            ...couponInput,
            startDate: parseDate(couponInput.startDate),
            endDate: parseDate(couponInput.endDate),
        };
        this.coupons.set(coupon.code, coupon);
        return coupon;
    }
    list() {
        return Array.from(this.coupons.values());
    }
    recordUsage(code, user) {
        const coupon = this.coupons.get(code);
        if (!coupon) {
            throw new AppError_1.AppError(404, `Coupon ${code} not found`);
        }
        if (!coupon.usageLimitPerUser) {
            return;
        }
        const userCounts = this.usagePerCoupon.get(code) ?? new Map();
        const current = userCounts.get(user.userId) ?? 0;
        if (current >= coupon.usageLimitPerUser) {
            throw new AppError_1.AppError(400, `Usage limit exceeded for coupon ${code} for this user`);
        }
        userCounts.set(user.userId, current + 1);
        this.usagePerCoupon.set(code, userCounts);
    }
    getUsageCount(code, userId) {
        const userCounts = this.usagePerCoupon.get(code);
        if (!userCounts)
            return 0;
        return userCounts.get(userId) ?? 0;
    }
    get(code) {
        return this.coupons.get(code);
    }
    clear() {
        this.coupons.clear();
        this.usagePerCoupon.clear();
    }
}
exports.CouponStore = CouponStore;
exports.couponStore = new CouponStore();
//# sourceMappingURL=couponStore.js.map