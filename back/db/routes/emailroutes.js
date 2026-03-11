const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

router.post("/send", async (req, res) => {

  const user = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  if (!user.email) {
  return res.status(400).json({ message: "Recipient email missing" });
}
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: "Application Confirmation",
    text: `Greetings from ${user.name} Congrats Your Have  Applied for Role of ${user.role} with package of ${user.package} `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ message: "Email Sent Successfully" });
  } catch (err) {
 
  console.log("EMAIL ERROR:", err);
  res.status(500).json({ message: "Email Failed" });

  }
});

module.exports = router;