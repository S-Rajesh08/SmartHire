const express = require("express");
const router = express.Router();
const user = require("../scheme/user");

router.post("/reg", async (req, res) => {
  try {
    const { name, email, password } = req.body;
     if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }
    const existingUser = await user.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }
    await user.create({ name, email, password });

    return res.status(201).json({
      success: true,
      message: "Registered successfully",
      name:name
    });

  } catch (error) {

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

module.exports=router