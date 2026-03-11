const mongoose = require("mongoose");

const connectdb = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/jobportal");
    console.log("MongoDB connected");
  } catch (err) {
    console.log("Connection error:", err);
  }
};

module.exports = connectdb;