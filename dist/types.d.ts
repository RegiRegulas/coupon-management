export type DiscountType = "FLAT" | "PERCENT";
export interface EligibilityCriteria {
    allowedUserTiers?: string[];
    minLifetimeSpend?: number;
    minOrdersPlaced?: number;
    firstOrderOnly?: boolean;
    allowedCountries?: string[];
    minCartValue?: number;
    applicableCategories?: string[];
    excludedCategories?: string[];
    minItemsCount?: number;
}
export interface Coupon {
    code: string;
    description: string;
    discountType: DiscountType;
    discountValue: number;
    maxDiscountAmount?: number;
    startDate: Date;
    endDate: Date;
    usageLimitPerUser?: number;
    eligibility?: EligibilityCriteria;
}
export interface CouponInput extends Omit<Coupon, "startDate" | "endDate"> {
    startDate: string;
    endDate: string;
}
export interface UserContext {
    userId: string;
    userTier: string;
    country: string;
    lifetimeSpend: number;
    ordersPlaced: number;
    isFirstOrder?: boolean;
}
export interface CartItem {
    productId: string;
    category: string;
    unitPrice: number;
    quantity: number;
}
export interface Cart {
    items: CartItem[];
}
export interface BestCouponResult {
    coupon: Coupon;
    discountAmount: number;
}
//# sourceMappingURL=types.d.ts.map