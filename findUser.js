const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "./.env") });
const User = require("./models/user.js");

const dbUrl = process.env.ATLASDB_URL;

async function findUser() {
  await mongoose.connect(dbUrl);
  const user = await User.findOne({});
  if (user) {
    console.log("Found User ID:", user._id);
  } else {
    console.log("No users found in database.");
  }
  await mongoose.disconnect();
}

findUser();
