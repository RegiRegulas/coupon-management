"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectBestCoupon = exports.calculateDiscountAmount = exports.isCouponEligible = exports.computeCartValue = void 0;
const computeCartValue = (cart) => cart.items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
exports.computeCartValue = computeCartValue;
const computeItemsCount = (cart) => cart.items.reduce((total, item) => total + item.quantity, 0);
const hasCategory = (cart, categories) => {
    return cart.items.some((item) => categories.includes(item.category));
};
const hasExcludedCategory = (cart, categories) => {
    return cart.items.some((item) => categories.includes(item.category));
};
const meetsUserCriteria = (eligibility, user) => {
    if (eligibility.allowedUserTiers) {
        if (!eligibility.allowedUserTiers.includes(user.userTier)) {
            return false;
        }
    }
    if (eligibility.allowedCountries &&
        !eligibility.allowedCountries.includes(user.country)) {
        return false;
    }
    if (typeof eligibility.minLifetimeSpend === "number" &&
        user.lifetimeSpend < eligibility.minLifetimeSpend) {
        return false;
    }
    if (typeof eligibility.minOrdersPlaced === "number" &&
        user.ordersPlaced < eligibility.minOrdersPlaced) {
        return false;
    }
    if (eligibility.firstOrderOnly && user.ordersPlaced > 0) {
        return false;
    }
    if (eligibility.firstOrderOnly && user.isFirstOrder === false) {
        return false;
    }
    return true;
};
const meetsCartCriteria = (eligibility, cart) => {
    const value = (0, exports.computeCartValue)(cart);
    const itemCount = computeItemsCount(cart);
    if (typeof eligibility.minCartValue === "number" &&
        value < eligibility.minCartValue) {
        return false;
    }
    if (typeof eligibility.minItemsCount === "number" &&
        itemCount < eligibility.minItemsCount) {
        return false;
    }
    if (eligibility.applicableCategories &&
        !hasCategory(cart, eligibility.applicableCategories)) {
        return false;
    }
    if (eligibility.excludedCategories &&
        hasExcludedCategory(cart, eligibility.excludedCategories)) {
        return false;
    }
    return true;
};
const isCouponEligible = (coupon, user, cart, usageCount) => {
    const now = new Date();
    if (now < coupon.startDate || now > coupon.endDate) {
        return false;
    }
    if (coupon.usageLimitPerUser !== undefined &&
        usageCount >= coupon.usageLimitPerUser) {
        return false;
    }
    if (!coupon.eligibility) {
        return true;
    }
    return (meetsUserCriteria(coupon.eligibility, user) &&
        meetsCartCriteria(coupon.eligibility, cart));
};
exports.isCouponEligible = isCouponEligible;
const calculateDiscountAmount = (coupon, cart) => {
    const value = (0, exports.computeCartValue)(cart);
    if (coupon.discountType === "FLAT") {
        return Math.min(coupon.discountValue, value);
    }
    const percent = (coupon.discountValue / 100) * value;
    if (coupon.maxDiscountAmount !== undefined) {
        return Math.min(percent, coupon.maxDiscountAmount);
    }
    return percent;
};
exports.calculateDiscountAmount = calculateDiscountAmount;
const selectBestCoupon = (coupons, user, cart, getUsage) => {
    const eligible = coupons
        .map((coupon) => {
        const usage = getUsage(coupon.code, user.userId);
        const isEligible = (0, exports.isCouponEligible)(coupon, user, cart, usage);
        if (!isEligible)
            return null;
        const discount = (0, exports.calculateDiscountAmount)(coupon, cart);
        return { coupon, discount };
    })
        .filter((item) => !!item);
    return eligible.sort((a, b) => {
        if (b.discount !== a.discount) {
            return b.discount - a.discount;
        }
        if (a.coupon.endDate.getTime() !== b.coupon.endDate.getTime()) {
            return a.coupon.endDate.getTime() - b.coupon.endDate.getTime();
        }
        return a.coupon.code.localeCompare(b.coupon.code);
    })[0];
};
exports.selectBestCoupon = selectBestCoupon;
//# sourceMappingURL=eligibilityService.js.map