const express = require("express");
const {
  listPork,
  createPork,
  getPorkById,
} = require("../controllers/porkController");

const router = express.Router();

router.get("/", listPork);
router.post("/", createPork);
router.get("/:id", getPorkById);

module.exports = router;
