import express from "express";
import couponRoutes from "./routes/couponRoutes";
import bestCouponRoutes from "./routes/bestCouponRoutes";
import { initSeeds } from "./seed/initSeeds";
import { AppError } from "./errors/AppError";

export const createApp = () => {
  const app = express();

  app.use(express.json());

  initSeeds();

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", assignment: "Coupon Management" });
  });

  app.use("/api/coupons", couponRoutes);
  app.use("/api/best-coupon", bestCouponRoutes);

  app.use(
    (
      err: Error,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      if (err instanceof AppError) {
        return res.status(err.statusCode).json({ message: err.message });
      }
      console.error(err);
      res.status(500).json({ message: err.message || "Unexpected error" });
    }
  );

  return app;
};

