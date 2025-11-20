import { Cart, Coupon, EligibilityCriteria, UserContext } from "../types";

export const computeCartValue = (cart: Cart): number =>
  cart.items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);

const computeItemsCount = (cart: Cart): number =>
  cart.items.reduce((total, item) => total + item.quantity, 0);

const hasCategory = (cart: Cart, categories: string[]): boolean => {
  return cart.items.some((item) => categories.includes(item.category));
};

const hasExcludedCategory = (cart: Cart, categories: string[]): boolean => {
  return cart.items.some((item) => categories.includes(item.category));
};

const meetsUserCriteria = (
  eligibility: EligibilityCriteria,
  user: UserContext
): boolean => {
  if (eligibility.allowedUserTiers) {
    if (!eligibility.allowedUserTiers.includes(user.userTier)) {
      return false;
    }
  }

  if (
    eligibility.allowedCountries &&
    !eligibility.allowedCountries.includes(user.country)
  ) {
    return false;
  }

  if (
    typeof eligibility.minLifetimeSpend === "number" &&
    user.lifetimeSpend < eligibility.minLifetimeSpend
  ) {
    return false;
  }

  if (
    typeof eligibility.minOrdersPlaced === "number" &&
    user.ordersPlaced < eligibility.minOrdersPlaced
  ) {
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

const meetsCartCriteria = (eligibility: EligibilityCriteria, cart: Cart) => {
  const value = computeCartValue(cart);
  const itemCount = computeItemsCount(cart);

  if (
    typeof eligibility.minCartValue === "number" &&
    value < eligibility.minCartValue
  ) {
    return false;
  }

  if (
    typeof eligibility.minItemsCount === "number" &&
    itemCount < eligibility.minItemsCount
  ) {
    return false;
  }

  if (
    eligibility.applicableCategories &&
    !hasCategory(cart, eligibility.applicableCategories)
  ) {
    return false;
  }

  if (
    eligibility.excludedCategories &&
    hasExcludedCategory(cart, eligibility.excludedCategories)
  ) {
    return false;
  }

  return true;
};

export const isCouponEligible = (
  coupon: Coupon,
  user: UserContext,
  cart: Cart,
  usageCount: number
): boolean => {
  const now = new Date();
  if (now < coupon.startDate || now > coupon.endDate) {
    return false;
  }

  if (
    coupon.usageLimitPerUser !== undefined &&
    usageCount >= coupon.usageLimitPerUser
  ) {
    return false;
  }

  if (!coupon.eligibility) {
    return true;
  }

  return (
    meetsUserCriteria(coupon.eligibility, user) &&
    meetsCartCriteria(coupon.eligibility, cart)
  );
};

export const calculateDiscountAmount = (coupon: Coupon, cart: Cart): number => {
  const value = computeCartValue(cart);
  if (coupon.discountType === "FLAT") {
    return Math.min(coupon.discountValue, value);
  }

  const percent = (coupon.discountValue / 100) * value;
  if (coupon.maxDiscountAmount !== undefined) {
    return Math.min(percent, coupon.maxDiscountAmount);
  }

  return percent;
};

export const selectBestCoupon = (
  coupons: Coupon[],
  user: UserContext,
  cart: Cart,
  getUsage: (code: string, userId: string) => number
) => {
  const eligible = coupons
    .map((coupon) => {
      const usage = getUsage(coupon.code, user.userId);
      const isEligible = isCouponEligible(coupon, user, cart, usage);
      if (!isEligible) return null;
      const discount = calculateDiscountAmount(coupon, cart);
      return { coupon, discount };
    })
    .filter((item): item is { coupon: Coupon; discount: number } => !!item);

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

