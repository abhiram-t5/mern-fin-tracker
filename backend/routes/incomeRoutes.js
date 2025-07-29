const express = require("express");

const { protect } = require("../middleware/authMiddleware.js");

const router = express.Router();

const {
  addIncome,
  getAllIncome,
  deleteIncome,
  downloadIncomeExcel,
} = require("../controllers/incomeControllers.js");

router.post("/add", protect, addIncome);

router.get("/get", protect, getAllIncome);

router.get("/downloadexcel", protect, downloadIncomeExcel);

router.delete("/:id", protect, deleteIncome);

module.exports = router;
