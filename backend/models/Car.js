const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    variant: { type: String, trim: true },
    year: { type: Number, required: true },
    price: { type: Number, required: true },
    kmDriven: { type: Number, required: true },
    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "CNG", "Electric", "Hybrid", "LPG"],
      required: true,
    },
    transmission: { type: String, enum: ["Manual", "Automatic"], required: true },
    ownerNumber: { type: Number, default: 1 },
    bodyType: {
      type: String,
      enum: ["Hatchback", "Sedan", "SUV", "MUV", "Coupe", "Convertible", "Pickup"],
      default: "Hatchback",
    },
    city: { type: String, required: true, trim: true },
    color: { type: String, trim: true },
    registrationYear: { type: Number },
    insuranceValid: { type: Boolean, default: false },
    description: { type: String, trim: true },
    images: [{ type: String }],
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["active", "sold", "pending"], default: "active" },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

carSchema.index({ brand: "text", model: "text", city: "text" });

module.exports = mongoose.model("Car", carSchema);
