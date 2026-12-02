const base = require("@playwright/test");

const test = base.test.extend({
  products: { productName: "ZARA COAT 3" },
});

module.exports = { test };
