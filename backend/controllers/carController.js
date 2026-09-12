const Car = require("../models/Car");

async function getCars(req, res) {
  const {
    q,
    brand,
    city,
    fuelType,
    transmission,
    bodyType,
    minPrice,
    maxPrice,
    minYear,
    maxYear,
    sort,
    page = 1,
    limit = 12,
  } = req.query;

  const filter = { status: "active" };

  if (q) filter.$text = { $search: q };
  if (brand) filter.brand = { $in: brand.split(",") };
  if (city) filter.city = { $in: city.split(",") };
  if (fuelType) filter.fuelType = { $in: fuelType.split(",") };
  if (transmission) filter.transmission = { $in: transmission.split(",") };
  if (bodyType) filter.bodyType = { $in: bodyType.split(",") };
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (minYear || maxYear) {
    filter.year = {};
    if (minYear) filter.year.$gte = Number(minYear);
    if (maxYear) filter.year.$lte = Number(maxYear);
  }

  const sortMap = {
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    year_desc: { year: -1 },
    km_asc: { kmDriven: 1 },
    newest: { createdAt: -1 },
  };
  const sortBy = sortMap[sort] || { featured: -1, createdAt: -1 };

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(48, Math.max(1, Number(limit)));

  const [cars, total] = await Promise.all([
    Car.find(filter)
      .sort(sortBy)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .populate("seller", "name city phone"),
    Car.countDocuments(filter),
  ]);

  res.json({
    cars,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum) || 1,
  });
}

async function getCarById(req, res) {
  const car = await Car.findByIdAndUpdate(
    req.params.id,
    { $inc: { views: 1 } },
    { new: true }
  ).populate("seller", "name city phone email");

  if (!car) {
    return res.status(404).json({ message: "Car not found" });
  }
  res.json({ car });
}

async function createCar(req, res) {
  const images = (req.files || []).map((f) => `/uploads/cars/${f.filename}`);

  const car = await Car.create({
    ...req.body,
    seller: req.user._id,
    images,
  });

  res.status(201).json({ car });
}

async function updateCar(req, res) {
  const car = await Car.findById(req.params.id);
  if (!car) {
    return res.status(404).json({ message: "Car not found" });
  }
  if (car.seller.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not authorized to edit this listing" });
  }

  const newImages = (req.files || []).map((f) => `/uploads/cars/${f.filename}`);
  Object.assign(car, req.body);
  if (newImages.length) {
    car.images = [...car.images, ...newImages];
  }
  await car.save();

  res.json({ car });
}

async function deleteCar(req, res) {
  const car = await Car.findById(req.params.id);
  if (!car) {
    return res.status(404).json({ message: "Car not found" });
  }
  if (car.seller.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not authorized to delete this listing" });
  }
  await car.deleteOne();
  res.json({ message: "Listing deleted" });
}

async function getMyListings(req, res) {
  const cars = await Car.find({ seller: req.user._id }).sort({ createdAt: -1 });
  res.json({ cars });
}

async function getFilterOptions(req, res) {
  const [brands, cities] = await Promise.all([
    Car.distinct("brand", { status: "active" }),
    Car.distinct("city", { status: "active" }),
  ]);
  res.json({ brands: brands.sort(), cities: cities.sort() });
}

module.exports = {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getMyListings,
  getFilterOptions,
};
