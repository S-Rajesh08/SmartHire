const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  contact: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: [
      "Software Developer",
      "Manager",
      "Team Leader",
      "Data Analyst",
      "Full Stack Developer"
    ],
    default: "Software Developer"
  },
  quali: {
    type: String
  },
  package: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Job", companySchema);