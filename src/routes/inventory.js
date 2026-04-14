const express = require("express");
const {
  listInventory,
  getInventory,
  createInventory,
  updateInventory,
  deleteInventory,
} = require("../controllers/inventoryController");

const router = express.Router();

router.get("/", listInventory);
router.post("/", createInventory);
router.get("/:id", getInventory);
router.put("/:id", updateInventory);
router.delete("/:id", deleteInventory);

module.exports = router;
