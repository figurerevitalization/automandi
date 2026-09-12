const Enquiry = require("../models/Enquiry");
const Car = require("../models/Car");

async function createEnquiry(req, res) {
  const { carId, message, phone } = req.body;

  const car = await Car.findById(carId);
  if (!car) {
    return res.status(404).json({ message: "Car not found" });
  }

  const enquiry = await Enquiry.create({
    car: car._id,
    buyer: req.user._id,
    seller: car.seller,
    message,
    phone,
  });

  res.status(201).json({ enquiry });
}

async function getReceivedEnquiries(req, res) {
  const enquiries = await Enquiry.find({ seller: req.user._id })
    .sort({ createdAt: -1 })
    .populate("car", "brand model year price images")
    .populate("buyer", "name email phone");

  res.json({ enquiries });
}

module.exports = { createEnquiry, getReceivedEnquiries };
