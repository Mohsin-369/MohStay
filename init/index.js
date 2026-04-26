const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

// const MONGO_URL = "mongodb://localhost:27017/mohstay";
const dbUrl = process.env.ATLASDB_URL;

main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

const initDB = async () => {
  await Listing.deleteMany({});

  const categories = ["Trending", "Rooms", "Iconic", "Mountains", "Castles", "Camping", "Farms", "Arctic", "Domes", "Boats"];
  const allAmenities = ["Fast Wi-Fi", "Kitchen", "Free parking", "Air conditioning", "Pool", "Hot tub", "Patio or balcony"];

  initData.data = initData.data.map((obj) => {
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const shuffledAmenities = allAmenities.sort(() => 0.5 - Math.random());
    const randomAmenities = shuffledAmenities.slice(0, Math.floor(Math.random() * 4) + 2); // 2 to 5 amenities

    return {
      ...obj,
      owner: "69e47f934b6226a37f399472", // Replace with a valid ObjectId
      geometry: { type: "Point", coordinates: [77.209, 28.6139] }, // Default to New Delhi coordinates
      category: randomCategory,
      amenities: randomAmenities
    };
  });

  await Listing.insertMany(initData.data);
  console.log("Database initialized with sample data");
};

initDB();
