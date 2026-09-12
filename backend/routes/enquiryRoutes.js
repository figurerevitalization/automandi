const express = require("express");
const asyncHandler = require("../utils/asyncHandler");
const { createEnquiry, getReceivedEnquiries } = require("../controllers/enquiryController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, asyncHandler(createEnquiry));
router.get("/received", protect, asyncHandler(getReceivedEnquiries));

module.exports = router;
