const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
} = require("../controllers/recordController");

// Admin only
router.post("/", authMiddleware, roleMiddleware(["admin"]), createRecord);

// All logged users
router.get("/", authMiddleware, getRecords);

// Admin only
router.put("/:id", authMiddleware, roleMiddleware(["admin"]), updateRecord);
router.delete("/:id", authMiddleware, roleMiddleware(["admin"]), deleteRecord);

module.exports = router;