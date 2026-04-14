const express = require("express");
const dashboardRouter = require("./dashboard");
const meatPartsRouter = require("./meatParts");
const inventoryRouter = require("./inventory");
const ordersRouter = require("./orders");
const porkRouter = require("./pork");

const router = express.Router();

router.use("/dashboard", dashboardRouter);
router.use("/meat-parts", meatPartsRouter);
router.use("/inventory", inventoryRouter);
router.use("/orders", ordersRouter);
router.use("/pork", porkRouter);

module.exports = router;
