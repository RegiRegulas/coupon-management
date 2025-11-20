"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../app");
const couponStore_1 = require("../store/couponStore");
const initSeeds_1 = require("../seed/initSeeds");
describe("Coupon Management APIs", () => {
    beforeEach(() => {
        (0, initSeeds_1.resetSeedsForTests)();
    });
    const buildApp = () => (0, app_1.createApp)();
    it("lists seeded coupons", async () => {
        const app = buildApp();
        const res = await (0, supertest_1.default)(app).get("/api/coupons");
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
        const res = await (0, supertest_1.default)(app).post("/api/coupons").send(payload);
        expect(res.status).toBe(201);
        expect(res.body.code).toBe("FLASH20");
        expect(couponStore_1.couponStore.list().some((c) => c.code === "FLASH20")).toBe(true);
    });
    it("selects the best coupon based on discount", async () => {
        const app = buildApp();
        const res = await (0, supertest_1.default)(app).post("/api/best-coupon").send({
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
        const firstRedemption = await (0, supertest_1.default)(app)
            .post("/api/coupons/WELCOME100/redeem")
            .send({ user, cart });
        expect(firstRedemption.status).toBe(200);
        const secondRedemption = await (0, supertest_1.default)(app)
            .post("/api/coupons/WELCOME100/redeem")
            .send({ user, cart });
        expect(secondRedemption.status).toBe(400);
        expect(secondRedemption.body.message).toMatch(/Usage limit exceeded/);
    });
});
//# sourceMappingURL=api.test.js.map