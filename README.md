# AutoMandi

A full-stack used-car marketplace — a CarDekho-inspired browse/search/detail/auth/sell flow with
original branding. Built with Next.js + Tailwind CSS on the frontend and Node/Express + MongoDB
on the backend.

## Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT auth, Multer for image uploads

## Features

- Home page with hero search, popular brands/cities, featured listings
- Browse page with text search, filters (brand, city, fuel type, transmission, body type,
  price range), sorting, and pagination
- Car detail page with photo gallery, full specs, seller info, and an enquiry form
- Email/password auth (JWT) with buyer/seller roles
- Seller dashboard: post new listings (with photo upload), view your listings, delete listings,
  view enquiries received from buyers

## Getting started

### 1. Backend

```
cd backend
cp .env.example .env      # edit MONGO_URI / JWT_SECRET if needed
npm install
npm run seed               # imports real listing data (see "Data source" below)
npm run dev                 # starts the API on http://localhost:5000
```

Accounts created by the seed script:
- `inventory@automandi.demo` / `password123` — owns the imported real listings (the source
  dataset doesn't include individual seller identities, so imported rows are attributed to this
  single account rather than invented names)
- `buyer@automandi.demo` / `password123` — a buyer account for testing enquiries

Requires a running MongoDB instance (local `mongod`, or update `MONGO_URI` in `.env` to point at
MongoDB Atlas or another instance).

### 2. Frontend

```
cd frontend
cp .env.local.example .env.local   # points to the backend API
npm install
npm run dev                          # starts the site on http://localhost:3000
```

Open http://localhost:3000 — the browse page, car details, login/register, and the seller
dashboard are all wired up to the API above.

## Project structure

```
backend/
  config/       MongoDB connection
  models/       User, Car, Enquiry (Mongoose schemas)
  middleware/   JWT auth, image upload (multer), error handling
  controllers/  Route handlers (auth, cars, enquiries)
  routes/       Express routers
  seed/         Real-data import script + the source CSV (seed/data/car-details-v4.csv)

frontend/
  app/          Next.js App Router pages (home, cars, cars/[id], login, register, sell, dashboard)
  components/   Navbar, Footer, CarCard, FilterSidebar, EnquiryForm, AuthProvider, etc.
  lib/          API client, shared types, formatting helpers
```

## Data source

`npm run seed` imports **real** used-car listing data from the public
["Vehicle Dataset from CarDekho"](https://www.kaggle.com/datasets/nehalbirla/vehicle-dataset-from-cardekho)
Kaggle dataset (file `car details v4.csv`, 2,059 rows: real brand, model, year, price, km driven,
fuel type, transmission, city, color, owner count, and engine specs). This is genuinely real
listing data, not fabricated — but it's a historical snapshot the dataset's author already
published publicly for reuse, not a live feed. There is no free, legal source of *live* current
inventory from real marketplaces (CarDekho, Cars24, Spinny, OLX, etc.) — that data is each
company's proprietary business asset, and scraping their sites would violate their terms of
service, so this project doesn't attempt that. "Latest" real-time listings only ever come from
real sellers using the "Sell Your Car" form, the same way any real marketplace works.

Two things the source dataset doesn't include, handled deliberately rather than faked:
- **Photos** — none exist in the dataset. Imported listings show a neutral gradient placeholder
  instead of a stock photo standing in for a specific real car, which would be misleading. Only
  listings a real seller posts through "Sell Your Car" show actual photos.
- **Body type** (hatchback/sedan/SUV/etc.) — not a column in the dataset, so it's inferred from
  the model name via a keyword lookup in `backend/seed/importKaggle.js` (e.g. "Creta" → SUV,
  "Swift" → Hatchback). This is a best-effort classification, not verified per-row source data.

## Notes

- Uploaded car photos are stored on local disk under `backend/uploads/cars` and served statically
  by Express — swap in S3/Cloudinary for production use.
- This is an original, independently-branded project inspired by CarDekho's UX patterns; it does
  not reuse CarDekho's name, logo, or content.
