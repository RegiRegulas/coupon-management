import { Cart, CouponInput, UserContext } from "../types";
export declare const listCoupons: () => import("../types").Coupon[];
export declare const createCoupon: (input: CouponInput) => import("../types").Coupon;
export declare const findBestCoupon: (user: UserContext, cart: Cart) => {
    coupon: import("../types").Coupon;
    discount: number;
} | null;
export declare const redeemCoupon: (code: string, user: UserContext, cart: Cart) => {
    coupon: import("../types").Coupon;
    discountAmount: number;
    cartValue: number;
};
//# sourceMappingURL=couponService.d.ts.map