const express = require("express");
const { getStats, getUpcoming } = require("../controllers/dashboardController");
const { requireUser } = require("../middleware/requireUser");

const router = express.Router();

router.use(requireUser);
router.get("/stats", getStats);
router.get("/upcoming", getUpcoming);

module.exports = router;
