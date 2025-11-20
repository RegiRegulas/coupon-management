import { Cart, Coupon, UserContext } from "../types";
export declare const computeCartValue: (cart: Cart) => number;
export declare const isCouponEligible: (coupon: Coupon, user: UserContext, cart: Cart, usageCount: number) => boolean;
export declare const calculateDiscountAmount: (coupon: Coupon, cart: Cart) => number;
export declare const selectBestCoupon: (coupons: Coupon[], user: UserContext, cart: Cart, getUsage: (code: string, userId: string) => number) => {
    coupon: Coupon;
    discount: number;
} | undefined;
//# sourceMappingURL=eligibilityService.d.ts.map