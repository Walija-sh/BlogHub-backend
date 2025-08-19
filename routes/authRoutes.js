const express = require("express");
const { register, login, sendOtp, verifyOtp } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const {getProfile,updateProfile}=require('../controllers/profileController')

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

// Profile routes (protected)
router.get("/me", authMiddleware, getProfile);
router.put("/me", authMiddleware, updateProfile);

module.exports = router;
