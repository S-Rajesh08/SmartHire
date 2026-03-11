const express = require("express");
const router = express.Router();
const jwt=require("jsonwebtoken")
const user = require("../scheme/user");

 router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
     if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }
    const confirm = await user.findOne({ email });

    if (!confirm) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (confirm.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid password"
      });
    }
    const token=jwt.sign(
      
        {id:confirm._id,
        role:confirm.role},
        "SECRET_KEY",
        {expiresIn:"1d"}
      
    );
    res.cookie("token",token,{
      httpOnly:true,
      secure:false
    });
    return res.status(200).json({
      success: true,
      message: "Login Successful",
      name:confirm.name
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});





module.exports=router