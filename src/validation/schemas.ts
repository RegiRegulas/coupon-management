import { z } from "zod";

export const eligibilitySchema = z
  .object({
    allowedUserTiers: z.array(z.string()).min(1).optional(),
    minLifetimeSpend: z.number().nonnegative().optional(),
    minOrdersPlaced: z.number().int().nonnegative().optional(),
    firstOrderOnly: z.boolean().optional(),
    allowedCountries: z.array(z.string()).min(1).optional(),
    minCartValue: z.number().nonnegative().optional(),
    applicableCategories: z.array(z.string()).min(1).optional(),
    excludedCategories: z.array(z.string()).min(1).optional(),
    minItemsCount: z.number().int().nonnegative().optional(),
  })
  .strict();

export const couponSchema = z
  .object({
    code: z.string().min(1),
    description: z.string().min(1),
    discountType: z.enum(["FLAT", "PERCENT"]),
    discountValue: z.number().positive(),
    maxDiscountAmount: z.number().positive().optional(),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    usageLimitPerUser: z.number().int().positive().optional(),
    eligibility: eligibilitySchema.optional(),
  })
  .refine(
    (data) => {
      if (
        data.discountType === "PERCENT" &&
        data.maxDiscountAmount !== undefined
      ) {
        return data.maxDiscountAmount > 0;
      }
      return true;
    },
    {
      message: "maxDiscountAmount must be greater than 0 when provided.",
      path: ["maxDiscountAmount"],
    }
  );

export const cartSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        category: z.string().min(1),
        unitPrice: z.number().nonnegative(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1),
});

export const userContextSchema = z.object({
  userId: z.string().min(1),
  userTier: z.string().min(1),
  country: z.string().min(2),
  lifetimeSpend: z.number().nonnegative(),
  ordersPlaced: z.number().int().nonnegative(),
  isFirstOrder: z.boolean().optional(),
});

export const bestCouponSchema = z.object({
  user: userContextSchema,
  cart: cartSchema,
});

export const redeemSchema = z.object({
  user: userContextSchema,
  cart: cartSchema,
});


