const express = require("express");

const router = express.Router();

const {
  getAllEmployeesSummary,
} = require("../controllers/employeeController");

router.get(
  "/employee-summary",
  getAllEmployeesSummary
);

module.exports = router;