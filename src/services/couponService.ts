import { Cart, CouponInput, UserContext } from "../types";
import { couponStore } from "../store/couponStore";
import {
  selectBestCoupon,
  calculateDiscountAmount,
  computeCartValue,
} from "./eligibilityService";
import { AppError } from "../errors/AppError";

export const listCoupons = () => couponStore.list();

export const createCoupon = (input: CouponInput) => {
  return couponStore.upsert(input);
};

export const findBestCoupon = (user: UserContext, cart: Cart) => {
  const result = selectBestCoupon(
    couponStore.list(),
    user,
    cart,
    (code, userId) => couponStore.getUsageCount(code, userId)
  );

  if (!result) {
    return null;
  }

  return result;
};

export const redeemCoupon = (code: string, user: UserContext, cart: Cart) => {
  const coupon = couponStore.get(code);
  if (!coupon) {
    throw new AppError(404, `Coupon ${code} not found`);
  }

  couponStore.recordUsage(code, user);
  const discountAmount = calculateDiscountAmount(coupon, cart);
  return { coupon, discountAmount, cartValue: computeCartValue(cart) };
};

