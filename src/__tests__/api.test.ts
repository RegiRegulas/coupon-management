import request from "supertest";
import { createApp } from "../app";
import { couponStore } from "../store/couponStore";
import { resetSeedsForTests } from "../seed/initSeeds";

describe("Coupon Management APIs", () => {
  beforeEach(() => {
    resetSeedsForTests();
  });

  const buildApp = () => createApp();

  it("lists seeded coupons", async () => {
    const app = buildApp();
    const res = await request(app).get("/api/coupons");
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThanOrEqual(3);
  });

  it("creates a new coupon", async () => {
    const app = buildApp();
    const payload = {
      code: "FLASH20",
      description: "20% off limited time",
      discountType: "PERCENT",
      discountValue: 20,
      maxDiscountAmount: 400,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 86400000).toISOString(),
      eligibility: {
        minCartValue: 500,
      },
    };

    const res = await request(app).post("/api/coupons").send(payload);
    expect(res.status).toBe(201);
    expect(res.body.code).toBe("FLASH20");
    expect(couponStore.list().some((c) => c.code === "FLASH20")).toBe(true);
  });

  it("selects the best coupon based on discount", async () => {
    const app = buildApp();
    const res = await request(app).post("/api/best-coupon").send({
      user: {
        userId: "demo-user",
        userTier: "NEW",
        country: "IN",
        lifetimeSpend: 0,
        ordersPlaced: 0,
        isFirstOrder: true,
      },
      cart: {
        items: [
          {
            productId: "p1",
            category: "electronics",
            unitPrice: 1500,
            quantity: 1,
          },
        ],
      },
    });

    expect(res.status).toBe(200);
    expect(res.body.coupon.code).toBe("FESTIVE10");
    expect(res.body.discountAmount).toBe(150);
  });

  it("blocks redemption when usage limit reached", async () => {
    const app = buildApp();
    const user = {
      userId: "demo-user",
      userTier: "NEW",
      country: "IN",
      lifetimeSpend: 0,
      ordersPlaced: 0,
      isFirstOrder: true,
    };
    const cart = {
      items: [
        {
          productId: "p1",
          category: "electronics",
          unitPrice: 600,
          quantity: 1,
        },
      ],
    };

    const firstRedemption = await request(app)
      .post("/api/coupons/WELCOME100/redeem")
      .send({ user, cart });
    expect(firstRedemption.status).toBe(200);

    const secondRedemption = await request(app)
      .post("/api/coupons/WELCOME100/redeem")
      .send({ user, cart });
    expect(secondRedemption.status).toBe(400);
    expect(secondRedemption.body.message).toMatch(/Usage limit exceeded/);
  });
});

