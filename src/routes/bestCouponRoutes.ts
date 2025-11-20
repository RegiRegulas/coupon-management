import { Router } from "express";
import { bestCouponSchema } from "../validation/schemas";
import { findBestCoupon } from "../services/couponService";
import { z } from "zod";

const router = Router();

router.post("/", (req, res, next) => {
  try {
    const parsed = bestCouponSchema.parse(req.body);
    const result = findBestCoupon(parsed.user, parsed.cart);

    if (!result) {
      return res.json({ coupon: null, discountAmount: 0 });
    }

    res.json({
      coupon: {
        ...result.coupon,
        startDate: result.coupon.startDate.toISOString(),
        endDate: result.coupon.endDate.toISOString(),
      },
      discountAmount: result.discount,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res
        .status(400)
        .json({ message: "Invalid request payload", issues: error.issues });
    }
    next(error);
  }
});

export default router;

