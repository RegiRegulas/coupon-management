import { couponStore } from "../store/couponStore";
import { CouponInput } from "../types";

let initialised = false;

const coupons: CouponInput[] = [
  {
    code: "WELCOME100",
    description: "₹100 off for new customers",
    discountType: "FLAT",
    discountValue: 100,
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    usageLimitPerUser: 1,
    eligibility: {
      allowedUserTiers: ["NEW"],
      firstOrderOnly: true,
      minCartValue: 500,
    },
  },
  {
    code: "FESTIVE10",
    description: "10% off capped at ₹300",
    discountType: "PERCENT",
    discountValue: 10,
    maxDiscountAmount: 300,
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    eligibility: {
      minCartValue: 1000,
      applicableCategories: ["electronics", "fashion"],
    },
  },
  {
    code: "GOLD50",
    description: "₹50 off for Gold tier",
    discountType: "FLAT",
    discountValue: 50,
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    eligibility: {
      allowedUserTiers: ["GOLD"],
      minCartValue: 300,
    },
  },
];

export const demoUser = {
  email: "hire-me@anshumat.org",
  password: "HireMe@2025!",
  userId: "demo-hire-me",
  userTier: "REGULAR",
  country: "IN",
  lifetimeSpend: 4500,
  ordersPlaced: 5,
};

export const initSeeds = () => {
  if (initialised) {
    return;
  }

  coupons.forEach((coupon) => {
    couponStore.upsert(coupon);
  });

  initialised = true;
};

export const resetSeedsForTests = () => {
  initialised = false;
  couponStore.clear();
};

