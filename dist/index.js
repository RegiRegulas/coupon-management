"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const PORT = process.env.PORT ?? 4000;
const app = (0, app_1.createApp)();
app.listen(PORT, () => {
    console.log(`Coupon service ready on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map