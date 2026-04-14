const express = require("express");
const {
  listOrders,
  getOrder,
  createOrder,
} = require("../controllers/orderController");

const router = express.Router();

router.get("/", listOrders);
router.post("/", createOrder);
router.get("/:id", getOrder);

module.exports = router;
