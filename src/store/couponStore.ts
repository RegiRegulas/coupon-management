import { Coupon, CouponInput, UserContext } from "../types";
import { AppError } from "../errors/AppError";

const parseDate = (value: string) => new Date(value);

export class CouponStore {
  private coupons = new Map<string, Coupon>();
  private usagePerCoupon = new Map<string, Map<string, number>>();

  upsert(couponInput: CouponInput): Coupon {
    const coupon: Coupon = {
      ...couponInput,
      startDate: parseDate(couponInput.startDate),
      endDate: parseDate(couponInput.endDate),
    };

    this.coupons.set(coupon.code, coupon);
    return coupon;
  }

  list(): Coupon[] {
    return Array.from(this.coupons.values());
  }

  recordUsage(code: string, user: UserContext): void {
    const coupon = this.coupons.get(code);
    if (!coupon) {
      throw new AppError(404, `Coupon ${code} not found`);
    }

    if (!coupon.usageLimitPerUser) {
      return;
    }

    const userCounts = this.usagePerCoupon.get(code) ?? new Map();
    const current = userCounts.get(user.userId) ?? 0;
    if (current >= coupon.usageLimitPerUser) {
      throw new AppError(
        400,
        `Usage limit exceeded for coupon ${code} for this user`
      );
    }
    userCounts.set(user.userId, current + 1);
    this.usagePerCoupon.set(code, userCounts);
  }

  getUsageCount(code: string, userId: string): number {
    const userCounts = this.usagePerCoupon.get(code);
    if (!userCounts) return 0;
    return userCounts.get(userId) ?? 0;
  }

  get(code: string): Coupon | undefined {
    return this.coupons.get(code);
  }

  clear(): void {
    this.coupons.clear();
    this.usagePerCoupon.clear();
  }
}

export const couponStore = new CouponStore();

