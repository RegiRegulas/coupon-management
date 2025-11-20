import { Router } from "express";
import { couponSchema, redeemSchema } from "../validation/schemas";
import { createCoupon, listCoupons, redeemCoupon } from "../services/couponService";
import { z } from "zod";

const router = Router();

router.get("/", (_req, res) => {
  res.json(
    listCoupons().map((coupon) => ({
      ...coupon,
      startDate: coupon.startDate.toISOString(),
      endDate: coupon.endDate.toISOString(),
    }))
  );
});

router.post("/", (req, res, next) => {
  try {
    const parsed = couponSchema.parse(req.body);
    const created = createCoupon(parsed);
    res.status(201).json({
      ...created,
      startDate: created.startDate.toISOString(),
      endDate: created.endDate.toISOString(),
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Invalid coupon payload",
        issues: error.issues,
      });
    }
    next(error);
  }
});

router.post("/:code/redeem", (req, res, next) => {
  try {
    const { code } = req.params;
    const parsed = redeemSchema.parse(req.body);
    const result = redeemCoupon(code, parsed.user, parsed.cart);
    res.json({
      coupon: {
        ...result.coupon,
        startDate: result.coupon.startDate.toISOString(),
        endDate: result.coupon.endDate.toISOString(),
      },
      discountAmount: result.discountAmount,
      cartValue: result.cartValue,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Invalid redeem payload",
        issues: error.issues,
      });
    }
    next(error);
  }
});

export default router;

