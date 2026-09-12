/**
 * Replaces demo/fake car listings with real historical used-car listing data
 * from the public "Vehicle Dataset from CarDekho" Kaggle dataset
 * (kaggle.com/datasets/nehalbirla/vehicle-dataset-from-cardekho), file
 * "car details v4.csv" (2,059 real listings: brand, model, year, price,
 * km driven, fuel, transmission, city, color, owner, engine specs, etc.).
 *
 * This dataset has no photos or body-type column, so:
 * - images are left empty (the UI shows a neutral placeholder instead of a
 *   stock photo pretending to be the actual car)
 * - bodyType is inferred from the model name via a keyword lookup below,
 *   since it isn't present in the source data
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const connectDB = require("../config/db");
const User = require("../models/User");
const Car = require("../models/Car");

const CSV_PATH = path.join(__dirname, "data", "car-details-v4.csv");

const FUEL_MAP = {
  Petrol: "Petrol",
  Diesel: "Diesel",
  CNG: "CNG",
  LPG: "LPG",
  Electric: "Electric",
  Hybrid: "Hybrid",
  "CNG + CNG": "CNG",
  "Petrol + CNG": "CNG",
  "Petrol + LPG": "LPG",
};

const OWNER_MAP = {
  First: 1,
  Second: 2,
  Third: 3,
  Fourth: 4,
  "4 or More": 4,
  "UnRegistered Car": 1,
};

// Best-effort classification — the source dataset has no body-type column.
const BODY_TYPE_KEYWORDS = [
  [/creta|seltos|brezza|nexon|venue|xuv|scorpio|fortuner|thar|compass|harrier|hector|safari|duster|kicks|captur|tucson|santa fe|endeavour|innova crysta|grand vitara|taigun|kushaq|c3|punch|magnite|kiger|alcazar|sonet|glanza cross|urban cruiser|swift cross/i, "SUV"],
  [/innova|ertiga|marazzo|triber|carens|xl6|carnival|lodgy|evalia/i, "MUV"],
  [/city|verna|ciaz|dzire|civic|corolla|camry|vento|rapid|octavia|superb|jetta|virtus|slavia|amaze|aura|xcent|zest|accent|sunny|scala|laura/i, "Sedan"],
  [/pickup|scorpio pik ?up|bolero camper/i, "Pickup"],
  [/cabrio|convertible|roadster|spider|boxster/i, "Convertible"],
  [/coupe|gt86|supra|mustang|z4|cayman/i, "Coupe"],
];

function classifyBodyType(brand, model) {
  const text = `${brand} ${model}`;
  for (const [regex, type] of BODY_TYPE_KEYWORDS) {
    if (regex.test(text)) return type;
  }
  return "Hatchback";
}

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const header = splitCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cols = splitCsvLine(line);
    const row = {};
    header.forEach((key, i) => (row[key] = cols[i] !== undefined ? cols[i].trim() : ""));
    return row;
  });
}

function splitCsvLine(line) {
  const result = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (c === "," && !inQuotes) {
      result.push(cur);
      cur = "";
    } else {
      cur += c;
    }
  }
  result.push(cur);
  return result;
}

function buildDescription(row) {
  const parts = [];
  if (row["Engine"]) parts.push(`${row["Engine"]} engine`);
  if (row["Max Power"]) parts.push(`${row["Max Power"]} max power`);
  if (row["Max Torque"]) parts.push(`${row["Max Torque"]} max torque`);
  if (row["Drivetrain"]) parts.push(`${row["Drivetrain"]} drivetrain`);
  if (row["Seating Capacity"]) parts.push(`${row["Seating Capacity"]}-seater`);
  if (row["Fuel Tank Capacity"]) parts.push(`${row["Fuel Tank Capacity"]}L fuel tank`);
  const specs = parts.length ? parts.join(", ") + "." : "";
  const sellerTypeLower = row["Seller Type"] ? row["Seller Type"].toLowerCase() : "";
  const article = /^[aeiou]/.test(sellerTypeLower) ? "an" : "a";
  const sellerNote = sellerTypeLower ? ` Listed by ${article} ${sellerTypeLower} seller.` : "";
  return `${specs}${sellerNote}`.trim();
}

async function run() {
  await connectDB();

  const csvText = fs.readFileSync(CSV_PATH, "utf8");
  const rows = parseCsv(csvText);
  console.log(`Read ${rows.length} rows from ${path.basename(CSV_PATH)}`);

  await Car.deleteMany({});
  await User.deleteMany({});

  const inventoryOwner = await User.create({
    name: "AutoMandi Verified Inventory",
    email: "inventory@automandi.demo",
    password: "password123",
    city: "Multiple Cities",
    role: "seller",
  });

  const demoBuyer = await User.create({
    name: "Demo Buyer",
    email: "buyer@automandi.demo",
    password: "password123",
    phone: "9876511111",
    city: "Pune",
    role: "buyer",
  });

  const cars = [];
  let skipped = 0;

  for (const row of rows) {
    const brand = row["Make"];
    const model = row["Model"];
    const year = Number(row["Year"]);
    const price = Number(row["Price"]);
    const kmDriven = Number(row["Kilometer"]);
    const fuelType = FUEL_MAP[row["Fuel Type"]];
    const transmission = row["Transmission"];
    const city = row["Location"];

    if (!brand || !model || !year || !price || !fuelType || !transmission || !city) {
      skipped++;
      continue;
    }

    cars.push({
      seller: inventoryOwner._id,
      brand,
      model,
      year,
      price,
      kmDriven: Number.isFinite(kmDriven) ? kmDriven : 0,
      fuelType,
      transmission,
      ownerNumber: OWNER_MAP[row["Owner"]] || 1,
      bodyType: classifyBodyType(brand, model),
      city,
      color: row["Color"] || undefined,
      registrationYear: year,
      insuranceValid: false,
      description: buildDescription(row),
      images: [],
      featured: false,
      status: "active",
    });
  }

  // Mark a handful of genuinely low-km, recent-year cars as featured (real
  // ranking signal from the data itself, not arbitrary/fake selection).
  const featuredCandidates = [...cars]
    .sort((a, b) => b.year - a.year || a.kmDriven - b.kmDriven)
    .slice(0, 8);
  featuredCandidates.forEach((c) => (c.featured = true));

  const BATCH_SIZE = 500;
  for (let i = 0; i < cars.length; i += BATCH_SIZE) {
    await Car.insertMany(cars.slice(i, i + BATCH_SIZE));
    console.log(`Inserted ${Math.min(i + BATCH_SIZE, cars.length)} / ${cars.length}`);
  }

  console.log(`Done. Imported ${cars.length} real listings, skipped ${skipped} incomplete rows.`);
  console.log(`Demo buyer login: ${demoBuyer.email} / password123`);
  console.log(`Imported-inventory account: ${inventoryOwner.email} / password123`);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
