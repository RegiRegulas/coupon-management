import { createApp } from "./app";

const PORT = process.env.PORT ?? 4000;

const app = createApp();

app.listen(PORT, () => {
  console.log(`Coupon service ready on http://localhost:${PORT}`);
});


