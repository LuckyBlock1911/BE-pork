const express = require("express");
const {
  listMeatParts,
  getMeatPart,
  createMeatPart,
  updateMeatPart,
  deleteMeatPart,
} = require("../controllers/meatPartController");

const router = express.Router();

router.get("/", listMeatParts);
router.post("/", createMeatPart);
router.get("/:id", getMeatPart);
router.put("/:id", updateMeatPart);
router.delete("/:id", deleteMeatPart);

module.exports = router;
