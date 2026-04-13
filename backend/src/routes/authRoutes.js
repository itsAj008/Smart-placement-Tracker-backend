const express = require("express");
const { register, login, me } = require("../controllers/authController");
const { requireUser } = require("../middleware/requireUser");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", requireUser, me);

module.exports = router;
