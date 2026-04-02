const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// only admin can access
router.get(
  "/admin",
  authMiddleware,
  roleMiddleware(["admin"]),
  (req, res) => {
    res.json({ message: "Welcome Admin!" });
  }
);

// analyst + admin
router.get(
  "/analyst",
  authMiddleware,
  roleMiddleware(["admin", "analyst"]),
  (req, res) => {
    res.json({ message: "Welcome Analyst/Admin!" });
  }
);

// all logged users
router.get("/user", authMiddleware, (req, res) => {
  res.json({ message: "Welcome User!" });
});

module.exports = router;