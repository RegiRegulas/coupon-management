import { Coupon, CouponInput, UserContext } from "../types";
export declare class CouponStore {
    private coupons;
    private usagePerCoupon;
    upsert(couponInput: CouponInput): Coupon;
    list(): Coupon[];
    recordUsage(code: string, user: UserContext): void;
    getUsageCount(code: string, userId: string): number;
    get(code: string): Coupon | undefined;
    clear(): void;
}
export declare const couponStore: CouponStore;
//# sourceMappingURL=couponStore.d.ts.map