const express = require("express");
const asyncHandler = require("../utils/asyncHandler");
const {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getMyListings,
  getFilterOptions,
} = require("../controllers/carController");
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router.get("/", asyncHandler(getCars));
router.get("/filters", asyncHandler(getFilterOptions));
router.get("/mine", protect, asyncHandler(getMyListings));
router.get("/:id", asyncHandler(getCarById));

router.post("/", protect, upload.array("images", 8), asyncHandler(createCar));
router.put("/:id", protect, upload.array("images", 8), asyncHandler(updateCar));
router.delete("/:id", protect, asyncHandler(deleteCar));

module.exports = router;
